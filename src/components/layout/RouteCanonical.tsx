import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { routeMetadata } from "@/lib/siteMetadata";

const SITE = "https://govillagealleppey.com";

/** Points canonical and og:url at the current page so Google indexes each page separately. */
export function RouteCanonical() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const url = `${SITE}${path}`;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
    const metadata = routeMetadata[path];
    if (metadata) {
      document.title = metadata.title;
      for (const [kind, key, value] of [
        ["name", "title", metadata.title],
        ["name", "description", metadata.description],
        ["property", "og:title", metadata.title],
        ["property", "og:description", metadata.description],
        ["property", "og:type", "website"],
        ["name", "twitter:title", metadata.title],
        ["name", "twitter:description", metadata.description],
        ["name", "twitter:url", url],
      ]) {
        document.querySelector(`meta[${kind}="${key}"]`)?.setAttribute("content", value);
      }
    }
  }, [pathname]);
  return null;
}
