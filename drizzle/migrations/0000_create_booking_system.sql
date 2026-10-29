-- Booking system (phase 1): reservations with automatic boat assignment.
-- 4 boats owned, 2 bookable online; max 2 non-overlapping bookings per slot.
CREATE TABLE public.bookings (
  id uuid PRIMARY KEY,
  booking_date date NOT NULL,
  start_time time NOT NULL,
  duration_minutes smallint NOT NULL CHECK (duration_minutes BETWEEN 60 AND 180),
  package_name text NOT NULL,
  guest_name text NOT NULL,
  guest_phone text NOT NULL,
  guests_count smallint NOT NULL CHECK (guests_count BETWEEN 1 AND 20),
  boat_number smallint NOT NULL DEFAULT 1 CHECK (boat_number IN (1, 2)),
  status text NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'pending', 'cancelled')),
  source text NOT NULL DEFAULT 'online' CHECK (source IN ('online', 'walk-in', 'phone', 'google-form')),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Validates capacity (max 2 boats in the water at once) and assigns a free boat number.
CREATE OR REPLACE FUNCTION public.assign_boat_and_validate()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  conflict_count smallint;
BEGIN
  SELECT count(*) INTO conflict_count
  FROM public.bookings b
  WHERE b.booking_date = NEW.booking_date
    AND b.status IN ('confirmed', 'pending')
    AND NOT (
      (b.start_time + make_interval(mins => b.duration_minutes)) <= NEW.start_time
      OR b.start_time >= (NEW.start_time + make_interval(mins => NEW.duration_minutes))
    );

  IF conflict_count >= 2 THEN
    RAISE EXCEPTION 'Both boats are already booked for this time slot. Please choose another time.';
  END IF;

  NEW.boat_number := CASE WHEN EXISTS (
    SELECT 1 FROM public.bookings b
    WHERE b.booking_date = NEW.booking_date
      AND b.boat_number = 1
      AND b.status IN ('confirmed', 'pending')
      AND NOT (
        (b.start_time + make_interval(mins => b.duration_minutes)) <= NEW.start_time
        OR b.start_time >= (NEW.start_time + make_interval(mins => NEW.duration_minutes))
      )
  ) THEN 2 ELSE 1 END;

  RETURN NEW;
END;
$$;

CREATE TRIGGER bookings_assign_boat
BEFORE INSERT ON public.bookings
FOR EACH ROW EXECUTE FUNCTION public.assign_boat_and_validate();

GRANT INSERT ON public.bookings TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.bookings TO authenticated;
GRANT ALL ON public.bookings TO service_role;

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Guests can create bookings"
ON public.bookings FOR INSERT TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users manage bookings"
ON public.bookings FOR ALL TO authenticated
USING (true) WITH CHECK (true);

-- Public reservations list (no phone numbers exposed) for the /reserved page.
CREATE OR REPLACE VIEW public.booking_reservations AS
SELECT
  id AS booking_id,
  booking_date,
  start_time,
  duration_minutes,
  package_name,
  guest_name,
  guests_count,
  boat_number,
  status,
  source,
  created_at
FROM public.bookings;

GRANT SELECT ON public.booking_reservations TO anon, authenticated, service_role;