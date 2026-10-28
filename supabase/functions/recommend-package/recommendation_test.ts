import { assertEquals, assert } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { recommendationPackages } from "../_shared/package-catalog.ts";

Deno.test("the five package durations keep the exact requested prices", () => {
  assertEquals(
    recommendationPackages.map(({ durationMinutes, price }) => [durationMinutes, price]),
    [
      [60, "₹1,000"],
      [90, "₹1,500"],
      [120, "₹2,000"],
      [150, "₹2,500"],
      [180, "₹3,000"],
    ],
  );
});

Deno.test("no recommended package exceeds three hours", () => {
  assert(recommendationPackages.every((pkg) => pkg.durationMinutes <= 180));
});