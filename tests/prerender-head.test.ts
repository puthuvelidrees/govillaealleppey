import { describe, it, expect } from "bun:test";
import fs from "fs";
import os from "os";
import path from "path";
import { collectRouteHeads, applyHead, prerenderHeads } from "../scripts/prerender-head";

const sitemap = [...fs.readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/govillagealleppey\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const heads = collectRouteHeads();

describe("crawler HTML heads", () => {
  it("covers every sitemap route", () => {
    for (const r of sitemap) expect(heads[r]).toBeDefined();
  });
  it("gives every route a unique title", () => {
    const titles = sitemap.map((r) => heads[r].title);
    expect(new Set(titles).size).toBe(titles.length);
  });
  it("self-canonicalises every registered route, including the homepage", () => {
    const html = fs.readFileSync("index.html", "utf8");
    expect(applyHead(html, "/packages", heads["/packages"])).toContain('<link rel="canonical" href="https://govillagealleppey.com/packages"');
    expect(applyHead(html, "/", heads["/"])).toContain('<link rel="canonical" href="https://govillagealleppey.com/" data-prerendered="true"');
  });
  it("pre-renders a noindex 404 head without a canonical or structured data", () => {
    const html = applyHead(fs.readFileSync("index.html", "utf8"), "/404", heads["/404"]);
    expect(html).toContain(`<title>${heads["/404"].title}</title>`);
    expect(html).toContain('name="robots" content="noindex, follow"');
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain("application/ld+json");
    expect(sitemap).not.toContain("/404");
  });
  it("writes the pre-rendered 404 document head to its own output path", () => {
    const output = fs.mkdtempSync(path.join(os.tmpdir(), "govillage-404-head-"));
    try {
      fs.copyFileSync("index.html", path.join(output, "index.html"));
      prerenderHeads(output);
      const html = fs.readFileSync(path.join(output, "404", "index.html"), "utf8");
      expect(html).toContain(`<title>${heads["/404"].title}</title>`);
      expect(html).toContain('name="robots" content="noindex, follow"');
      expect(html).not.toContain('rel="canonical"');
      expect(html).not.toContain("application/ld+json");
    } finally {
      fs.rmSync(output, { recursive: true, force: true });
    }
  });
  it("prerenders the homepage metadata and existing LocalBusiness/tour schema", () => {
    const html = applyHead(fs.readFileSync("index.html", "utf8"), "/", heads["/"]);
    expect(html).toContain(`<title>${heads["/"].title}</title>`);
    expect(html).toContain(`name="description" content="${heads["/"].description}"`);
    expect(html).toContain('"@type": "LocalBusiness"');
    expect(html).toContain('"ratingValue": "5.0"');
    expect(html).toContain('"reviewCount": "60"');
    expect([...html.matchAll(/"@type": "TouristTrip"/g)]).toHaveLength(4);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
    const tripPrices = schema["@graph"]
      .filter((node: { "@type"?: string }) => node["@type"] === "TouristTrip")
      .map((node: { offers: { price: string } }) => node.offers.price)
      .sort();
    expect(tripPrices).toEqual(["1000", "2000", "2500", "3000"]);
  });
  it("leaves non-homepage offer schema untouched", () => {
    const html = applyHead(fs.readFileSync("index.html", "utf8"), "/packages", heads["/packages"]);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}");
    const tripPrices = schema["@graph"]
      .filter((node: { "@type"?: string }) => node["@type"] === "TouristTrip")
      .map((node: { offers: { price: string } }) => node.offers.price)
      .sort();
    expect(tripPrices).toEqual(["2000", "2000", "2500", "3000"]);
  });
});
