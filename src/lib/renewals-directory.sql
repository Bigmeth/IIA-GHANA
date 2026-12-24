-- ═══════════════════════════════════════════════════
-- RENEWALS & DIRECTORY — run in Supabase SQL Editor
-- 1. Adds subscription_due_date to members table
-- 2. Lets approved members read the directory
-- ═══════════════════════════════════════════════════

-- Track when annual subscription is due
alter table members
  add column if not exists subscription_due_date date;

-- Set due date to 1 year from approval for already-approved members
update members
  set subscription_due_date = (approved_at::date + interval '1 year')
  where status = 'approved'
    and approved_at is not null
    and subscription_due_date is null;

-- Members can read the directory (approved members only, limited fields)
drop policy if exists "Approved members can view directory" on members;
create policy "Approved members can view directory"
  on members for select
  using (
    status = 'approved'
    and exists (
      select 1 from members m2
      where m2.user_id = auth.uid()
        and m2.status  = 'approved'
    )
  );
