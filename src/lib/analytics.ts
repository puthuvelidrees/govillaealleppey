// Conversion events for GA4 (gtag is loaded in index.html).
// Never pass names, phone numbers or message text — only page and link type.
type Gtag = (...args: unknown[]) => void;

export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  const payload = { page_path: window.location.pathname, ...params };
  if (typeof gtag === "function") gtag("event", name, payload);
  if (import.meta.env.DEV) console.debug("[conversion]", name, payload);
}

export function classifyLink(href: string): { event: string; params: Record<string, string> } | null {
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return { event: "whatsapp_click", params: {} };
  if (href.startsWith("tel:")) return { event: "phone_click", params: {} };
  if (href.startsWith("mailto:")) return { event: "email_click", params: {} };
  const m = href.match(/\/packages\/([a-z0-9-]+)$/);
  if (m) return { event: "package_cta_click", params: { package_slug: m[1] } };
  return null;
}

/** One delegated listener tracks every WhatsApp, phone, email and package link. */
export function initClickTracking() {
  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a) return;
    const hit = classifyLink(a.href || a.getAttribute("href") || "");
    if (hit) trackEvent(hit.event, hit.params);
  }, { capture: true });
}
