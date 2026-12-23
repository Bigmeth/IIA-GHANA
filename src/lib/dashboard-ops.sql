-- ═══════════════════════════════════════════════════
-- DASHBOARD OPERATIONS — run in Supabase SQL Editor
-- 1. Locks the audit log so only staff can read it
-- 2. Lets staff read and update enquiries
-- ═══════════════════════════════════════════════════

-- Audit log: staff-only read access
alter table audit_log enable row level security;

drop policy if exists "Staff can view audit log" on audit_log;
create policy "Staff can view audit log"
  on audit_log for select
  using (
    exists (
      select 1 from staff s
      where s.email = auth.jwt() ->> 'email'
        and s.is_active
    )
  );

-- Enquiries: staff can read the inbox
drop policy if exists "Staff can view enquiries" on enquiries;
create policy "Staff can view enquiries"
  on enquiries for select
  using (
    exists (
      select 1 from staff s
      where s.email = auth.jwt() ->> 'email'
        and s.is_active
    )
  );

-- Enquiries: staff can mark read / replied
drop policy if exists "Staff can update enquiries" on enquiries;
create policy "Staff can update enquiries"
  on enquiries for update
  using (
    exists (
      select 1 from staff s
      where s.email = auth.jwt() ->> 'email'
        and s.is_active
    )
  );
