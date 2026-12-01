import { expect, test } from "bun:test";
import { perPersonComparisonTotal } from "../src/data/blogPosts";

test("five guests at 500 rupees per person total 2500 rupees", () => {
  expect(perPersonComparisonTotal(5, 500)).toBe(2500);
});