ALTER TABLE public.bookings DROP CONSTRAINT IF EXISTS bookings_boat_number_check;
CREATE OR REPLACE FUNCTION public.assign_boat_and_validate()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
  conflict_count smallint;
  free_boat smallint;
BEGIN
  SELECT count(*) INTO conflict_count FROM public.bookings b
  WHERE b.booking_date = NEW.booking_date AND b.id <> NEW.id
    AND b.status IN ('confirmed','pending')
    AND NOT ((b.start_time + make_interval(mins => b.duration_minutes)) <= NEW.start_time
      OR b.start_time >= (NEW.start_time + make_interval(mins => NEW.duration_minutes)));
  IF conflict_count >= 3 THEN
    RAISE EXCEPTION 'All boats are already booked for this time slot. Please choose another time.';
  END IF;
  SELECT n INTO free_boat FROM generate_series(1,3) n
  WHERE NOT EXISTS (SELECT 1 FROM public.bookings b
    WHERE b.booking_date = NEW.booking_date AND b.id <> NEW.id AND b.boat_number = n
      AND b.status IN ('confirmed','pending')
      AND NOT ((b.start_time + make_interval(mins => b.duration_minutes)) <= NEW.start_time
        OR b.start_time >= (NEW.start_time + make_interval(mins => NEW.duration_minutes))))
  ORDER BY n LIMIT 1;
  NEW.boat_number := COALESCE(free_boat, 1);
  RETURN NEW;
END;
$function$;
ALTER TABLE public.bookings ADD CONSTRAINT bookings_boat_number_check CHECK (boat_number BETWEEN 1 AND 3);