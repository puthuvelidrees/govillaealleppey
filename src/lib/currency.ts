// Approximate foreign-currency hints for international guests (display only; bookings are in INR).
const FOREIGN_EQUIVALENTS: Record<number, string> = {
  1000: "~$12 USD / €11",
  1500: "~$18 USD / €17",
  2000: "~$24 USD / €22",
  2500: "~$30 USD / €28",
  3000: "~$36 USD / €33",
};

export function foreignEquivalent(price: string | number): string | null {
  const amount = typeof price === "number" ? price : parseInt(String(price).replace(/[^\d]/g, ""), 10);
  return FOREIGN_EQUIVALENTS[amount] ?? null;
}
