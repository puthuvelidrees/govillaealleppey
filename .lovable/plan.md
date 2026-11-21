# GoVillage Alleppey – Audit and Package Consistency (Phase 1 and 2)

## Phase 1 – Baseline audit (no design changes)
1. Confirm the stack (React + Vite single-page site) and list every public page and blog post from the sitemap.
2. Open every page on phone and desktop sizes in a test browser: record broken links, missing images, script errors, failed requests and buttons without labels.
3. Walk the visitor journey: Home -> Packages -> package page -> Book -> WhatsApp message, and Home -> WhatsApp button.
4. Run the Lovable SEO and AI Search scan and summarise current findings.
5. Performance: report real-visitor speed figures (LCP, FCP, INP, CLS) from collected analytics only where enough visits exist. No invented scores; for a lab score, link to pagespeed.web.dev.
6. Write a short prioritised audit (Critical / High / Medium) to `/mnt/documents/govillage-audit.md` and summarise it in chat (Malayalam).

## Phase 2 – One source of truth for packages
Initial check of the current code (to be confirmed in the audit):
- 2-hour ride is ₹2,000 everywhere; ₹1,500 is the separate 1.5-hour Sunset price. No 2-hour ₹1,500 conflict found so far.
- Kuttanadu Village Tour is 2.5 hours in the package list; no 4-hour value found so far in code (may remain on old live pages or Google listings).
- Sunset is per boat in the code, but its page says "minimum 2 guests" and "light snacks included", which other packages do not mention.
- Several pages (Sunset, Canal Village, Shikara vs Houseboat, blog price table, homepage FAQ, rates section) type prices by hand instead of reading the package list.

Changes:
1. Extend the existing package list (no database) with: price basis (per boat), currency, max passengers, inclusions, exclusions, boarding point, route, timing (only where already confirmed in booking rules: Sunrise 6 AM, Sunset 4:30/5 PM), WhatsApp enquiry text.
2. Make package cards, package pages, landing pages, homepage FAQ, rates table, booking dropdown, WhatsApp messages and blog price tables read from that list.
3. Add a small test asserting the approved ladder: 1h ₹1,000, 1.5h ₹1,500, 2h ₹2,000, 2.5h ₹2,500, 3h ₹3,000, per boat, up to 7 guests, nothing over 3 hours.
4. Do not change any price, duration, inclusion or passenger limit. Every unclear value goes on an "Owner approval needed" list.

## Owner approval needed (questions after the audit)
- Sunset: is there a minimum of 2 guests? Are snacks included?
- Inclusions/exclusions per package (for example life jackets, village walk 5–10 min, food paid separately).
- Exact boarding point wording.
- Whether any 4-hour Kuttanadu tour is still offered anywhere (current rule: nothing over 3 hours).

## Technical details
- Data stays in `src/data/packages.ts`; helpers for formatting price and WhatsApp text in `src/lib`.
- Landing pages and `blogPosts.ts` tables generated from package data instead of literal strings.
- Test added under `tests/`; AGENTS.md rule: package facts come only from the package list.
- Layout, URLs, photos and booking flow stay unchanged.
