-- ============================================================
-- IRONFORGE GYM — Supabase Database Schema
-- ============================================================
-- Run this in your Supabase project:
--   Dashboard → SQL Editor → New Query → paste & run
-- ============================================================


-- ─── 1. MEMBERS TABLE ────────────────────────────────────────
create table if not exists public.members (
  id          uuid primary key default gen_random_uuid(),
  name        text        not null,
  phone       text        not null,
  plan        text        not null,
  fees_paid   numeric     not null default 0,
  due_amount  numeric     not null default 0,
  due_date    date        not null,
  joined_at   timestamptz not null default now()
);

-- Index for search performance
create index if not exists members_name_idx  on public.members (name);
create index if not exists members_phone_idx on public.members (phone);

-- ─── 2. ENQUIRIES TABLE ──────────────────────────────────────
create table if not exists public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  name        text        not null,
  phone       text        not null,
  message     text        not null,
  created_at  timestamptz not null default now()
);

-- ─── 3. ADMISSIONS TABLE ─────────────────────────────────────
create table if not exists public.admissions (
  id          uuid primary key default gen_random_uuid(),
  name        text        not null,
  age         integer     not null,
  phone       text        not null,
  address     text        not null,
  plan        text        not null,
  created_at  timestamptz not null default now()
);


-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
-- Public can INSERT enquiries and admissions (contact/join forms).
-- Only authenticated admin can SELECT/UPDATE/DELETE everything.
-- ============================================================

-- Enable RLS on all tables
alter table public.members    enable row level security;
alter table public.enquiries  enable row level security;
alter table public.admissions enable row level security;


-- ── MEMBERS: only authenticated users (admin) ──
create policy "Admin can read members"
  on public.members for select
  to authenticated using (true);

create policy "Admin can insert members"
  on public.members for insert
  to authenticated with check (true);

create policy "Admin can update members"
  on public.members for update
  to authenticated using (true);

create policy "Admin can delete members"
  on public.members for delete
  to authenticated using (true);


-- ── ENQUIRIES: public can insert, admin can read ──
create policy "Anyone can submit enquiry"
  on public.enquiries for insert
  to anon, authenticated with check (true);

create policy "Admin can read enquiries"
  on public.enquiries for select
  to authenticated using (true);


-- ── ADMISSIONS: public can insert, admin can read ──
create policy "Anyone can submit admission"
  on public.admissions for insert
  to anon, authenticated with check (true);

create policy "Admin can read admissions"
  on public.admissions for select
  to authenticated using (true);


-- ============================================================
-- SEED DATA (optional demo rows — delete before production)
-- ============================================================

insert into public.members (name, phone, plan, fees_paid, due_amount, due_date) values
  ('Rahul Verma',   '9876543210', 'Iron Champion',  4999,  0,    now() + interval '25 days'),
  ('Sneha Kapoor',  '9823456789', 'Monthly Grind',  1499,  1499, now() - interval '5 days'),
  ('Amit Sharma',   '9112233445', 'Zen Warrior',    2499,  0,    now() + interval '10 days'),
  ('Priya Nair',    '9034567812', 'Monthly Grind',  1499,  1499, now() - interval '2 days'),
  ('Kiran Malhotra','9765432109', 'Iron Champion',  4999,  2500, now() + interval '3 days');
