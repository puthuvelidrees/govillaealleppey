ALTER VIEW public.booking_slots RENAME TO booking_slots_legacy;
REVOKE ALL ON public.booking_slots_legacy FROM PUBLIC, anon, authenticated;
CREATE VIEW public.booking_slots WITH (security_invoker = false) AS
SELECT booking_date, start_time, duration_minutes, boat_number, status, source
FROM public.bookings;
GRANT SELECT ON public.booking_slots TO anon, authenticated;