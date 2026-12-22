-- ═══════════════════════════════════════════════════
-- STAFF SECURITY — run in Supabase SQL Editor
-- 1. Seeds the admin staff row (API auth depends on it)
-- 2. Tightens members-table policies:
--    • members can only READ their own row
--    • staff can read/update any row
--    • (previously ANY authenticated user could read all
--      members, and members could edit payment_verified /
--      status / member_number on their own row)
-- ═══════════════════════════════════════════════════

-- ── 1. Staff table setup ──
insert into staff (full_name, email, role, is_active)
values ('Administrator', 'admin@iiaghana.com.gh', 'super_admin', true)
on conflict (email) do update set is_active = true;

alter table staff enable row level security;

drop policy if exists "Staff can view staff" on staff;
create policy "Staff can view staff"
  on staff for select
  using (auth.jwt() ->> 'email' = email and is_active);

-- ── 2. Replace broad members policies ──
drop policy if exists "Staff can view all members"    on members;
drop policy if exists "Staff can update members"    on members;
drop policy if exists "Members can view own application" on members;
drop policy if exists "Members can update own profile"   on members;

-- Members: read their own application only
create policy "Members can view own application"
  on members for select
  using (auth.uid() = user_id);

-- Staff: read all members (matched by session email)
create policy "Staff can view all members"
  on members for select
  using (
    exists (
      select 1 from staff s
      where s.email = auth.jwt() ->> 'email'
        and s.is_active
    )
  );

-- Staff: update members (approve/reject/verify)
create policy "Staff can update members"
  on members for update
  using (
    exists (
      select 1 from staff s
      where s.email = auth.jwt() ->> 'email'
        and s.is_active
    )
  );

-- Public insert for the registration form stays in place
-- ("Anyone can submit application") — untouched.
