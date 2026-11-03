// Emojis for WhatsApp messages, written as Unicode escapes so no editor or
// bundler can corrupt them into "�" characters.
export const E = {
  globe: "\u{1F30D}",
  canoe: "\u{1F6F6}",
  boat: "\u{1F6A4}",
  person: "\u{1F464}",
  phone: "\u{1F4F1}",
  palm: "\u{1F334}",
  calendar: "\u{1F4C5}",
  clock: "\u{23F0}",
  guests: "\u{1F465}",
  money: "\u{1F4B0}",
  card: "\u{1F4B3}",
  food: "\u{1F37D}\u{FE0F}",
  pin: "\u{1F4CD}",
  check: "\u{2705}",
  pray: "\u{1F64F}",
  id: "\u{1F194}",
  camera: "\u{1F4F8}",
  hourglass: "\u{23F3}",
  wave: "\u{1F44B}",
} as const;

export const WHATSAPP_NUMBER = "919995519860";
export const BOARDING_POINT = "Near Raja Tea Shop, Pallathuruthy";

/** Joins clean lines with "\n" and URL-encodes the whole message. */
export function waUrl(lines: string[] | string, number = WHATSAPP_NUMBER): string {
  const message = (Array.isArray(lines) ? lines.join("\n") : lines).normalize("NFC");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
