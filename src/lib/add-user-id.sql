-- Add user_id column to link members to their auth account
alter table members add column if not exists user_id uuid references auth.users(id);

-- Add index for fast lookup by user_id
create index if not exists members_user_id_idx on members(user_id);

-- Allow members to read their own application
create policy "Members can view own application"
  on members for select
  using (auth.uid() = user_id);

-- Allow members to update their own contact details
create policy "Members can update own profile"
  on members for update
  using (auth.uid() = user_id);
