DROP POLICY IF EXISTS "Guests can create bookings" ON public.bookings;
CREATE POLICY "Guests can create bookings" ON public.bookings FOR INSERT TO anon, authenticated
WITH CHECK (
  source = 'online'
  AND booking_date >= CURRENT_DATE AND booking_date <= CURRENT_DATE + 365
  AND duration_minutes BETWEEN 60 AND 180
  AND guests_count BETWEEN 1 AND 20
  AND char_length(btrim(guest_name)) BETWEEN 1 AND 100
  AND char_length(regexp_replace(guest_phone, '\D', '', 'g')) BETWEEN 7 AND 15
  AND char_length(package_name) BETWEEN 1 AND 120
  AND (
    (status = 'pending' AND notes ~ '^UTR: \d{12} \| Advance: ')
    OR (status = 'pending_international_or_dock' AND notes ~ '^Pay at dock')
  )
);

CREATE OR REPLACE FUNCTION public.force_pending_for_guests()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.is_admin() THEN
    IF NEW.status IS DISTINCT FROM 'pending_international_or_dock' THEN
      NEW.status := 'pending';
    END IF;
    NEW.source := 'online';
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.assign_boat_and_validate()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  conflict_count smallint;
  free_boat smallint;
BEGIN
  SELECT count(*) INTO conflict_count FROM public.bookings b
  WHERE b.booking_date = NEW.booking_date AND b.id <> NEW.id
    AND b.status IN ('confirmed','pending','pending_international_or_dock')
    AND NOT ((b.start_time + make_interval(mins => b.duration_minutes)) <= NEW.start_time
      OR b.start_time >= (NEW.start_time + make_interval(mins => NEW.duration_minutes)));
  IF conflict_count >= 3 THEN
    RAISE EXCEPTION 'All boats are already booked for this time slot. Please choose another time.';
  END IF;
  SELECT n INTO free_boat FROM generate_series(1,3) n
  WHERE NOT EXISTS (SELECT 1 FROM public.bookings b
    WHERE b.booking_date = NEW.booking_date AND b.id <> NEW.id AND b.boat_number = n
      AND b.status IN ('confirmed','pending','pending_international_or_dock')
      AND NOT ((b.start_time + make_interval(mins => b.duration_minutes)) <= NEW.start_time
        OR b.start_time >= (NEW.start_time + make_interval(mins => NEW.duration_minutes))))
  ORDER BY n LIMIT 1;
  NEW.boat_number := COALESCE(free_boat, 1);
  RETURN NEW;
END;
$$;