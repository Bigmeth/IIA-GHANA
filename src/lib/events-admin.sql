-- ═══════════════════════════════════════════════════
-- EVENTS ADMIN ACCESS — run in Supabase SQL Editor
-- Public keeps read access; only staff may add,
-- edit, or delete events.
-- ═══════════════════════════════════════════════════

drop policy if exists "Staff can insert events"  on events;
drop policy if exists "Staff can update events"  on events;
drop policy if exists "Staff can delete events"  on events;
drop policy if exists "Anyone can view events"    on events;

-- Public read (kept from original schema)
create policy "Anyone can view events"
  on events for select
  using (true);

-- Staff write access, matched by session email
create policy "Staff can insert events"
  on events for insert
  with check (
    exists (
      select 1 from staff s
      where s.email = auth.jwt() ->> 'email'
        and s.is_active
    )
  );

create policy "Staff can update events"
  on events for update
  using (
    exists (
      select 1 from staff s
      where s.email = auth.jwt() ->> 'email'
        and s.is_active
    )
  );

create policy "Staff can delete events"
  on events for delete
  using (
    exists (
      select 1 from staff s
      where s.email = auth.jwt() ->> 'email'
        and s.is_active
    )
  );
