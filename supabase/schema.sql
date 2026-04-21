-- ============================================================
-- Move One / Færðu einn — Supabase schema
-- Run this in the Supabase SQL Editor for a fresh project.
-- ============================================================

-- Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by everyone"
  on public.profiles for select
  using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- ============================================================
-- Level completions (best score per user per level)
-- ============================================================
create table if not exists public.level_completions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  level_id integer not null,
  moves integer not null,
  completed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (user_id, level_id)
);

alter table public.level_completions enable row level security;

create policy "Users can view their own completions"
  on public.level_completions for select
  using (auth.uid() = user_id);

create policy "Leaderboard: authenticated users see best scores"
  on public.level_completions for select
  using (auth.role() = 'authenticated');

create policy "Users can insert their own completions"
  on public.level_completions for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own completions"
  on public.level_completions for update
  using (auth.uid() = user_id);

create index if not exists idx_completions_user on public.level_completions(user_id);
create index if not exists idx_completions_level on public.level_completions(level_id);

-- ============================================================
-- Custom levels (user-designed puzzles — for Jens Jr. and friends)
-- ============================================================
create table if not exists public.custom_levels (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references auth.users(id) on delete cascade,
  title_is text not null,
  title_en text,
  desc_is text,
  desc_en text,
  difficulty text check (difficulty in ('easy', 'medium', 'hard')),
  qtips jsonb not null,
  solution jsonb not null,
  hint text,
  decorations jsonb,
  is_public boolean not null default false,
  play_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.custom_levels enable row level security;

create policy "Public custom levels are viewable by everyone"
  on public.custom_levels for select
  using (is_public = true or creator_id = auth.uid());

create policy "Users can insert their own custom levels"
  on public.custom_levels for insert
  with check (auth.uid() = creator_id);

create policy "Users can update their own custom levels"
  on public.custom_levels for update
  using (auth.uid() = creator_id);

create policy "Users can delete their own custom levels"
  on public.custom_levels for delete
  using (auth.uid() = creator_id);

-- ============================================================
-- Trigger: keep updated_at current
-- ============================================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists on_profile_updated on public.profiles;
create trigger on_profile_updated
  before update on public.profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists on_custom_level_updated on public.custom_levels;
create trigger on_custom_level_updated
  before update on public.custom_levels
  for each row execute function public.handle_updated_at();
