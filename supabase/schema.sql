-- StudyAI Phase 2 schema
-- Run in Supabase SQL editor (or via migrations).

create extension if not exists pgcrypto;

-- Profiles: one row per auth.users row.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  first_name text not null default '',
  last_name text not null default '',
  role text not null default 'student' check (role in ('student','teacher','admin')),
  school text not null default '',
  school_code text,
  level text not null default 'high' check (level in ('primary','middle','high')),
  grade text not null default 'Lykeio B',
  curriculum text not null default 'greek' check (curriculum in ('greek','international')),
  language text not null default 'el' check (language in ('el','en')),
  daily_goal_minutes int not null default 90,
  weekly_goal_minutes int not null default 420,
  notify_homework boolean not null default true,
  notify_exams boolean not null default true,
  notify_weekly_report boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- School access codes. In production, manage via admin tools.
create table if not exists public.school_codes (
  code text primary key,
  school_name text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.school_codes (code, school_name, active)
values
  ('ATHENS','Aegean Academy',true),
  ('LYCEE1','Lyceum of Athens',true),
  ('NORTH1','Northgate International',true)
on conflict (code) do nothing;

-- Planner tasks
create table if not exists public.planner_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  subject text not null default 'General',
  date date not null,
  time text not null default '09:00',
  duration_minutes int not null default 30,
  kind text not null default 'study' check (kind in ('homework','study','exam','personal')),
  completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Homework completion state (for demo homework items tracked by id)
create table if not exists public.homework_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  homework_id text not null,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, homework_id)
);

-- Study sessions/progress log (simple)
create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text,
  minutes int not null default 0,
  kind text not null default 'study',
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists planner_tasks_set_updated_at on public.planner_tasks;
create trigger planner_tasks_set_updated_at before update on public.planner_tasks
for each row execute function public.set_updated_at();

-- Create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  insert into public.profiles (id, email, first_name, last_name, role, school_code, language)
  values (
    new.id,
    coalesce(new.email,''),
    coalesce(meta->>'first_name',''),
    coalesce(meta->>'last_name',''),
    case when meta->>'role' in ('student','teacher','admin') then meta->>'role' else 'student' end,
    nullif(meta->>'school_code',''),
    case when meta->>'language' in ('el','en') then meta->>'language' else 'el' end
  )
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.school_codes enable row level security;
alter table public.planner_tasks enable row level security;
alter table public.homework_state enable row level security;
alter table public.study_sessions enable row level security;

-- Profiles: users can read/update own profile. Admins can read profiles in same school (simple starter policy).
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);

-- School codes: readable for validation (anon/auth). In production tighten with RPC.
drop policy if exists "school_codes_read" on public.school_codes;
create policy "school_codes_read" on public.school_codes for select using (active = true);

-- Planner tasks: owner only
drop policy if exists "planner_tasks_owner" on public.planner_tasks;
create policy "planner_tasks_owner" on public.planner_tasks for all
using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Homework state: owner only
drop policy if exists "homework_state_owner" on public.homework_state;
create policy "homework_state_owner" on public.homework_state for all
using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Study sessions: owner only
drop policy if exists "study_sessions_owner" on public.study_sessions;
create policy "study_sessions_owner" on public.study_sessions for all
using (auth.uid() = user_id) with check (auth.uid() = user_id);


-- Grants (required for PostgREST / Supabase client access)
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select on public.school_codes to anon, authenticated;
grant select, insert, update, delete on public.planner_tasks to authenticated;
grant select, insert, update, delete on public.homework_state to authenticated;
grant select, insert, update, delete on public.study_sessions to authenticated;
