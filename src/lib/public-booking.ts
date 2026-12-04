export interface PublicBookingSlot {
  booking_date: string | null;
  start_time: string | null;
  duration_minutes: number | null;
  boat_number: number | null;
  status: string | null;
  source: string | null;
}

export function mapPublicBookingSlot(slot: PublicBookingSlot) {
  const bookingDate = slot.booking_date ?? "";
  const startTime = (slot.start_time ?? "00:00:00").slice(0, 5);
  const boatNumber = Number(slot.boat_number ?? 0);

  return {
    booking_id: `public-slot-${bookingDate}-${startTime}-${boatNumber}`,
    booking_date: bookingDate,
    start_time: startTime,
    duration_minutes: Number(slot.duration_minutes ?? 0),
    package_name: "",
    guest_name: "",
    guests_count: 0,
    boat_number: boatNumber,
    status: slot.status ?? "",
    source: slot.source ?? "",
    created_at: "",
  };
}