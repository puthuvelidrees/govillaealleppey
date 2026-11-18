import { expect, test } from "bun:test";
import { BUSINESS_INFO } from "../src/lib/businessInfo";

test("visible review total is 126", () => {
  expect(BUSINESS_INFO.stats.googleReviewCount).toBe(126);
});