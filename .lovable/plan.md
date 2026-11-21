# Live site re-audit: results and next fixes

## Already verified on the live site (no change needed)
- Price Guide, Sunset Tour and every blog/landing page return their own title, description and canonical in the first HTML Google receives.
- No "10 guests" mention remains anywhere; all pages say up to 7 guests per boat.
- Package prices follow the approved ladder (1h 1,000 / 1.5h 1,500 / 2h 2,000 / 2.5h 2,500 / 3h 3,000 per boat).
- robots.txt and sitemap.xml load correctly (25 pages).
- Book Now, WhatsApp, call and menu links work; payload dropped from about 50 MB to about 1.5 MB on phone; desktop layout shift is 0.
- Last measured Lighthouse: Desktop 90 (baseline 88), Mobile 53 (baseline 54, within test variance).

## Remaining issue to fix: slow phone loading
Phones spend about 1 second running page code before the site becomes responsive, and the main picture appears at about 5.4 s.

Safe fixes (no design, price or policy changes):
1. Load Google Analytics after the page has shown, not during the first load.
2. Split the site's code so the homepage loads only what it needs; other pages and the reviews widget load when visited.
3. Preload the hero sunset picture so it appears sooner on phones.
4. Re-check booking modal, WhatsApp links and page titles after changes.
5. Run fresh mobile and desktop Lighthouse on the preview and report only measured numbers.

No publishing until you approve.

## Technical details
- Defer gtag via requestIdleCallback after load event; keep consent/ID G-RK53G16MS2.
- Vite manualChunks for react/router/supabase/framer-motion; keep lazy routes, ensure homepage does not import booking/supabase eagerly.
- `<link rel="preload" as="image" fetchpriority="high">` for the mobile hero poster WebP.
- Run existing tests (route-head, package-prices, review-schema, escape).
