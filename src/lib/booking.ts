import { supabase } from "@/integrations/supabase/client";
import { packages } from "@/data/packages";
import { E } from "@/lib/whatsapp";

// 4 boats owned, 3 bookable online at the same time (the rest stay as buffer).
export const TOTAL_BOOKABLE_BOATS = 3;

export interface BookingReservation {
  booking_id: string;
  booking_date: string;
  start_time: string;
  duration_minutes: number;
  package_name: string;
  guest_name: string;
  guests_count: number;
  boat_number: number;
  status: string;
  source: string;
  created_at: string;
  notes?: string | null;
  guest_phone?: string | null;
}

/** WhatsApp link (to the guest) with the confirmed booking details. */
export function buildConfirmationWhatsAppUrl(r: BookingReservation, bookingId: string): string {
  const hrs = r.duration_minutes / 60;
  const [y, m, d] = r.booking_date.split("-");
  const bookedOn = r.created_at ? new Date(r.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }) : "";
  const msg = [
    `${E.boat} *Your Booking Details*`,
    "",
    `${E.id} Booking ID: ${bookingId}`,
    `${E.person} Name: ${r.guest_name}`,
    `${E.phone} Phone: ${r.guest_phone ?? ""}`,
    `${E.guests} Guests: ${r.guests_count}`,
    `${E.clock} Duration: ${hrs} ${hrs === 1 ? "Hour" : "Hours"}`,
    `${E.calendar} Travel Date & Time: ${d}/${m}/${y}, ${formatTimeLabel(r.start_time)}`,
    `${E.clock} Booked On: ${bookedOn}`,
    "",
    `${E.pin} Location & Car Parking: https://www.google.com/maps/dir/?api=1&destination=9.488477,76.3648519`,
    "",
    `*Thank you for choosing Govillage Alleppey Shikara Boat.* ${E.pray}`,
    "",
    "Your Booking is Here : https://govillagealleppey.com/booking-status",
    "",
    "*Location Address*",
    "*Chungom Pallathuruthy, Alappuzha*",
    "*ചുങ്കം പളളാത്തുരുത്തി, ആലപ്പുഴ*",
    "",
    "If you have any doubt, please contact us:",
    "I am always ready to serve you",
    "https://wa.me/919995519860",
  ].join("\n").normalize("NFC");
  let digits = (r.guest_phone ?? "").replace(/\D/g, "");
  digits = digits.replace(/^0+/, "");
  if (digits.length === 10) digits = "91" + digits;
  return `https://api.whatsapp.com/send?phone=${digits}&text=${encodeURIComponent(msg)}`;
}

/** True when the booking's travel date is tomorrow (India time). */
export function isTomorrowIST(bookingDate: string, now = new Date()): boolean {
  const ist = new Date(now.getTime() + 5.5 * 3600 * 1000 + 24 * 3600 * 1000);
  return ist.toISOString().slice(0, 10) === bookingDate;
}

/** WhatsApp link (to the guest) reminding them of tomorrow's trip. */
export function buildReminderWhatsAppUrl(r: BookingReservation, bookingId: string): string {
  const hrs = r.duration_minutes / 60;
  const [y, m, d] = r.booking_date.split("-");
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const msg = [
    `Dear ${r.guest_name},`,
    "",
    `${E.clock} This is a reminder for your upcoming cruise with *Govillage Alleppey Shikara Boat* ${E.boat}`,
    "",
    `${E.id} Booking ID: ${bookingId}`,
    `${E.calendar} Travel Date & Time: ${d} ${months[Number(m) - 1]} ${y}, ${formatTimeLabel(r.start_time)}`,
    `${E.guests} Guests: ${r.guests_count} ${r.guests_count === 1 ? "Member" : "Members"}`,
    `${E.hourglass} Duration: ${hrs} ${hrs === 1 ? "Hour" : "Hours"}`,
    `${E.canoe} Package: ${r.package_name}`,
    "",
    `${E.pin} Boarding Location & Car Parking (Google Maps): https://www.google.com/maps/dir/?api=1&destination=9.488477,76.3648519`,
    "",
    `${E.phone} Need assistance? Call: +919995519860`,
  ].join("\n").normalize("NFC");
  let digits = (r.guest_phone ?? "").replace(/\D/g, "").replace(/^0+/, "");
  if (digits.length === 10) digits = "91" + digits;
  return `https://api.whatsapp.com/send?phone=${digits}&text=${encodeURIComponent(msg)}`;
}

