-- ═══════════════════════════════════════════════════
-- IIA GHANA DATABASE SCHEMA
-- Run this in Supabase SQL Editor
-- ═══════════════════════════════════════════════════

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────────────────
-- MEMBERS TABLE
-- Stores all membership applications and member records
-- ─────────────────────────────────────────────────────
create table if not exists members (
  id                    uuid default uuid_generate_v4() primary key,
  created_at            timestamptz default now(),
  updated_at            timestamptz default now(),

  -- Application reference
  ref_number            text unique not null,

  -- Personal
  first_name            text not null,
  last_name             text not null,
  other_names           text,
  date_of_birth         date,
  gender                text,
  nationality           text,
  photo_url             text,

  -- Contact
  email                 text unique not null,
  phone                 text,
  alt_phone             text,
  home_address          text,
  city                  text,
  region                text,
  postal_address        text,
  digital_address       text,

  -- Employment
  employer              text,
  job_title             text,
  department            text,
  employer_address      text,
  work_phone            text,
  work_email            text,
  supervisor_name       text,
  supervisor_title      text,
  supervisor_email      text,
  years_experience      text,

  -- Qualifications
  highest_qualification text,
  institution           text,
  year_graduated        text,
  other_qualifications  text,
  professional_certs    text,
  cert_files_urls       text[],

  -- Membership
  membership_category   text,
  referred_by           text,
  referral_member_no    text,
  member_number         text unique,

  -- Payment
  payment_method        text,
  payment_receipt_url   text,
  payment_verified      boolean default false,
  payment_verified_by   text,
  payment_verified_at   timestamptz,

  -- Employer Declaration
  employer_declaration_url text,
  declaration_verified     boolean default false,

  -- Application Status
  status                text default 'pending',
  -- pending | under_review | approved | rejected | provisional
  status_note           text,
  reviewed_by           text,
  reviewed_at           timestamptz,
  provisional_sent_at   timestamptz,
  approved_at           timestamptz,

  -- Annual Subscription
  subscription_status   text default 'unpaid',
  -- unpaid | paid | overdue
  subscription_paid_at  timestamptz,
  subscription_amount   numeric,
  training_levy_paid    boolean default false,

  -- Declaration
  declare_name          text,
  declare_date          date,
  agree_ethics          boolean default false,
  agree_accuracy        boolean default false
);

-- ─────────────────────────────────────────────────────
-- STAFF TABLE
-- IIA Ghana staff and admin accounts
-- ─────────────────────────────────────────────────────
create table if not exists staff (
  id          uuid default uuid_generate_v4() primary key,
  created_at  timestamptz default now(),
  user_id     uuid references auth.users(id) on delete cascade,
  full_name   text not null,
  email       text unique not null,
  role        text not null default 'officer',
  -- super_admin | admin | officer
  is_active   boolean default true,
  last_login  timestamptz
);

-- ─────────────────────────────────────────────────────
-- PAYMENTS TABLE
-- All payment records (registration + annual subscriptions)
-- ─────────────────────────────────────────────────────
create table if not exists payments (
  id              uuid default uuid_generate_v4() primary key,
  created_at      timestamptz default now(),
  member_id       uuid references members(id) on delete cascade,
  amount          numeric not null,
  currency        text default 'GHS',
  payment_type    text not null,
  -- registration | annual_subscription | training_levy
  payment_method  text,
  receipt_url     text,
  status          text default 'pending',
  -- pending | verified | rejected
  verified_by     text,
  verified_at     timestamptz,
  notes           text
);

-- ─────────────────────────────────────────────────────
-- ENQUIRIES TABLE
-- Contact form submissions from the website
-- ─────────────────────────────────────────────────────
create table if not exists enquiries (
  id          uuid default uuid_generate_v4() primary key,
  created_at  timestamptz default now(),
  full_name   text not null,
  email       text not null,
  subject     text,
  message     text not null,
  status      text default 'unread',
  -- unread | read | replied
  replied_by  text,
  replied_at  timestamptz,
  reply_note  text
);

-- ─────────────────────────────────────────────────────
-- AUDIT LOG TABLE
-- Every action by every staff member — permanent record
-- ─────────────────────────────────────────────────────
create table if not exists audit_log (
  id          uuid default uuid_generate_v4() primary key,
  created_at  timestamptz default now(),
  staff_id    uuid references staff(id),
  staff_name  text,
  action      text not null,
  entity      text,
  -- members | payments | enquiries | staff
  entity_id   text,
  details     jsonb,
  ip_address  text
);

-- ─────────────────────────────────────────────────────
-- EVENTS TABLE
-- IIA Ghana events and training programmes
-- ─────────────────────────────────────────────────────
create table if not exists events (
  id            uuid default uuid_generate_v4() primary key,
  created_at    timestamptz default now(),
  title         text not null,
  event_type    text,
  description   text,
  event_date    date,
  end_date      date,
  location      text,
  cpe_credits   integer,
  capacity      integer,
  fee           numeric default 0,
  status        text default 'upcoming',
  -- upcoming | completed | cancelled
  created_by    text
);

-- ─────────────────────────────────────────────────────
-- EVENT REGISTRATIONS TABLE
-- ─────────────────────────────────────────────────────
create table if not exists event_registrations (
  id          uuid default uuid_generate_v4() primary key,
  created_at  timestamptz default now(),
  event_id    uuid references events(id) on delete cascade,
  member_id   uuid references members(id) on delete cascade,
  full_name   text,
  email       text,
  phone       text,
  status      text default 'registered',
  -- registered | attended | cancelled
  payment_status text default 'pending'
);

-- ─────────────────────────────────────────────────────
-- ROW LEVEL SECURITY POLICIES
-- ─────────────────────────────────────────────────────

-- Members: only authenticated staff can read all, members can read own
alter table members enable row level security;
alter table payments enable row level security;
alter table enquiries enable row level security;
alter table audit_log enable row level security;
alter table staff enable row level security;
alter table events enable row level security;
alter table event_registrations enable row level security;

-- Allow public to INSERT new applications (registration form)
create policy "Anyone can submit application"
  on members for insert
  with check (true);

-- Allow public to INSERT enquiries
create policy "Anyone can submit enquiry"
  on enquiries for insert
  with check (true);

-- Allow public to read upcoming events
create policy "Anyone can view events"
  on events for select
  using (true);

-- Staff can read and update members
create policy "Staff can view all members"
  on members for select
  using (auth.role() = 'authenticated');

create policy "Staff can update members"
  on members for update
  using (auth.role() = 'authenticated');

-- Staff can view all payments
create policy "Staff can view all payments"
  on payments for select
  using (auth.role() = 'authenticated');

create policy "Staff can update payments"
  on payments for update
  using (auth.role() = 'authenticated');

-- Staff can view enquiries
create policy "Staff can view enquiries"
  on enquiries for select
  using (auth.role() = 'authenticated');

create policy "Staff can update enquiries"
  on enquiries for update
  using (auth.role() = 'authenticated');

-- Only authenticated can view audit log
create policy "Staff can view audit log"
  on audit_log for select
  using (auth.role() = 'authenticated');

-- Auto-update updated_at on members
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger members_updated_at
  before update on members
  for each row execute function update_updated_at();

-- ─────────────────────────────────────────────────────
-- STORAGE BUCKETS
-- For file uploads
-- ─────────────────────────────────────────────────────
insert into storage.buckets (id, name, public)
values 
  ('member-photos', 'member-photos', false),
  ('certificates', 'certificates', false),
  ('payment-receipts', 'payment-receipts', false),
  ('declarations', 'declarations', false)
on conflict do nothing;
