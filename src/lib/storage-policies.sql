-- ═══════════════════════════════════════════════════
-- STORAGE BUCKET POLICIES
-- Run this in Supabase SQL Editor
-- ═══════════════════════════════════════════════════

-- Allow anyone to upload to member-photos
create policy "Allow public uploads to member-photos"
  on storage.objects for insert
  with check (bucket_id = 'member-photos');

-- Allow anyone to upload to payment-receipts
create policy "Allow public uploads to payment-receipts"
  on storage.objects for insert
  with check (bucket_id = 'payment-receipts');

-- Allow anyone to upload to certificates
create policy "Allow public uploads to certificates"
  on storage.objects for insert
  with check (bucket_id = 'certificates');

-- Allow anyone to upload to declarations
create policy "Allow public uploads to declarations"
  on storage.objects for insert
  with check (bucket_id = 'declarations');

-- Allow authenticated staff to view all files
create policy "Allow staff to view member-photos"
  on storage.objects for select
  using (bucket_id = 'member-photos' and auth.role() = 'authenticated');

create policy "Allow staff to view payment-receipts"
  on storage.objects for select
  using (bucket_id = 'payment-receipts' and auth.role() = 'authenticated');

create policy "Allow staff to view certificates"
  on storage.objects for select
  using (bucket_id = 'certificates' and auth.role() = 'authenticated');

create policy "Allow staff to view declarations"
  on storage.objects for select
  using (bucket_id = 'declarations' and auth.role() = 'authenticated');
