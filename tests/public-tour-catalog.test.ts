import { expect, test } from "bun:test";
import { publicTourCatalog } from "../src/lib/public-tour-catalog";

test("public tour tools preserve approved per-boat prices and capacity", () => {
  const tours = publicTourCatalog();
  expect(tours.find((tour) => tour.slug === "sunset-boat-ride")).toMatchObject({ price: "₹2,000", duration: "2 Hours", priceBasis: "per boat", minGuests: 1, maxGuests: 7 });
  expect(tours.find((tour) => tour.slug === "1-hour-shikara-ride")?.price).toBe("₹1,000");
  expect(tours.every((tour) => tour.maxGuests === 7)).toBe(true);
});

test("public catalog returns only allow-listed public fields", () => {
  for (const tour of publicTourCatalog()) {
    expect(Object.keys(tour).sort()).toEqual(["slug", "name", "duration", "price", "priceBasis", "minGuests", "maxGuests", "description", "inclusions", "url"].sort());
  }
});