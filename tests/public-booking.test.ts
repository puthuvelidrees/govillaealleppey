import { expect, test } from "bun:test";
import { mapPublicBookingSlot } from "../src/lib/public-booking";

test("public reservation projection includes useful fields but omits guest identity", () => {
  const slot = {
    booking_date: "2026-12-05",
    start_time: "07:30:00",
    duration_minutes: 90,
    boat_number: 2,
    status: "confirmed",
    source: "phone",
    booking_id: "GV-SECRET12",
    guest_name: "Private Guest",
    guest_phone: "+919999999999",
  };

  const publicRow = mapPublicBookingSlot(slot);

  expect(publicRow).toMatchObject({
    booking_date: "2026-12-05",
    start_time: "07:30",
    duration_minutes: 90,
    boat_number: 2,
    status: "confirmed",
    source: "phone",
  });
  expect(publicRow.guest_name).toBe("");
  expect(publicRow.booking_id).not.toBe(slot.booking_id);
  expect(Object.values(publicRow)).not.toContain(slot.guest_phone);
});