export const parseDurationMinutes = (duration: string): number =>
  Math.round(parseFloat(duration) * 60);

// Departure times: 6:00 AM to 6:00 PM, every 30 minutes.
// On Fridays the midday break applies: 6:00–11:00 AM and 2:00–6:00 PM.
// Sunrise and Sunset tours only depart at their fixed times.
export const fixedPackageTimes: Record<string, string[]> = {
  "Sunrise Photography Tour Alleppey": ["06:00"],
  "Sunset Boat Ride Alleppey": ["16:00", "16:30"],
};

export function departureTimeOptionsFor(date?: Date, packageName?: string): string[] {
  const fixed = packageName ? fixedPackageTimes[packageName] : undefined;
  if (fixed) {
    if (date && date.getDay() === 5) return fixed.filter((t) => t <= "11:00" || t >= "14:00");
    return fixed;
  }
  const push = (times: string[], fromMinutes: number, toMinutes: number) => {
    for (let minutes = fromMinutes; minutes <= toMinutes; minutes += 30) {
      const h = Math.floor(minutes / 60);
      const m = minutes % 60;
      times.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    }
  };

  const times: string[] = [];
  if (date && date.getDay() === 5) {
    push(times, 6 * 60, 11 * 60);
    push(times, 14 * 60, 18 * 60);
  } else {
    push(times, 6 * 60, 18 * 60);
  }
  return times;
}

export const formatTimeLabel = (value: string): string => {
  const [hStr, mStr] = value.split(":");
  const h = parseInt(hStr, 10);
  const m = mStr.slice(0, 2);
  const period = h >= 12 ? "PM" : "AM";
  const displayHour = h % 12 === 0 ? 12 : h % 12;
  return `${displayHour}:${m} ${period}`;
};

export const minutesOfDay = (time: string): number => {
  const [h, m] = time.split(":").map((part) => parseInt(part, 10));
  return h * 60 + (m || 0);
};

// Test bookings: guest name starts with "TB" (e.g. "TB Rahul") → ID starts with TB-.
export const isTestBooking = (guestName?: string | null): boolean =>
  /^tb\b/i.test((guestName ?? "").trim());

export const shortBookingId = (uuid: string, guestName?: string | null): string =>
  `${isTestBooking(guestName) ? "TB" : "GV"}-${uuid.replace(/-/g, "").slice(0, 6).toUpperCase()}`;

// Recommended departure time per package (auto-selected in the booking form).
export const packageDepartureTimes: Record<string, string> = {
  "Sunrise Photography Tour Alleppey": "06:00",
  "Sunset Boat Ride Alleppey": "16:30",
};

// How many boats are already taken for a given date + time window.
export function countConflictingBoats(
  reservations: BookingReservation[],
  date: string,
  startTime: string,
  durationMinutes: number,
): number {
  const start = minutesOfDay(startTime);
  const end = start + durationMinutes;
  return reservations.filter((r) => {
    if (r.booking_date !== date) return false;
    if (r.status === "cancelled") return false;
    const rStart = minutesOfDay(r.start_time);
    const rEnd = rStart + r.duration_minutes;
    return rStart < end && rEnd > start;
  }).length;
}

export async function fetchReservations(): Promise<BookingReservation[]> {
  // Only today onward is needed; run both queries in parallel so public
  // visitors don't wait for the private query before the slot view.
  const since = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const [{ data, error }, { data: slots, error: slotError }] = await Promise.all([
    supabase
      .from("booking_reservations")
      .select("*")
      .gte("booking_date", since)
      .order("booking_date", { ascending: true })
      .order("start_time", { ascending: true }),
    supabase.from("booking_slots").select("*").gte("booking_date", since),
  ]);

  if (!error && (data?.length ?? 0) > 0) {
    return data as BookingReservation[];
  }

  if (slotError) return (data ?? []) as BookingReservation[];

  return ((slots ?? []) as Record<string, unknown>[]).map((s) => ({
    booking_id: String(s.booking_id ?? ""),
    booking_date: String(s.booking_date ?? ""),
    start_time: String(s.start_time ?? "00:00:00").slice(0, 5),
    duration_minutes: Number(s.duration_minutes ?? 0),
    package_name: "",
    guest_name: "",
    guests_count: 0,
    boat_number: Number(s.boat_number ?? 0),
    status: String(s.status ?? ""),
    source: "online",
    created_at: "",
  }));
}

