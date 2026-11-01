import { useEffect } from "react";
import { useLocation } from "react-router-dom";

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
  }, [pathname]);
  return null;
}
