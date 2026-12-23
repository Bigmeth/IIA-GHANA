-- ═══════════════════════════════════════════════════
-- GO-LIVE CLEANUP — run in Supabase SQL Editor
-- Removes ALL test data before launch.
-- WARNING: deletes every membership application and
-- every event (including test events). Keeps staff
-- accounts, enquiries, payments and audit log rows.
-- Run ONLY when you are ready to clear tests.
-- ═══════════════════════════════════════════════════

-- 1. Remove test membership applications and member rows
delete from members;

-- 2. Remove every event added so far (test events)
delete from events;

-- 3. Remove uploaded test files from storage buckets
delete from storage.objects
  where bucket_id in ('member-photos', 'payment-receipts',
                      'certificates', 'declarations', 'events');

-- 4. Optional: also clear test payment records
-- (uncomment the next line if you want them gone too)
-- delete from payments;

-- Staff rows, enquiries and the audit log are kept.
