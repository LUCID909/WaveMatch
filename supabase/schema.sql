-- supabase/schema.sql
-- Run this in the Supabase SQL editor when you're ready to move off the
-- JSON file storage in /data. Table shapes mirror lib/types.ts exactly.

create extension if not exists "pgcrypto";

create table locations (
  id text primary key,
  name text not null,
  tagline text,
  description text,
  hero_image text,
  seo_title text,
  seo_description text,
  best_for text[] default '{}',
  wave_type text,
  best_season text
);

create table coaches (
  id text primary key,
  name text not null,
  age int,
  nationality text,
  location text references locations(id),
  languages text[] default '{}',
  years int,
  rating numeric default 5,
  review_count int default 0,
  price numeric not null,
  response_time text,
  verified boolean default false,
  tags text[] default '{}',
  style text,
  favorite_wave text,
  fun_fact text,
  bio text,
  philosophy text,
  photo text,
  gallery text[] default '{}',
  intro_video_url text,
  certifications text[] default '{}',
  boards text[] default '{}',
  extras text[] default '{}',
  level text[] default '{}',
  booking_types text[] default '{}',
  whatsapp text,
  published boolean default false,
  updated_at timestamptz default now(),
  owner_user_id uuid references auth.users(id)
);

create table availability_slots (
  id uuid primary key default gen_random_uuid(),
  coach_id text references coaches(id) on delete cascade,
  label text not null,
  iso_date timestamptz not null,
  booked boolean default false
);

create table reviews (
  id uuid primary key default gen_random_uuid(),
  coach_id text references coaches(id) on delete cascade,
  author text not null,
  rating numeric not null,
  text text,
  created_at timestamptz default now()
);

create table bookings (
  id uuid primary key default gen_random_uuid(),
  coach_id text references coaches(id),
  type text not null,
  slot_label text,
  customer_name text,
  customer_contact text,
  price numeric,
  status text default 'pending' check (status in ('pending','accepted','rejected','completed')),
  created_at timestamptz default now()
);

-- Row Level Security: coaches can only edit their own profile/bookings.
alter table coaches enable row level security;
alter table bookings enable row level security;
alter table availability_slots enable row level security;

create policy "Coaches readable by everyone" on coaches
  for select using (published = true or auth.uid() = owner_user_id);

create policy "Coaches editable by owner" on coaches
  for update using (auth.uid() = owner_user_id);

create policy "Coach can view own bookings" on bookings
  for select using (
    coach_id in (select id from coaches where owner_user_id = auth.uid())
  );

create policy "Coach can update own bookings" on bookings
  for update using (
    coach_id in (select id from coaches where owner_user_id = auth.uid())
  );
