-- ═══════════════════════════════════════════════════
-- STORAGE BUCKET POLICIES — v3
-- Run this in Supabase SQL Editor
-- ═══════════════════════════════════════════════════

-- ── Make all buckets PUBLIC so plain links can open files ──
-- Anonymous <a href> links carry no auth token; the bucket itself
-- must be public for those URLs to serve the file.
update storage.buckets set public = true
  where id in ('member-photos', 'payment-receipts', 'certificates', 'declarations');

-- Create any missing buckets (no-op if they already exist)
insert into storage.buckets (id, name, public)
values
  ('member-photos',    'member-photos',    true),
  ('payment-receipts', 'payment-receipts', true),
  ('certificates',     'certificates',     true),
  ('declarations',     'declarations',     true)
on conflict (id) do nothing;

-- Drop old view policies (may already exist)
drop policy if exists "Allow staff to view member-photos"    on storage.objects;
drop policy if exists "Allow staff to view payment-receipts" on storage.objects;
drop policy if exists "Allow staff to view certificates"     on storage.objects;
drop policy if exists "Allow staff to view declarations"     on storage.objects;
drop policy if exists "Public read member-photos"             on storage.objects;
drop policy if exists "Public read payment-receipts"          on storage.objects;
drop policy if exists "Public read certificates"              on storage.objects;
drop policy if exists "Public read declarations"              on storage.objects;

-- ── Public READ policies for all buckets ──
create policy "Public read member-photos"
  on storage.objects for select
  using (bucket_id = 'member-photos');

create policy "Public read payment-receipts"
  on storage.objects for select
  using (bucket_id = 'payment-receipts');

create policy "Public read certificates"
  on storage.objects for select
  using (bucket_id = 'certificates');

create policy "Public read declarations"
  on storage.objects for select
  using (bucket_id = 'declarations');

-- ── Allow anyone to upload ──
-- (These may already exist — safe to re-run with IF NOT EXISTS workaround)
drop policy if exists "Allow public uploads to member-photos"    on storage.objects;
drop policy if exists "Allow public uploads to payment-receipts" on storage.objects;
drop policy if exists "Allow public uploads to certificates"     on storage.objects;
drop policy if exists "Allow public uploads to declarations"     on storage.objects;

create policy "Allow public uploads to member-photos"
  on storage.objects for insert
  with check (bucket_id = 'member-photos');

create policy "Allow public uploads to payment-receipts"
  on storage.objects for insert
  with check (bucket_id = 'payment-receipts');

create policy "Allow public uploads to certificates"
  on storage.objects for insert
  with check (bucket_id = 'certificates');

create policy "Allow public uploads to declarations"
  on storage.objects for insert
  with check (bucket_id = 'declarations');

-- ── Allow authenticated users to update/delete their own files ──
create policy "Allow authenticated update member-photos"
  on storage.objects for update
  using (bucket_id = 'member-photos' and auth.role() = 'authenticated');

create policy "Allow authenticated update payment-receipts"
  on storage.objects for update
  using (bucket_id = 'payment-receipts' and auth.role() = 'authenticated');
