-- HAIFY: schema initial Supabase (sans paiement)
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'learner' check (role in ('learner','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain_id text not null,
  lesson_number int not null check (lesson_number between 1 and 16),
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  unique(user_id, domain_id, lesson_number)
);

create table if not exists public.lesson_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain_id text not null,
  lesson_number int not null check (lesson_number between 1 and 16),
  answer text not null check (char_length(answer) <= 12000),
  feedback text,
  score numeric(5,2) check (score between 0 and 100),
  created_at timestamptz not null default now()
);

-- Abonnements créés/validés manuellement tant qu'aucun prestataire de paiement n'est choisi.
create table if not exists public.domain_access (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain_id text not null,
  status text not null default 'pending' check (status in ('pending','active','expired','cancelled')),
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  unique(user_id, domain_id)
);

create or replace function public.is_haify_admin()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.lesson_submissions enable row level security;
alter table public.domain_access enable row level security;

create policy "profile read own or admin" on public.profiles for select
using (id = auth.uid() or public.is_haify_admin());
create policy "profile update own" on public.profiles for update
using (id = auth.uid()) with check (id = auth.uid() and role = 'learner');
create policy "profile insert own" on public.profiles for insert
with check (id = auth.uid() and role = 'learner');

create policy "progress own or admin" on public.lesson_progress for select
using (user_id = auth.uid() or public.is_haify_admin());
create policy "progress write own" on public.lesson_progress for insert
with check (user_id = auth.uid());
create policy "progress update own" on public.lesson_progress for update
using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "submissions own or admin" on public.lesson_submissions for select
using (user_id = auth.uid() or public.is_haify_admin());
create policy "submissions create own" on public.lesson_submissions for insert
with check (user_id = auth.uid());

create policy "access own or admin" on public.domain_access for select
using (user_id = auth.uid() or public.is_haify_admin());
create policy "access admin manage" on public.domain_access for all
using (public.is_haify_admin()) with check (public.is_haify_admin());

-- Le rôle admin doit être attribué manuellement depuis le tableau de bord Supabase.


-- Création automatique du profil à chaque inscription Supabase Auth.
create or replace function public.handle_new_haify_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''), 'learner')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_haify on auth.users;
create trigger on_auth_user_created_haify
after insert on auth.users
for each row execute procedure public.handle_new_haify_user();

-- Examens finaux : une soumission par tentative, historique conservé.
create table if not exists public.exam_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain_id text not null,
  answers jsonb not null,
  feedback text not null default '',
  score numeric(5,2) not null check (score between 0 and 100),
  passed boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.exam_submissions enable row level security;

drop policy if exists "exam submissions own or admin" on public.exam_submissions;
create policy "exam submissions own or admin" on public.exam_submissions
for select using (user_id = auth.uid() or public.is_haify_admin());

drop policy if exists "exam submissions create own" on public.exam_submissions;
create policy "exam submissions create own" on public.exam_submissions
for insert with check (user_id = auth.uid());

create index if not exists lesson_progress_user_domain_idx
  on public.lesson_progress(user_id, domain_id);
create index if not exists lesson_submissions_user_created_idx
  on public.lesson_submissions(user_id, created_at desc);
create index if not exists exam_submissions_user_created_idx
  on public.exam_submissions(user_id, created_at desc);
create index if not exists domain_access_user_status_idx
  on public.domain_access(user_id, status);
