# First-load JavaScript optimization

The reported TypeScript error does not reproduce: `src/pages/Index.tsx` is absent and the project typecheck passes. The attached brief asks to reduce the homepage's initial JavaScript while preserving existing pages and SEO metadata.

## Work
- Keep the existing lazy-loaded routes and current homepage entry point; route splitting is already in place.
- Replace Framer Motion in the shared route, hero, contact, scroll, reveal, counter, and parallax helpers with CSS transitions and lightweight browser APIs, preserving the existing page content and useful motion while respecting reduced-motion preferences.
- Remove the Framer Motion dependency and its dedicated Vite chunk rule only after all imports are gone.
- Keep global tooltip/toast providers synchronous and retain prerendered title, canonical, social, and JSON-LD head output.

## Technical details
- Use IntersectionObserver for reveal/counter visibility and requestAnimationFrame only where scroll progress needs it.
- Verify typechecking, the project's relevant tests, build-generated route heads, and desktop/mobile navigation in the live preview.
