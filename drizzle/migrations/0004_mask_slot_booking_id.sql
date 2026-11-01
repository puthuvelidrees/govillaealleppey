CREATE OR REPLACE VIEW public.booking_slots AS
SELECT md5(id::text || 'gv-slot')::uuid AS booking_id,
       booking_date, start_time, duration_minutes, boat_number, status
FROM public.bookings;