-- Admin access for the booking dashboard (Sign in with Lovable + admin email allowlist).
create type public.app_role as enum ('admin');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

alter table public.user_roles enable row level security;

create table public.admin_emails (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.admin_emails enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = 'admin'
  )
  or exists (
    select 1 from public.admin_emails
    where lower(email) = lower(coalesce(auth.email(), ''))
  );
$$;

grant execute on function public.is_admin() to anon, authenticated;

-- bookings: management restricted to admins (guest insert policy stays)
drop policy "Authenticated users manage bookings" on public.bookings;
create policy "Admins manage bookings"
on public.bookings for all to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Detailed reservations are now admin-only: RLS applies through the view.
drop view public.booking_reservations;
create view public.booking_reservations
with (security_invoker = true) as
select
  id as booking_id,
  booking_date,
  start_time,
  duration_minutes,
  package_name,
  guest_name,
  guest_phone,
  guests_count,
  boat_number,
  status,
  source,
  created_at
from public.bookings;

grant select on public.booking_reservations to authenticated, service_role;

-- Public slot availability: no guest details.
create view public.booking_slots as
select
  id as booking_id,
  booking_date,
  start_time,
  duration_minutes,
  boat_number,
  status
from public.bookings;

grant select on public.booking_slots to anon, authenticated, service_role;