# Roadmap

- [x] Add a branded client-side 404 page with Home/Packages links, title/noindex behavior, and a pre-rendered `/404` head.
- [ ] Return a true HTTP 404 for arbitrary unknown paths (blocked by Lovable hosting’s SPA fallback; no supported project-level setting).

- [x] Optimize JPEG imagery and image loading/size hints across the site without changing page layouts; verify image sizes and desktop/mobile rendering.

- [x] Optimize first-load JavaScript and simplify animation dependencies without changing route metadata or page structure.

- [x] Add public read-only MCP tour/contact tools and browser package tools; catalog extraction and booking regression passed. Activation requires republishing; native browser tool registration unavailable in test browser.

- [x] Verify opaque booking menus, one-key Escape dismissal, visible branding, loop labels, photo headers, and booking confidence badges on desktop and phone; details-to-payment flow checked without submitting a booking.

- [x] Correct the reported Safety First heading level and remove the homepage-only static canonical; verify route-owned canonicals.

- [x] Tighten homepage first screen, enlarge subpage headings and unify navigation (desktop, tablet and phone verified).
- [x] Unify visible review counts and polish the reviews banner and background.
- [ ] Remove Elfsight attribution (user confirmed free plan; requires an Elfsight plan allowing branding removal).
- [x] Keep scrolling cards fully visible and reserve space for floating controls.
- [x] Improve booking contrast, labels and Escape dismissal (date, package and guest controls verified at three widths).

- [x] Verify reported landing-page headings and correct homepage and uncovered-route metadata (24 public pages checked at desktop and phone widths; all four landing headings already present).
- [ ] Provide static page-specific social previews (blocked on approval for a server-rendered template upgrade).

- [x] Correct review-snippet parent types and verify structured data across all 22 sitemap pages (five regression tests passed).

- [x] Update Google review count in JSON-LD (index.html) — set to 60+ reviews per user's spec (2026-11-02)
- [x] Change rate to ₹1,000/hour in all packages (prices, priceNotes, metaDescriptions, homePackages, BookingModal, blog)
- [x] Update pricing memory after changes
- [x] Add a secure AI package adviser to Packages and remove tours longer than 3 hours
- [x] Phase 1 of automatic booking system: bookings saved with booking ID, live capacity check, auto boat assignment, /reserved reservations page (verified end-to-end)
- [x] Phase 2: advance payment (₹500/hour) via UPI QR + UTR entry with admin confirmation (implemented; admin confirm flow tested)
- [x] SEO: new title/meta description, four keyword landing pages (sunrise, sunset, canal village, shikara-vs-houseboat), LocalBusiness schema with 60+ reviews, sitemap + footer links
- [x] Policy pages (Privacy, Terms, Cancellation/Refund)
- [x] Phases 3–12 optimization: images, schema, hero, WhatsApp links, GA events, parking info
- [x] Re-audit: crawler HTML per route, hours 6:00–6:30 PM, footer headings, tel links, booking chunk split

- [ ] Connect Google Search Console in new workspace
- [ ] Final sitewide pricing & SEO audit (fix price-guide maths)
- [x] Check the reported `src/main.tsx` `React.handleClose` error; file is clean and TypeScript passes.
- [ ] Keep public reservation details useful without exposing guest names, phone numbers, or real booking IDs; show only date, time, duration, boat, status, and accurate source.
