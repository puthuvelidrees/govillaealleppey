import { useEffect, useRef } from "react";
import { BUSINESS_INFO } from "@/lib/businessInfo";

const SCRIPT_SRC = "https://elfsightcdn.com/platform.js";

export default function GoogleReviewsWidget() {
  const ref = useRef<HTMLDivElement>(null);
  // Load the third-party reviews script only when the section nears the viewport.
  useEffect(() => {
    const load = () => {
      if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
      const s = document.createElement("script");
      s.src = SCRIPT_SRC;
      s.async = true;
      document.body.appendChild(s);
    };
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return load();
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { load(); io.disconnect(); }
    }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="google-reviews-shell max-w-6xl mx-auto rounded-2xl bg-background text-foreground p-4 md:p-8 shadow-lg min-h-[300px]">
      <div className="mb-6 border-b border-gold/30 pb-6 text-center">
        <p className="font-display text-xl sm:text-2xl font-bold text-forest-green">Loved your Kuttanadu Shikara ride? Share your experience on Google!</p>
        <p className="mt-2 text-sm text-muted-foreground">Our guests are at the heart of our business.</p>
        <p className="mt-3 font-semibold text-foreground">5.0 out of 5 based on {BUSINESS_INFO.stats.googleReviewCount} reviews</p>
      </div>
      <div className="elfsight-app-faa904f2-2959-40cf-badd-8d0ac63543f4" data-elfsight-app-lazy />
    </div>
  );
}
