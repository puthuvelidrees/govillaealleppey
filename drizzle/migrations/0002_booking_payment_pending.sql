CREATE OR REPLACE VIEW public.booking_reservations WITH (security_invoker = true) AS
SELECT id AS booking_id, booking_date, start_time, duration_minutes, package_name,
  guest_name, guest_phone, guests_count, boat_number, status, source, created_at, notes
FROM public.bookings;

CREATE OR REPLACE FUNCTION public.force_pending_for_guests()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF NOT public.is_admin() THEN
    NEW.status := 'pending';
    NEW.source := 'online';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS a_force_pending_for_guests ON public.bookings;
CREATE TRIGGER a_force_pending_for_guests BEFORE INSERT ON public.bookings
FOR EACH ROW EXECUTE FUNCTION public.force_pending_for_guests();