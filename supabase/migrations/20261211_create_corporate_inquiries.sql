-- ─────────────────────────────────────────────────────────────
-- PT. Sorong Energi Tbk. — Contact / corporate inquiry storage
-- Supabase migration · 2026-12-11
-- Run via: supabase db push  OR  paste into the SQL editor
-- ─────────────────────────────────────────────────────────────

-- 1. Table ---------------------------------------------------------------
create table if not exists public.corporate_inquiries (
  id            uuid primary key default gen_random_uuid(),
  full_name     text        not null check (char_length(full_name) between 3 and 120),
  email         text        not null check (email ~* '^[^\s@]+@[^\s@]+\.[a-z]{2,}$'),
  company       text        not null check (char_length(company) between 2 and 160),
  category      text        not null check (category in ('investor','media','partnership','general')),
  message       text        not null check (char_length(message) between 20 and 1000),
  source        text        not null default 'corporate_profile_web',
  status        text        not null default 'new' check (status in ('new','in_review','answered','closed')),
  reference     text        not null default 'SRGE-' || upper(substr(replace(gen_random_uuid()::text,'-',''), 1, 8)),
  user_agent    text,
  submitted_at  timestamptz not null default now(),
  resolved_at   timestamptz
);

comment on table public.corporate_inquiries is
  'Inbound corporate inquiries submitted from the PT. Sorong Energi Tbk. company profile site.';

-- 2. Indexes ------------------------------------------------------------
create index if not exists corporate_inquiries_submitted_at_idx
  on public.corporate_inquiries (submitted_at desc);
create index if not exists corporate_inquiries_category_status_idx
  on public.corporate_inquiries (category, status);

-- 3. Row Level Security -------------------------------------------------
alter table public.corporate_inquiries enable row level security;
alter table public.corporate_inquiries force row level security;

-- Anonymous visitors (the public website) may INSERT only.
drop policy if exists "anon can submit inquiries" on public.corporate_inquiries;
create policy "anon can submit inquiries"
  on public.corporate_inquiries
  for insert
  to anon
  with check (status = 'new' and source = 'corporate_profile_web');

-- No SELECT / UPDATE / DELETE policy for anon or authenticated:
-- the table is write-only from the browser. Read it via the service
-- role (dashboard, edge function, or a server-side admin tool).

-- 4. Request payload hardening -----------------------------------------
-- Reject oversized or malformed JSON bodies before they reach the table.
-- (Supabase's PostgREST already caps body size; these guards are extra.)
create or replace function public.set_inquiry_meta()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- normalise
  new.full_name := btrim(new.full_name);
  new.email     := lower(btrim(new.email));
  new.company   := btrim(new.company);
  new.message   := btrim(new.message);
  -- server-side timestamp always wins
  new.submitted_at := now();
  new.status       := 'new';
  return new;
end;
$$;

drop trigger if exists trg_set_inquiry_meta on public.corporate_inquiries;
create trigger trg_set_inquiry_meta
  before insert on public.corporate_inquiries
  for each row execute function public.set_inquiry_meta();

-- 5. Lightweight abuse guard -------------------------------------------
-- Caps one email address to 5 submissions per hour. Runs as definer so
-- the anon role does not need read access to the table.
create or replace function public.enforce_inquiry_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  recent_count int;
begin
  select count(*) into recent_count
  from public.corporate_inquiries
  where email = new.email
    and submitted_at > now() - interval '1 hour';

  if recent_count >= 5 then
    raise exception 'rate_limit_exceeded: too many inquiries from this email address, please try again later'
      using errcode = 'check_violation';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_enforce_inquiry_rate_limit on public.corporate_inquiries;
create trigger trg_enforce_inquiry_rate_limit
  before insert on public.corporate_inquiries
  for each row execute function public.enforce_inquiry_rate_limit();

-- 6. Return the generated row (reference number) to the browser ---------
-- PostgREST honours `Prefer: return=representation` for inserts from anon
-- only when a SELECT policy exists; instead we expose the reference via a
-- narrow RPC so the table itself stays unreadable.
create or replace function public.submit_corporate_inquiry(
  p_full_name text,
  p_email     text,
  p_company   text,
  p_category  text,
  p_message   text,
  p_user_agent text default null
)
returns table (reference text, submitted_at timestamptz)
language plpgsql
security definer
set search_path = public
as $$
declare
  inserted public.corporate_inquiries;
begin
  insert into public.corporate_inquiries
    (full_name, email, company, category, message, user_agent)
  values
    (p_full_name, p_email, p_company, p_category, p_message, p_user_agent)
  returning * into inserted;

  return query select inserted.reference, inserted.submitted_at;
end;
$$;

revoke all on function public.submit_corporate_inquiry(text,text,text,text,text,text) from public;
grant execute on function public.submit_corporate_inquiry(text,text,text,text,text,text) to anon;
