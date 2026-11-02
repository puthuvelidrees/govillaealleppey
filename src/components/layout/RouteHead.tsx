import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://govillagealleppey.com";
const DEFAULT_TITLE = "Alleppey Shikara Boat Ride | Foldable Roof Kuttanadu Canal Tour – GoVillage";
const DEFAULT_DESCRIPTION =
  "Book a private foldable-roof Shikara boat ride in Alleppey with GoVillage. Explore narrow Kuttanadu village canals, Eagle Point & sunset cruises. Starting near Raja Tea Shop, Pallathuruthy. Instant WhatsApp booking!";

interface RouteHeadProps {
  title: string;
  description: string;
}

/**
 * Per-route head tags for landing pages (client-side; Googlebot executes JS).
 * Restores the sitewide default tags on unmount so other pages never inherit them.
 */
export function RouteHead({ title, description }: RouteHeadProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const url = `${SITE}${path}`;

    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        const [, kind, key] = selector.match(/\[(\w+)="([^"]+)"\]/) ?? [];
        if (kind && key) el.setAttribute(kind, key);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;

    return () => {
      document.title = DEFAULT_TITLE;
      setMeta('meta[name="description"]', "content", DEFAULT_DESCRIPTION);
    };
  }, [pathname, title, description]);

  return null;
}
