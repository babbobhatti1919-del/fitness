-- Add stripe customer and subscription fields to the auth.users table or a public.profiles table.
-- Since Supabase creates users in auth.users by default, it is common to create a public.users table or public.profiles table linked via trigger.
-- First check if a public profiles or users table already exists.

-- Add stripe columns (customize table name if you use 'profiles' instead of 'users')
ALTER TABLE public.users 
ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT,
ADD COLUMN IF NOT EXISTS stripe_subscription_status TEXT;

-- Alternatively if using 'profiles' table:
-- ALTER TABLE public.profiles 
-- ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT,
-- ADD COLUMN IF NOT EXISTS stripe_subscription_status TEXT;
