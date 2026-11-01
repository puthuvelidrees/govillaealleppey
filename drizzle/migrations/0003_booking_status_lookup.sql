CREATE OR REPLACE FUNCTION public.check_booking_status(_phone text, _utr text)
RETURNS TABLE(status text, booking_id uuid, booking_date date, start_time time, package_name text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT b.status,
         CASE WHEN b.status = 'confirmed' THEN b.id ELSE NULL END,
         b.booking_date, b.start_time, b.package_name
  FROM public.bookings b
  WHERE regexp_replace(b.guest_phone, '\D', '', 'g') LIKE '%' || right(regexp_replace(_phone, '\D', '', 'g'), 10)
    AND length(regexp_replace(_phone, '\D', '', 'g')) >= 10
    AND _utr ~ '^\d{12}$'
    AND b.notes LIKE 'UTR: ' || _utr || '%'
  ORDER BY b.created_at DESC
  LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.check_booking_status(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_booking_status(text, text) TO anon, authenticated;