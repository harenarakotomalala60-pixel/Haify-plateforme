-- Monthly course access: one paid monthly installment unlocks only that month's lessons.
alter table public.lessons add column if not exists month_number integer;
with ranked as (
  select id, position,
         count(*) over (partition by domain_slug) as total_lessons
  from public.lessons
)
update public.lessons l
set month_number = least(6, greatest(1, ceil(r.position * 6.0 / nullif(r.total_lessons,0))::integer))
from ranked r
where l.id = r.id and l.month_number is null;
alter table public.lessons alter column month_number set default 1;
alter table public.lessons alter column month_number set not null;
alter table public.lessons drop constraint if exists lessons_month_number_check;
alter table public.lessons add constraint lessons_month_number_check check (month_number between 1 and 6);

alter table public.enrollments add column if not exists current_month integer not null default 0;
alter table public.enrollments drop constraint if exists enrollments_current_month_check;
alter table public.enrollments add constraint enrollments_current_month_check check (current_month between 0 and 6);

create or replace function public.has_active_enrollment(p_domain_slug text)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select public.is_haify_admin() or exists (
    select 1 from public.enrollments e
    where e.user_id = auth.uid()
      and e.domain_slug = p_domain_slug
      and e.status = 'active'
      and e.current_month between 1 and 6
  );
$$;

create or replace function public.has_lesson_access(p_lesson_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select public.is_haify_admin() or exists (
    select 1
    from public.lessons l
    join public.enrollments e on e.domain_slug = l.domain_slug
    where l.id = p_lesson_id
      and e.user_id = auth.uid()
      and e.status = 'active'
      and l.month_number <= e.current_month
  );
$$;

create or replace function public.has_assessment_access(p_assessment_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select public.is_haify_admin() or exists (
    select 1
    from public.assessments a
    join public.enrollments e on e.domain_slug = a.domain_slug
    where a.id = p_assessment_id
      and e.user_id = auth.uid()
      and e.status = 'active'
      and (
        (a.kind = 'final' and e.current_month = 6)
        or (a.month_number is not null and a.month_number <= e.current_month)
      )
  );
$$;

drop policy if exists "Active learners can read lessons" on public.lessons;
create policy "Learners can read only paid month lessons"
on public.lessons for select to authenticated
using (published and public.has_lesson_access(id));

drop policy if exists "Enrolled learners can read assessments" on public.assessments;
create policy "Learners can read only paid month assessments"
on public.assessments for select to authenticated
using (published and public.has_assessment_access(id));

drop policy if exists "Enrolled users can record lesson progress" on public.lesson_progress;
create policy "Users can record progress only for unlocked lessons"
on public.lesson_progress for insert to authenticated
with check (
  auth.uid() = user_id
  and public.has_lesson_access(lesson_id)
);
