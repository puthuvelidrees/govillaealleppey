CREATE OR REPLACE FUNCTION public.check_booking_status_by_phone(_phone text)
 RETURNS TABLE(status text, booking_id uuid, booking_date date, start_time time without time zone, package_name text)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT b.status,
         CASE WHEN b.status = 'confirmed' THEN b.id ELSE NULL END,
         b.booking_date, b.start_time, b.package_name
  FROM public.bookings b
  WHERE length(regexp_replace(_phone, '\D', '', 'g')) >= 10
    AND regexp_replace(b.guest_phone, '\D', '', 'g') LIKE '%' || right(regexp_replace(_phone, '\D', '', 'g'), 10)
    AND b.booking_date >= (now() AT TIME ZONE 'Asia/Kolkata')::date
  ORDER BY b.booking_date, b.start_time
  LIMIT 5;
$$;
GRANT EXECUTE ON FUNCTION public.check_booking_status_by_phone(text) TO anon, authenticated;