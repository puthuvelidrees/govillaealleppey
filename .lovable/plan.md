# Make GoVillage Alleppey faster on mobile, without changing the look

## What the investigation found
- **Videos make up most of the ~50 MB.** The homepage video alone is 19.6 MB and starts downloading at once on every visit. The three guest videos add about 13 MB (6.4 MB, 5.6 MB and 0.8 MB). Together they explain most of the payload Lighthouse reported.
- **Original photos are still in the project.** Full-size JPG copies (0.4–2.9 MB each, about 21 MB in total) sit next to the optimized WebP versions. Any page that still uses a JPG loads the heavy file.
- **The live site has no long browser caching.** The homepage file is set to "no-cache", which is correct for pages. Videos and photos in the public folder don't get long cache lifetimes. That causes the 50 MB caching warning.
- **The site loads fonts and code that block the first paint.** Google Fonts loads five Lato weights and four Playfair weights. Every page's code is bundled into the first download.
- **Unconfirmed:** the exact element causing the desktop layout shift (0.158) and the exact mobile LCP element. I'll measure both with Lighthouse in the preview before fixing them.

## Fixes, in priority order
1. **Homepage video:** shrink it to a phone-friendly version of about 2–3 MB, with a larger version for desktop. The sunset poster shows first. The video starts only after the page has loaded, so the poster counts as the main image (LCP) and the video no longer competes with it.
2. **Guest videos:** shrink each one to about 1 MB or less. They download only when a visitor scrolls near them.
3. **Photos:** point every remaining JPG reference to its WebP version and give gallery and package photos responsive sizes. Images below the first screen load lazily, but the hero image never does. Large originals that nothing uses are removed from what visitors download.
4. **Caching:** move the videos and photos to Lovable's file hosting (CDN), whose web addresses never change and are cached for a long time. Page files stay "no-cache", so prices and content never go stale.
5. **JavaScript:** load each page separately (the homepage stays in the first download), and delay the reviews widget, map and AI package advisor until they are needed. I'll use a bundle report to remove only code that is truly unused.
6. **Layout shift:** reserve fixed space for the hero, logo, navigation, floating WhatsApp button, reviews and lazy images.
7. **Render blocking:** load only the font weights actually used, keep `display=swap`, and preconnect correctly.

## What stays the same
Design, branding, images (visually), prices, tour details, blog posts, links, SEO tags, structured data, WhatsApp links and booking all stay as they are. The database is not touched. Nothing is published without your approval.

## Testing
- Production build, check the browser console, then test the homepage, menu, gallery, booking window and WhatsApp links on phone and desktop.
- Check metadata and structured data on every route.
- Run Lighthouse on mobile and desktop before and after against the preview build. I'll report only measured numbers, and explain how to re-test on pagespeed.web.dev after publishing.

## Technical details
- Compress videos with ffmpeg (H.264 at about 720p for mobile and 1080p for desktop, CRF around 26, `+faststart`). Choose the version with `<source media>`. Use `preload="none"` until `requestIdleCallback`/load, and an IntersectionObserver for the guest videos.
- Upload media with `lovable-assets` and save the `.asset.json` pointers. Keep the `/images/*.webp` paths that SEO and schema rely on, and keep their preload.
- Use `React.lazy` routes inside a single `Suspense`, with HomePage loaded eagerly. Use `rollup-plugin-visualizer` only for a one-off analysis.
- Measure CLS culprits with Playwright PerformanceObserver (layout-shift sources).
