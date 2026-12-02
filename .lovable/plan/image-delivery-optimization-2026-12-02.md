# Image delivery optimization

## Scope
- Keep the existing React/Vite site, page layouts, URLs, and homepage video hero unchanged.
- Reuse the WebP photos already served across home, package, gallery, blog, and about pages.
- Re-encode the sunset poster at approximately WebP quality 78, below 100 KB, and create a valid JPEG fallback because the current `.jpg` source is WebP-encoded.
- Use a `<picture>` with WebP-first delivery and JPEG fallback for the sunset photo hero, and point social/schema image metadata at the optimized WebP.
- Add explicit image dimensions throughout; lazy-load below-fold photos while keeping above-fold hero imagery eager and prioritized.

## Technical details
- Keep the existing `/images/tour-sunset.webp` preload and verify it remains the poster/LCP image.
- Preserve existing image crops and styling; do not generate imagery or publish the site.
- Verify dimensions, file sizes, source references, typecheck/tests, and rendered desktop/mobile pages.