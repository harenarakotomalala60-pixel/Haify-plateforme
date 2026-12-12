-- HAIFY initial Supabase schema
-- Apply this file once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.domains (
  slug text primary key,
  title text not null,
  category text not null,
  description text not null,
  icon text not null default '•',
  color text not null default 'mint',
  monthly_price_usd numeric(8,2) not null default 3.00 check (monthly_price_usd >= 0),
  duration_months integer not null default 6 check (duration_months > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  domain_slug text not null references public.domains(slug) on delete cascade,
  title text not null,
  summary text not null default '',
  content_md text not null default '',
  position integer not null check (position > 0),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  unique(domain_slug, position)
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain_slug text not null references public.domains(slug) on delete restrict,
  status text not null default 'pending_payment'
    check (status in ('pending_payment','active','cancelled','expired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, domain_slug)
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

create index if not exists lessons_domain_position_idx on public.lessons(domain_slug, position);
create index if not exists enrollments_user_status_idx on public.enrollments(user_id, status);
create index if not exists lesson_progress_user_idx on public.lesson_progress(user_id);

insert into public.domains (slug,title,category,description,icon,color)
values
 ('informatique','Informatique','TECHNOLOGIE','Maîtrisez les bases du numérique, de la programmation et des outils informatiques.','⌘','mint'),
 ('mathematiques','Mathématiques','SCIENCES','Développez votre logique, votre raisonnement et vos capacités de résolution.','∑','sand'),
 ('entrepreneuriat','Entrepreneuriat','BUSINESS','Apprenez à structurer une idée, gérer un projet et comprendre une entreprise.','↗','peach'),
 ('langues','Langues','COMMUNICATION','Progressez en expression, compréhension et communication.','文','lavender'),
 ('sciences','Sciences','CONNAISSANCES','Explorez les principes scientifiques et leur application dans la vie réelle.','⚛','blue'),
 ('developpement-personnel','Développement personnel','AUTONOMIE','Renforcez votre méthode de travail, votre responsabilité et votre autonomie.','✳','rose')
on conflict (slug) do update set
 title=excluded.title, category=excluded.category, description=excluded.description,
 icon=excluded.icon, color=excluded.color;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name',''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute procedure public.set_updated_at();

drop trigger if exists enrollments_set_updated_at on public.enrollments;
create trigger enrollments_set_updated_at before update on public.enrollments
for each row execute procedure public.set_updated_at();

create or replace function public.has_active_enrollment(p_domain_slug text)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.enrollments e
    where e.user_id = auth.uid()
      and e.domain_slug = p_domain_slug
      and e.status = 'active'
  );
$$;

alter table public.profiles enable row level security;
alter table public.domains enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;

drop policy if exists "Profiles are readable by their owner" on public.profiles;
create policy "Profiles are readable by their owner" on public.profiles
for select to authenticated using (auth.uid() = id);
drop policy if exists "Profiles are editable by their owner" on public.profiles;
create policy "Profiles are editable by their owner" on public.profiles
for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Domains are public" on public.domains;
create policy "Domains are public" on public.domains
for select to anon, authenticated using (true);

drop policy if exists "Published lessons are public" on public.lessons;
create policy "Published lessons are public" on public.lessons
for select to anon, authenticated using (published = true);
drop policy if exists "Enrolled users can read unpublished lessons" on public.lessons;
create policy "Enrolled users can read unpublished lessons" on public.lessons
for select to authenticated using (public.has_active_enrollment(domain_slug));

drop policy if exists "Users can view their enrollments" on public.enrollments;
create policy "Users can view their enrollments" on public.enrollments
for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can request an enrollment" on public.enrollments;
create policy "Users can request an enrollment" on public.enrollments
for insert to authenticated with check (auth.uid() = user_id and status = 'pending_payment');

drop policy if exists "Users can view their lesson progress" on public.lesson_progress;
create policy "Users can view their lesson progress" on public.lesson_progress
for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Enrolled users can record lesson progress" on public.lesson_progress;
create policy "Enrolled users can record lesson progress" on public.lesson_progress
for insert to authenticated
with check (
  auth.uid() = user_id
  and exists (
    select 1 from public.lessons l
    where l.id = lesson_id
      and public.has_active_enrollment(l.domain_slug)
  )
);
drop policy if exists "Users can remove their lesson progress" on public.lesson_progress;
create policy "Users can remove their lesson progress" on public.lesson_progress
for delete to authenticated using (auth.uid() = user_id);

grant usage on schema public to anon, authenticated;
grant select on public.domains to anon, authenticated;
grant select on public.lessons to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert on public.enrollments to authenticated;
grant select, insert, delete on public.lesson_progress to authenticated;
grant execute on function public.has_active_enrollment(text) to authenticated;

