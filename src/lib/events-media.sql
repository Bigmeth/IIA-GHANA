-- ═══════════════════════════════════════════════════
-- EVENT FLYERS / IMAGES — run in Supabase SQL Editor
-- 1. Adds an image_url column to events
-- 2. Creates a public "events" storage bucket for flyers
-- ═══════════════════════════════════════════════════

alter table events
  add column if not exists image_url text;

-- Public bucket for event flyers
insert into storage.buckets (id, name, public)
values ('events', 'events', true)
on conflict (id) do update set public = true;

-- Anyone can read event flyers (links carry no auth token)
drop policy if exists "Public read events media" on storage.objects;
create policy "Public read events media"
  on storage.objects for select
  using (bucket_id = 'events');

-- Staff can upload flyers
drop policy if exists "Staff can upload event flyers" on storage.objects;
create policy "Staff can upload event flyers"
  on storage.objects for insert
  with check (
    bucket_id = 'events'
    and exists (
      select 1 from staff s
      where s.email = auth.jwt() ->> 'email'
        and s.is_active
    )
  );

-- Staff can replace/delete flyers
drop policy if exists "Staff can update event flyers" on storage.objects;
create policy "Staff can update event flyers"
  on storage.objects for update
  using (
    bucket_id = 'events'
    and exists (
      select 1 from staff s
      where s.email = auth.jwt() ->> 'email'
        and s.is_active
    )
  );
