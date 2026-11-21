import { describe, it, expect } from "bun:test";
import fs from "fs";
import { collectRouteHeads, applyHead } from "../scripts/prerender-head";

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
  it("self-canonicalises subpages and leaves the fallback root without one", () => {
    const html = fs.readFileSync("index.html", "utf8");
    expect(applyHead(html, "/packages", heads["/packages"])).toContain('<link rel="canonical" href="https://govillagealleppey.com/packages"');
    expect(applyHead(html, "/", heads["/"])).not.toContain('rel="canonical"');
  });
});
