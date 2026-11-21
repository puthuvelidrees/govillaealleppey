# Re-audit and safe fixes: GoVillage Alleppey

## Audit summary

### Confirmed issues
1. **The live site is behind.** It still runs the previous version, because recent fixes (Sunset at 2 hours / ₹2,000, smaller photos, new structured data) haven't been published. Live and preview differ until you publish.
2. **Search engines see the same title on every page.** The raw HTML for `/`, `/packages`, `/blog` and the landing pages all return "Alleppey Shikara Boat Tours | GoVillage Alleppey", even to Googlebot. Page-specific titles only appear after JavaScript runs.
3. **Unknown addresses return "200 OK"** instead of a real 404 (for example `/does-not-exist`).
4. **`www.govillagealleppey.com` does not load at all** (no DNS answer). Visitors who type "www" get an error.
5. **Opening hours vs Sunset:** the site says "Daily 6:00 AM – 6:00 PM", but the 4:30 PM Sunset ride ends at 6:30 PM. You approved changing the hours to 6:00 AM – 6:30 PM.
6. **"Failed to load" text:** it appears when a photo fails to load, from the shared image components. It shows grey placeholder text to visitors instead of a quiet fallback.

### Already resolved (in preview, needs publish)
- All guest limits in the source say "up to 7". No "10 guests" text remains, including the Shikara vs Houseboat article.
- Prices across Packages, Price Guide and landing pages come from one price list (₹1,000–₹3,000 per boat). Sunset is 2 hours / ₹2,000, solo allowed.
- robots.txt is correct. The sitemap returns valid XML with `application/xml`, and `http://` redirects permanently to `https://`.
- The FAQ sections have filled headings. No empty FAQ headings were found in the source.

### Cannot be verified by me
- **Lighthouse/PageSpeed scores:** I will try running Lighthouse in the sandbox against the live site. If it can't run, the scores are reported as unmeasured. No numbers will be invented.
- **Google's own rendering:** confirming it needs Search Console "URL Inspection" on your side.

## Proposed fixes

1. **Per-page HTML for crawlers (biggest SEO win, no framework change).** After each build, a small script writes a copy of the page for every sitemap route (e.g. `/packages/index.html`). Each copy has its own title, description, canonical and social tags, taken from the existing page metadata. Search engines and WhatsApp/Facebook previews then see the right information without JavaScript. Visitors see no difference.
2. **Quiet image fallback.** Replace the "Failed to load" text with a plain soft-colour placeholder, plus a console note for debugging.
3. **Opening hours.** Change them to "Daily 6:00 AM – 6:30 PM" on the Contact page, in the business info and in the Google business listing data (`closes: 18:30`). Booking departure times are unchanged.
4. **Heading check.** Re-run the heading-order check on all 22 pages. Fix any skipped levels and empty headings.
5. **Link check.** Click-test every WhatsApp, call, email, package and menu link on desktop and mobile, and fix any broken ones.
6. **Lighthouse.** Measure mobile and desktop for the homepage and Packages, if the tool runs. Then fix the top reported bottleneck without lowering photo quality.
7. **Regression run.** Run all tests, the 22-page × 4-screen-size check and the booking form up to the payment step (not submitted).

## Owner-side items
- **www:** add a DNS record for `www` in your domain settings, or connect `www` as a second domain in Lovable so it redirects to the main address.
- **Real 404 status** needs the TanStack Start upgrade. This is not included unless you ask.
- **Publish** when you approve, then run Search Console "Validate Fix".

## Technical details
- `scripts/prerender-head.ts` runs on `postbuild`. It reads `src/lib/siteMetadata.ts`, the package data and the blog data, then writes `dist/<route>/index.html` with replaced `<title>`, description, `og:*`, `twitter:*` and `<link rel="canonical">`. `dist/index.html` stays as the fallback.
- The image fallback changes are in `image-skeleton.tsx`, `lazy-image.tsx` and `parallax.tsx`.
- A test asserts every sitemap route gets a unique title and a self-canonical.
