import { describe, it, expect } from "bun:test";
import { PRICE_LADDER, PRICE_BASIS, MAX_PASSENGERS, packages, priceForHours } from "../src/data/packages";

describe("approved package prices", () => {
  it("uses the owner-approved per-boat ladder", () => {
    expect(PRICE_LADDER.map((t) => [t.hours, t.amount])).toEqual([[1, 1000], [1.5, 1500], [2, 2000], [2.5, 2500], [3, 3000]]);
    expect(PRICE_BASIS).toBe("per boat");
    expect(MAX_PASSENGERS).toBe(7);
  });
  it("offers nothing longer than 3 hours", () => {
    expect(() => priceForHours(4)).toThrow();
    for (const p of packages) expect(parseFloat(p.duration)).toBeLessThanOrEqual(3);
  });
  it("every package price matches the ladder for its duration", () => {
    for (const p of packages) expect(p.price).toBe(priceForHours(parseFloat(p.duration)));
  });
});
