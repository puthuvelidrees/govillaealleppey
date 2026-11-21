export const SITE = "https://govillagealleppey.com";
export const BUSINESS_ID = `${SITE}/#business`;

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE}${it.path}`,
    })),
  };
}

/** Replace (or create) one JSON-LD script tagged with `key`; returns cleanup. */
export function setJsonLd(key: string, data: unknown): () => void {
  let el = document.querySelector(`script[data-jsonld="${key}"]`);
  if (!el) {
    el = document.createElement("script");
    el.setAttribute("type", "application/ld+json");
    el.setAttribute("data-jsonld", key);
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
  return () => el?.remove();
}
