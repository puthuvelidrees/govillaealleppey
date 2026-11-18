## Architecture
- Keep booking portal surfaces explicitly opaque and handle Escape at document capture while mounted; close nested menus and remove the dialog together to avoid orphaned overlays.
- Use a static eager-loaded public WebP image for the contact header so readability never depends on parallax loading or opacity state.
- Keep review trust counts in BUSINESS_INFO and preserve authentic Elfsight review content and provider attribution; replace only its presentation banner with site-owned copy.
- Use siteMetadata for homepage defaults and routes without dedicated head tags; RouteCanonical applies their metadata so navigation does not inherit another page's search listing.
- Do not put a fixed canonical in index.html; RouteCanonical owns self-referencing public-route canonicals so the static fallback does not advertise the homepage for subpages.
- Keep the shared business JSON-LD in index.html as a single-type LocalBusiness; attach ratings only to that business or package Products, never travel objects, to prevent invalid review parents.
- Keep every Lovable AI prompt, provider call, and private key inside Lovable Cloud Edge Functions; the browser submits only validated feature inputs so provider credentials remain private.
- Let recommendation functions return only an existing package slug and a short explanation; render names, duration, and prices from the app catalog so AI output cannot invent booking terms.
- Treat a travel date as recommendation context, not proof of boat availability; availability is confirmed through the existing booking contact flow.- Each page sets its own canonical URL from the current route (RouteCanonical in Layout); a fixed homepage canonical made Google treat subpages as duplicates.
