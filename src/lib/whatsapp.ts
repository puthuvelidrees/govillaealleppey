// Emojis for WhatsApp messages, written as Unicode escapes so no editor or
// bundler can corrupt them (source stays pure ASCII).
export const E = {
  globe: String.fromCodePoint(0x1F30D),
  canoe: String.fromCodePoint(0x1F6F6),
  boat: String.fromCodePoint(0x1F6A4),
  person: String.fromCodePoint(0x1F464),
  phone: String.fromCodePoint(0x1F4F1),
  palm: String.fromCodePoint(0x1F334),
  calendar: String.fromCodePoint(0x1F4C5),
  clock: String.fromCodePoint(0x23F0),
  guests: String.fromCodePoint(0x1F465),
  money: String.fromCodePoint(0x1F4B0),
  card: String.fromCodePoint(0x1F4B3),
  food: String.fromCodePoint(0x1F37D, 0xFE0F),
  pin: String.fromCodePoint(0x1F4CD),
  check: String.fromCodePoint(0x2705),
  pray: String.fromCodePoint(0x1F64F),
  id: String.fromCodePoint(0x1F194),
  camera: String.fromCodePoint(0x1F4F8),
  hourglass: String.fromCodePoint(0x23F3),
  wave: String.fromCodePoint(0x1F44B),
} as const;

export const WHATSAPP_NUMBER = "919995519860";
export const BOARDING_POINT = "Near Raja Tea Shop, Pallathuruthy";

/** Joins clean lines with "\n" and URL-encodes the whole message. */
export function waUrl(lines: string[] | string, number = WHATSAPP_NUMBER): string {
  const message = (Array.isArray(lines) ? lines.join("\n") : lines).normalize("NFC");
  return `https://api.whatsapp.com/send?phone=${number}&text=${encodeURIComponent(message)}`;
}

/** Prefilled enquiry for a specific package; date and guests are optional. */
export function packageEnquiryUrl(packageName?: string, date?: string, guests?: number | string): string {
  const lines = [
    packageName
      ? `Hello GoVillage Alleppey, I am interested in the ${packageName} Shikara ride.`
      : "Hello GoVillage Alleppey, I am interested in a private Shikara ride.",
  ];
  if (date) lines.push(`Preferred date: ${date}`);
  if (guests) lines.push(`Number of guests: ${guests}`);
  lines.push("Please share availability and booking details.");
  return waUrl(lines);
}
