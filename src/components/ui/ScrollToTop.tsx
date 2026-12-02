import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      aria-hidden={!isVisible}
      className={`fixed bottom-40 right-4 z-40 mobile-overlay-hide transition-all duration-200 ${isVisible ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-2 scale-95 opacity-0"}`}
    >
          <Button size="icon" variant="outline" onClick={scrollToTop} tabIndex={isVisible ? 0 : -1} className="w-10 h-10 rounded-full bg-background text-forest-green border-gold shadow-lg transition-transform hover:scale-110 active:scale-95" aria-label="Scroll to top" title="Scroll to top">
          <ChevronUp className="w-6 h-6" />
          </Button>
    </div>
  );
}
