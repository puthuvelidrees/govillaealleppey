// Build step: writes dist/<route>/index.html for every public route with its own
// <title>, description, canonical and social tags, so crawlers that don't run
// JavaScript (and link-preview bots) see page-specific metadata.
import fs from "fs";
import path from "path";
import { routeMetadata } from "../src/lib/siteMetadata";
import { packages } from "../src/data/packages";
import { blogPosts } from "../src/data/blogPosts";

export const SITE = "https://govillagealleppey.com";
export type Head = { title: string; description: string };

const LANDING_FILES: Record<string, string> = {
  "/alleppey-sunrise-shikara-ride": "SunriseLandingPage.tsx",
  "/alleppey-sunset-boat-cruise": "SunsetLandingPage.tsx",
  "/kuttanadu-narrow-canal-village-tour": "CanalVillageLandingPage.tsx",
  "/shikara-vs-houseboat-alleppey-price-guide": "ShikaraVsHouseboatPage.tsx",
};

export function collectRouteHeads(root = process.cwd()): Record<string, Head> {
  const heads: Record<string, Head> = {};
  for (const [route, m] of Object.entries(routeMetadata)) {
    if (route === "/reserved" || route === "/booking-status") continue;
    heads[route] = m;
  }
  heads["/blog"] = {
    title: "Blog — Alleppey Backwater Travel Guide | GoVillage Alleppey",
    description: "Travel tips, guides & stories about Alleppey backwaters, shikara rides, Kuttanadu canals, and Kerala tourism. Plan your perfect backwater trip.",
  };
  for (const p of packages) heads[`/packages/${p.slug}`] = { title: p.metaTitle, description: p.metaDescription };
  for (const b of blogPosts) heads[`/blog/${b.slug}`] = { title: b.metaTitle, description: b.metaDescription };
  for (const [route, file] of Object.entries(LANDING_FILES)) {
    const src = fs.readFileSync(path.join(root, "src/pages/landing", file), "utf8");
    const title = src.match(/metaTitle="([^"]+)"/)?.[1];
    const description = src.match(/metaDescription="([^"]+)"/)?.[1];
    if (title && description) heads[route] = { title, description };
  }
  return heads;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function applyHead(html: string, route: string, h: Head): string {
  const url = `${SITE}${route === "/" ? "/" : route}`;
  const t = esc(h.title), d = esc(h.description);
  let out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta name="twitter:url" content=")[^"]*/, `$1${url}`);
  // The root file is also the fallback for unknown routes, so it gets no fixed canonical.
  if (route !== "/") out = out.replace("</head>", `    <link rel="canonical" href="${url}" data-prerendered="true" />\n  </head>`);
  return out;
}

export function prerenderHeads(distDir: string) {
  const base = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const heads = collectRouteHeads();
  for (const [route, h] of Object.entries(heads)) {
    const html = applyHead(base, route, h);
    const file = route === "/" ? path.join(distDir, "index.html") : path.join(distDir, route, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  }
  console.log(`prerender-head: wrote ${Object.keys(heads).length} route heads`);
}
