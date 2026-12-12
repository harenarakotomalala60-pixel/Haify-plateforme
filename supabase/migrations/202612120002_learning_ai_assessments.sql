-- HAIFY learning assessments, progress and AI usage limits.
-- Run after 202612120001_initial_haify_schema.sql.

-- Course content is protected by active enrollment; do not expose full lessons publicly.
drop policy if exists "Published lessons are public" on public.lessons;
drop policy if exists "Enrolled users can read unpublished lessons" on public.lessons;
create policy "Active learners can read lessons" on public.lessons
for select to authenticated using (public.has_active_enrollment(domain_slug));

create table if not exists public.assessments (
 id uuid primary key default gen_random_uuid(),
 domain_slug text not null references public.domains(slug) on delete cascade,
 month_number integer,
 kind text not null check(kind in ('monthly','final')),
 title text not null,
 questions jsonb not null default '[]'::jsonb,
 published boolean not null default true,
 created_at timestamptz not null default now(),
 check ((kind='monthly' and month_number between 1 and 6) or (kind='final' and month_number is null))
);
create unique index if not exists assessments_monthly_unique on public.assessments(domain_slug,month_number) where kind='monthly';
create unique index if not exists assessments_final_unique on public.assessments(domain_slug) where kind='final';

create table if not exists public.assessment_attempts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 assessment_id uuid not null references public.assessments(id) on delete cascade,
 answers jsonb not null default '[]'::jsonb,
 score numeric(5,2) not null check(score between 0 and 100),
 passed boolean not null,
 submitted_at timestamptz not null default now()
);
create index if not exists assessment_attempts_user_idx on public.assessment_attempts(user_id,submitted_at desc);

create table if not exists public.ai_daily_usage (
 user_id uuid not null references auth.users(id) on delete cascade,
 usage_date date not null default (now() at time zone 'utc')::date,
 request_count integer not null default 0 check(request_count between 0 and 30),
 primary key(user_id,usage_date)
);

create or replace function public.consume_haify_ai_request(p_user_id uuid)
returns integer language plpgsql security definer set search_path = '' as $$
declare v_count integer;
begin
 insert into public.ai_daily_usage(user_id,usage_date,request_count)
 values(p_user_id,(now() at time zone 'utc')::date,1)
 on conflict(user_id,usage_date) do update
 set request_count=public.ai_daily_usage.request_count+1
 where public.ai_daily_usage.request_count < 30
 returning request_count into v_count;
 if v_count is null then return 0; end if;
 return v_count;
end; $$;

alter table public.assessments enable row level security;
alter table public.assessment_attempts enable row level security;
alter table public.ai_daily_usage enable row level security;
drop policy if exists "Enrolled learners can read assessments" on public.assessments;
create policy "Enrolled learners can read assessments" on public.assessments
for select to authenticated using (published and public.has_active_enrollment(domain_slug));
drop policy if exists "Learners can read own assessment attempts" on public.assessment_attempts;
create policy "Learners can read own assessment attempts" on public.assessment_attempts
for select to authenticated using (auth.uid()=user_id);
drop policy if exists "Learners can submit own assessment attempts" on public.assessment_attempts;
create policy "Learners can submit own assessment attempts" on public.assessment_attempts
for insert to authenticated with check (auth.uid()=user_id and exists(select 1 from public.assessments a where a.id=assessment_id and public.has_active_enrollment(a.domain_slug)));
-- Usage table and RPC are only for trusted server-side service-role calls.
revoke all on public.ai_daily_usage from anon, authenticated;
revoke all on function public.consume_haify_ai_request(uuid) from public, anon, authenticated;
grant execute on function public.consume_haify_ai_request(uuid) to service_role;
grant select on public.assessments to authenticated;
grant select,insert on public.assessment_attempts to authenticated;

