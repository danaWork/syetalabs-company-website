-- Talent network tables. Safe to run more than once.
create table if not exists talent_codes (
  id bigint generated always as identity primary key,
  email text not null,
  code_hash text not null,
  ip_hash text not null,
  attempts int not null default 0,
  used_at timestamptz,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists talent_codes_email_idx on talent_codes (email, created_at desc);
create index if not exists talent_codes_ip_idx on talent_codes (ip_hash, created_at desc);

create table if not exists talent_sessions (
  token_hash text primary key,
  email text not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists talent_profiles (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  full_name text not null,
  whatsapp text not null,
  city text not null default '',
  headline text not null,
  field text not null,
  level text not null,
  years int not null,
  skills text[] not null,
  summary text not null,
  experience jsonb not null default '[]',
  education text not null default '',
  english text not null,
  portfolio_url text not null default '',
  linkedin_url text not null default '',
  availability text not null,
  available_from date,
  hours_per_week int not null,
  hourly_usd numeric(8,2),
  monthly_usd numeric(10,2),
  status text not null default 'new' check (status in ('new', 'approved', 'hidden')),
  admin_note text not null default '',
  consent_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists talent_cvs (
  profile_id uuid primary key references talent_profiles (id) on delete cascade,
  filename text not null,
  mime text not null,
  size int not null,
  data bytea not null,
  uploaded_at timestamptz not null default now()
);

-- One row for each PDF made for a job. The engineer is emailed once per row.
create table if not exists talent_cv_uses (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references talent_profiles (id) on delete cascade,
  job_title text not null,
  company text not null default '',
  job_text text not null,
  content jsonb not null,
  created_at timestamptz not null default now(),
  notified_at timestamptz
);
create index if not exists talent_cv_uses_profile_idx on talent_cv_uses (profile_id, created_at desc);

-- Counts AI requests per person, to stay inside the free plan.
create table if not exists talent_ai_calls (
  id bigint generated always as identity primary key,
  email text not null,
  created_at timestamptz not null default now()
);
create index if not exists talent_ai_calls_idx on talent_ai_calls (email, created_at desc);

-- Set when our team added the profile from a CV sent to us. Cleared once the person saves it themselves.
alter table talent_profiles add column if not exists added_by text;
