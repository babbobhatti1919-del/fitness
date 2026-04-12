-- 1. Create Profiles Table (Linked to Supabase Auth)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  full_name text,
  username text unique,
  avatar_url text,
  weight_kg numeric,
  height_cm numeric,
  fitness_goal text,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Turn on Row Level Security (RLS) for privacy
alter table public.profiles enable row level security;

-- Create policies so users can only view and edit their own profile
create policy "Users can view their own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can insert their own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile" on public.profiles for update using (auth.uid() = id);

-- 2. Create Workouts Table (Individual session)
create table public.workouts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  date date default current_date not null,
  name text, -- e.g., "Leg Day", "Upper Body"
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table public.workouts enable row level security;
create policy "Users can manage their own workouts" on public.workouts for all using (auth.uid() = user_id);

-- 3. Create Workout Exercises Table (Exercises within a session)
create table public.workout_exercises (
  id uuid default gen_random_uuid() primary key,
  workout_id uuid references public.workouts(id) on delete cascade not null,
  name text not null, -- e.g., "Bench Press"
  sets integer not null,
  reps integer not null,
  weight_kg numeric not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table public.workout_exercises enable row level security;
create policy "Users can manage their own exercises" on public.workout_exercises for all 
using (
  workout_id in (select id from public.workouts where user_id = auth.uid())
);

-- 4. Create Nutrition Logs Table (Daily tracker)
create table public.nutrition_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  date date default current_date not null,
  total_calories integer default 0,
  protein_g integer default 0,
  carbs_g integer default 0,
  fats_g integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  unique(user_id, date) -- Ensure only one summary log per day per user
);

alter table public.nutrition_logs enable row level security;
create policy "Users can manage their own nutrition" on public.nutrition_logs for all using (auth.uid() = user_id);

-- 5. Trigger to automatically create a Profile when a new Auth User signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id)
  values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
