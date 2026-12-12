-- HAIFY administration and manual enrollment control (payments remain disabled).
-- Run after 202612120002_learning_ai_assessments.sql.

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

drop policy if exists "Admins can read their own admin membership" on public.admin_users;
create policy "Admins can read their own admin membership"
on public.admin_users for select to authenticated
using (auth.uid() = user_id);

create or replace function public.is_haify_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users a where a.user_id = auth.uid()
  );
$$;

create or replace function public.admin_list_enrollments()
returns table (
  enrollment_id uuid,
  user_id uuid,
  email text,
  full_name text,
  domain_slug text,
  status text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_haify_admin() then
    raise exception 'Accès administrateur requis' using errcode = '42501';
  end if;

  return query
  select e.id, e.user_id, u.email::text,
         coalesce(p.full_name, ''), e.domain_slug, e.status, e.created_at
  from public.enrollments e
  join auth.users u on u.id = e.user_id
  left join public.profiles p on p.id = e.user_id
  order by e.created_at desc;
end;
$$;

create or replace function public.admin_set_enrollment_status(
  p_enrollment_id uuid,
  p_status text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_haify_admin() then
    raise exception 'Accès administrateur requis' using errcode = '42501';
  end if;
  if p_status is null or p_status not in ('pending_payment','active','cancelled','expired') then
    raise exception 'Statut invalide';
  end if;

  update public.enrollments
  set status = p_status, updated_at = now()
  where id = p_enrollment_id;

  if not found then
    raise exception 'Inscription introuvable';
  end if;
  return true;
end;
$$;

revoke all on function public.is_haify_admin() from public, anon;
revoke all on function public.admin_list_enrollments() from public, anon;
revoke all on function public.admin_set_enrollment_status(uuid,text) from public, anon;
grant execute on function public.is_haify_admin() to authenticated;
grant execute on function public.admin_list_enrollments() to authenticated;
grant execute on function public.admin_set_enrollment_status(uuid,text) to authenticated;
grant select on public.admin_users to authenticated;

-- Après avoir créé ton compte HAIFY, remplace l'adresse ci-dessous par
-- l'adresse e-mail exacte du compte administrateur puis exécute :
-- insert into public.admin_users(user_id)
-- select id from auth.users where email = 'TON-EMAIL@EXEMPLE.COM'
-- on conflict (user_id) do nothing;
