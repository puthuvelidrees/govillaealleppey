import { useEffect, useRef } from "react";
import heroMobile from "@/assets/videos/hero-mobile.mp4.asset.json";
import heroDesktop from "@/assets/videos/hero-desktop.mp4.asset.json";

/**
 * Sunset poster paints first (LCP); the compressed video is attached only after
 * the page has loaded so it never competes with the first paint.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      v.src = window.matchMedia("(min-width: 768px)").matches ? heroDesktop.url : heroMobile.url;
      v.play().catch(() => {});
    };
    const idle = () =>
      "requestIdleCallback" in window
        ? (window as Window & { requestIdleCallback: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback(start, { timeout: 3000 })
        : setTimeout(start, 1500);
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", idle);
    };
  }, []);
  return (
    <video
      ref={ref}
      muted
      playsInline
      loop
      preload="none"
      poster="/images/tour-sunset.webp"
      aria-label="Shikara boat cruising the Alleppey backwaters at sunset"
      width={1280}
      height={960}
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}
