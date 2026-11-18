import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const schemas = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  .map((match) => JSON.parse(match[1]));

function objects(value: unknown): Record<string, unknown>[] {
  if (Array.isArray(value)) return value.flatMap(objects);
  if (value === null || typeof value !== "object") return [];
  const node = value as Record<string, unknown>;
  return [node, ...Object.values(node).flatMap(objects)];
}

const nodes = schemas.flatMap(objects);
const businesses = nodes.filter((node) => {
  const type = node["@type"];
  return type === "LocalBusiness" || (Array.isArray(type) && type.includes("LocalBusiness"));
});

describe("review snippet schema rules", () => {
  test("business has exactly the single LocalBusiness type", () => {
    expect(businesses).toHaveLength(1);
    expect(businesses[0]["@type"]).toBe("LocalBusiness");
  });

  test("business includes all required identifying fields", () => {
    for (const key of ["name", "image", "url", "telephone", "priceRange", "address"]) {
      expect(businesses[0][key]).toBeTruthy();
    }
  });

  test("business rating matches the requested values", () => {
    expect(businesses[0].aggregateRating).toEqual({
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "60",
      bestRating: "5",
      worstRating: "1",
    });
  });

  test("only single-type LocalBusiness or Product objects may hold ratings or reviews", () => {
    const rated = nodes.filter((node) => "aggregateRating" in node || "review" in node);
    expect(rated.length).toBeGreaterThan(0);
    for (const node of rated) {
      expect(["LocalBusiness", "Product"]).toContain(node["@type"]);
    }
  });

  test("tour objects have neither ratings nor reviews", () => {
    const tours = nodes.filter((node) => ["TouristTrip", "TouristAttraction", "TravelAgency"].includes(String(node["@type"])));
    expect(tours).toHaveLength(4);
    for (const tour of tours) {
      expect(tour).not.toHaveProperty("aggregateRating");
      expect(tour).not.toHaveProperty("review");
    }
  });
});