export interface CreateBookingInput {
  booking_date: string;
  start_time: string;
  duration_minutes: number;
  package_name: string;
  guest_name: string;
  guest_phone: string;
  guests_count: number;
  source?: string;
  status?: "pending" | "pending_international_or_dock";
  notes?: string;
}

// Creates a booking; the database trigger assigns the boat and enforces capacity.
export async function createBooking(input: CreateBookingInput): Promise<string> {
  const bookingId = crypto.randomUUID();
  const { error } = await supabase.from("bookings").insert({
    id: bookingId,
    booking_date: input.booking_date,
    start_time: `${input.start_time}:00`,
    duration_minutes: input.duration_minutes,
    package_name: input.package_name,
    guest_name: input.guest_name.trim(),
    guest_phone: input.guest_phone.trim(),
    guests_count: input.guests_count,
    source: input.source ?? "online",
    ...(input.status ? { status: input.status } : {}),
    notes: input.notes || null,
  });

  if (error) {
    if (error.code === "P0001") {
      throw new Error(error.message);
    }
    throw new Error("Booking could not be saved. Please try again.");
  }
  return bookingId;
}

export const durationForPackage = (packageName: string): number => {
  const pkg = packages.find((p) => p.name === packageName);
  return pkg ? parseDurationMinutes(pkg.duration) : 60;
};

// Advance payment: ₹500 per hour of cruise (balance paid at the dock).
export const ADVANCE_PER_HOUR = 500;
export const advanceForDuration = (durationMinutes: number): number =>
  Math.round((durationMinutes / 60) * ADVANCE_PER_HOUR);

export const UPI_ID = "9995519860@cnrb";
export const UPI_PAYEE = "IDREES";

export const upiPayLink = (amount: number, note: string): string =>
  `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_PAYEE)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;

// UPI transaction reference (UTR) is a 12-digit number.
export const isValidUtr = (value: string): boolean => /^\d{12}$/.test(value.trim());

export async function setBookingStatus(bookingId: string, status: "confirmed" | "cancelled") {
  const { data, error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", bookingId)
    .select("id");
  if (error || !data?.length) throw new Error("Only admins can change booking status.");
}

export interface RescheduleInput {
  booking_date: string;
  start_time: string;
  package_name: string;
}

// Moves a booking to a new date/time; the database re-checks capacity and reassigns the boat.
export async function rescheduleBooking(bookingId: string, input: RescheduleInput) {
  const { data, error } = await supabase
    .from("bookings")
    .update({
      booking_date: input.booking_date,
      start_time: `${input.start_time.slice(0, 5)}:00`,
      package_name: input.package_name,
      duration_minutes: durationForPackage(input.package_name),
    })
    .eq("id", bookingId)
    .select("id");
  if (error) throw new Error(error.code === "P0001" ? error.message : "Booking could not be rescheduled.");
  if (!data?.length) throw new Error("Only admins can reschedule bookings.");
}

export function buildRescheduleWhatsAppUrl(r: BookingReservation, bookingId: string): string {
  const phone = (r.guest_phone ?? "").replace(/\D/g, "");
  const to = phone.length === 10 ? `91${phone}` : phone;
  const text = `Hello ${r.guest_name}, your Go Village Alleppey booking (${bookingId}) has been rescheduled.\nPackage: ${r.package_name}\nNew date: ${r.booking_date}\nNew time: ${formatTimeLabel(r.start_time)}\nThank you!`;
  return `https://wa.me/${to}?text=${encodeURIComponent(text)}`;
}
