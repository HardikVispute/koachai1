-- Koach: profiles (app users), questions (LaTeX-friendly text), test_results
-- Requires: Supabase Auth (auth.users)

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- App users (1:1 with auth.users). Use this for foreign keys — not auth.users directly.
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'Application user row; mirrors auth.users.id.';

-- ---------------------------------------------------------------------------
-- Questions: stem/options/solutions are plain text; store LaTeX for KaTeX/MathJax as needed.
-- ---------------------------------------------------------------------------
create table public.questions (
  id uuid primary key default gen_random_uuid(),
  subject text,
  difficulty text,
  stem text not null,
  stem_format text not null default 'latex'
    check (stem_format in ('plain', 'latex', 'mixed')),
  options jsonb,
  correct_answer text,
  solution text,
  solution_format text not null default 'latex'
    check (solution_format in ('plain', 'latex', 'mixed')),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.questions is 'Assessment items; text columns may contain LaTeX (render with KaTeX). options is JSON, e.g. [{"id":"A","text":"...","format":"latex"}].';
comment on column public.questions.stem_format is 'How to render stem: plain, latex, or mixed.';
comment on column public.questions.options is 'JSON array of choices; text fields may hold LaTeX.';

create index questions_subject_idx on public.questions (subject);
create index questions_created_by_idx on public.questions (created_by);

-- ---------------------------------------------------------------------------
-- Test results: one row per attempt; per-question detail in responses JSON.
-- ---------------------------------------------------------------------------
create table public.test_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text,
  started_at timestamptz,
  completed_at timestamptz not null default now(),
  score numeric(6, 2),
  raw_score numeric(10, 2),
  max_score numeric(10, 2),
  responses jsonb not null default '[]'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

comment on table public.test_results is 'A single test/practice session result. responses: [{ "question_id", "answer", "correct", "time_ms" }].';
comment on column public.test_results.score is 'Optional percentage or normalized score; interpret with raw_score/max_score as needed.';

create index test_results_user_id_idx on public.test_results (user_id);
create index test_results_completed_at_idx on public.test_results (completed_at desc);

-- ---------------------------------------------------------------------------
-- updated_at
-- ---------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

create trigger questions_updated_at
  before update on public.questions
  for each row
  execute function public.handle_updated_at();

-- ---------------------------------------------------------------------------
-- New auth user -> profile (function in private schema; not callable from API)
-- ---------------------------------------------------------------------------
create schema if not exists private;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      case
        when new.email is not null and position('@' in new.email) > 0
        then split_part(new.email, '@', 1)
        else 'User'
      end
    ),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function private.handle_new_user();

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.questions enable row level security;
alter table public.test_results enable row level security;

-- Profiles
create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using (id = (select auth.uid()));

create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check (id = (select auth.uid()));

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- Questions: readable by any signed-in user; writes by creator
create policy "questions_select_authenticated"
  on public.questions for select
  to authenticated
  using (true);

create policy "questions_insert_own"
  on public.questions for insert
  to authenticated
  with check (created_by = (select auth.uid()));

create policy "questions_update_own"
  on public.questions for update
  to authenticated
  using (created_by = (select auth.uid()))
  with check (created_by = (select auth.uid()));

create policy "questions_delete_own"
  on public.questions for delete
  to authenticated
  using (created_by = (select auth.uid()));

-- Test results: only owner
create policy "test_results_select_own"
  on public.test_results for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy "test_results_insert_own"
  on public.test_results for insert
  to authenticated
  with check (user_id = (select auth.uid()));

create policy "test_results_update_own"
  on public.test_results for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "test_results_delete_own"
  on public.test_results for delete
  to authenticated
  using (user_id = (select auth.uid()));
