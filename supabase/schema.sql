-- ── Guests ──────────────────────────────────────────────────────────────────
create table if not exists guests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  token text not null unique,
  max_guests integer not null default 1,
  custom_message text,
  phone text,
  is_active boolean not null default true,
  invitation_sent boolean not null default false,
  invitation_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── RSVP Responses ───────────────────────────────────────────────────────────
create table if not exists rsvp_responses (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid not null references guests(id) on delete cascade,
  status text not null check (status in ('accepted', 'declined', 'pending')) default 'pending',
  confirmed_count integer not null default 0,
  attendee_names text[] default '{}',
  contact_number text,
  dietary_requirements text,
  message_to_couple text,
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Indexes ──────────────────────────────────────────────────────────────────
create index if not exists guests_token_idx on guests(token);
create index if not exists rsvp_guest_id_idx on rsvp_responses(guest_id);

-- ── Updated_at trigger ───────────────────────────────────────────────────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace trigger guests_updated_at
  before update on guests
  for each row execute function update_updated_at();

create or replace trigger rsvp_updated_at
  before update on rsvp_responses
  for each row execute function update_updated_at();

-- ── Row Level Security ───────────────────────────────────────────────────────
alter table guests enable row level security;
alter table rsvp_responses enable row level security;

-- Service role has full access (used by API routes)
create policy "service role full access guests"
  on guests for all
  using (true)
  with check (true);

create policy "service role full access rsvp"
  on rsvp_responses for all
  using (true)
  with check (true);
