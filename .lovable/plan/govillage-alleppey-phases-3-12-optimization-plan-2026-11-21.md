# GoVillage Alleppey: Phases 3–12 Optimization Plan

This optimizes the existing site. It is not a rebuild. Branding, URLs, booking flow and authentic photos stay. Nothing is published without your approval.

## Confirmed findings (checked in this project)

| # | Finding | Priority |
|---|---|---|
| 1 | Large photos: several WebP files are 1.3–1.7 MB each (21 MB total in images). This is the biggest mobile speed problem. | High |
| 2 | Every page loads at startup. There is no per-page loading, so the first download is larger than it needs to be. | High |
| 3 | No BreadcrumbList or BlogPosting structured data on package and blog pages. | Medium |
| 4 | All 22 sitemap entries share one `lastmod` date (2026-11-02). The source of that date is unclear, so it stays as is (policy: don't invent dates). | Low |
| 5 | Search engines see a single shared social preview, because this setup only updates per-page previews after the page loads. | Medium (needs a framework decision) |
| 6 | No Privacy Policy, Terms, or Cancellation/Refund page. | Medium (needs owner text) |
| 7 | Google Analytics is installed, but WhatsApp, phone and package button clicks are not tracked as events. | Medium |
| 8 | The Sunrise ride still advertises tea/coffee as included. This is unconfirmed. | Owner check |

Already fine from the earlier audit: robots.txt allows everything and points to the sitemap. There are per-route canonicals and titles, one H1 per page, no JS errors and no mobile overflow at 390px.

## Work groups (in order)

1. **Image speed (High).** Re-compress the large photos to about 200–400 KB at the same visual quality. Add width/height to prevent layout shift. Lazy-load photos below the first screen. Keep the homepage hero eager with high priority.
2. **Page-level loading (High).** Load each page only when visited, keeping the homepage instant. Defer the Elfsight reviews and the Google Map until they scroll into view.
3. **Structured data (Medium).** Add BreadcrumbList to package, landing and blog pages, and BlogPosting to blog posts. Add a Service and Offer for each package from the central package data. Keep the single LocalBusiness block. Add no new ratings.
4. **Metadata and content (Medium).** Re-check every title and description against the keyword themes. Fix any blog text still conflicting with the price ladder or Sunset terms. Add related-package and blog internal links.
5. **Homepage hero copy (Medium).** Change to "Explore Alleppey's Hidden Backwaters by Private Shikara" with the suggested supporting line. Buttons become "Book on WhatsApp" and "Explore Tour Packages". The section order and design stay.
6. **WhatsApp links (Medium).** Audit every WhatsApp/phone button. Use one shared prefilled message with package, date and guests, in valid wa.me format. The existing booking modal is unchanged.
7. **Conversion tracking (Medium).** Add GA4 events for WhatsApp, phone, package CTA and booking submit clicks, with no names or phone numbers in the events.
8. **Policies (Medium, held).** Create Privacy, Terms and Cancellation pages only after you supply or approve the text. Until then, nothing is published.
9. **QA.** Test every sitemap page at 360, 390, 768 and 1280px. Check broken links and images, console output, structured data parsing, the booking modal through the payment step (not submitted), and the build and tests. Measure speed before and after in the preview with a lab check. Real-visitor web vitals are reported only if enough data exists.

## Needs owner input

- Cancellation / refund rules and privacy wording.
- Whether tea/coffee is really included on the Sunrise ride.
- Parking and pickup details at the Pallathuruthy boarding point (shown only if confirmed).

## Risky / decision items

- **Per-page social previews and server rendering** need the newer TanStack Start template. That is a framework migration with a risk of regressions to the booking and admin pages. It is not part of this plan unless you ask.
- `www` vs non-`www` redirects and HTTPS are handled by hosting. I'll check them live but can't change them in code.

## Technical details

- Images: `sharp`/ImageMagick re-encode in place under `public/images`, same filenames so no URLs change.
- `React.lazy` + one `Suspense` in `AnimatedRoutes.tsx`, with `HomePage` kept eager.
- JSON-LD is rendered per route via a small `JsonLd` component, with tests asserting there are no `aggregateRating` values on non-LocalBusiness objects.
- Unknown routes show the NotFound page. A true HTTP 404 status isn't possible on a static app without server rendering, and this will be reported.
