import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/businessInfo";
import { useLang } from "@/lib/i18n";

// Mobile-only sticky booking bar pinned to the bottom of the screen.
export function MobileStickyBar() {
  const { t } = useLang();
  const msg = "Hi GoVillage, I want to book a Shikara boat tour.";
  return (
    <div className="mobile-overlay-hide fixed bottom-0 inset-x-0 z-40 md:hidden bg-background/95 backdrop-blur-md border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.12)]" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="flex items-center justify-between gap-3 px-4 pt-3 pb-3">
        <div>
          <p className="text-xs text-muted-foreground leading-tight">{t("sticky.starting")}</p>
          <p className="text-lg font-display font-bold text-primary leading-tight">
            ₹1,000<span className="text-xs font-normal text-muted-foreground">/hr</span>
          </p>
        </div>
        <a
          href={`${BUSINESS_INFO.social.whatsapp}?text=${encodeURIComponent(msg)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gold text-jet-black font-semibold text-sm px-5 py-3 rounded-full shadow-lg"
        >
          <MessageCircle size={18} />
          {t("sticky.book")}
        </a>
      </div>
    </div>
  );
}
