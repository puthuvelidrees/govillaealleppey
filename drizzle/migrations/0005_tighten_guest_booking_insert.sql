DROP POLICY IF EXISTS "Guests can create bookings" ON public.bookings;
CREATE POLICY "Guests can create bookings" ON public.bookings
FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'pending'
  AND source = 'online'
  AND booking_date >= current_date
  AND booking_date <= current_date + 365
  AND duration_minutes BETWEEN 60 AND 180
  AND guests_count BETWEEN 1 AND 20
  AND char_length(btrim(guest_name)) BETWEEN 1 AND 100
  AND char_length(regexp_replace(guest_phone, '\D', '', 'g')) BETWEEN 10 AND 15
  AND char_length(package_name) BETWEEN 1 AND 120
  AND notes ~ '^UTR: \d{12} \| Advance: '
);