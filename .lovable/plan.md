# Branded unknown-route handling

## Scope
- Keep the existing React Router catch-all and make its page a branded 404 with links to Home and Packages.
- Set a clear not-found page title and `noindex` behavior for client-rendered unknown routes.
- Emit a pre-rendered `/404` document head without adding `/404` to the sitemap or a canonical URL.
- Update the architecture note to reflect Lovable hosting’s automatic SPA fallback.

## Technical details
- Lovable’s host serves `index.html` for unknown browser paths and does not support project-level `_redirects`/Netlify/Cloudflare rules; true HTTP 404 status cannot be set here.
- Verify prerender-head tests, typecheck, build output, and a live-preview unknown path.