import { Check, ChevronRight, Ban } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/BookingModal";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { BUSINESS_INFO } from "@/lib/businessInfo";

const recommendedRoute = {
  badge: "RECOMMENDED · 2.5 HOURS · DEEP VILLAGE & LAKE CRUISE",
  title: "Kuttanadu Hidden Canal & Vembanad Experience",
  price: "₹2,500",
  priceNote: "for the entire private boat · up to 7 guests",
  package: "Kuttanadu Village Backwater Tour",
  lowBridgeStop: 1,
  stops: [
    "Pallathuruthy Boarding (Near Raja Tea Shop)",
    "Low-Bridge Foldable Roof Pass",
    "Hidden Kuttanadu Narrow Canals",
    "Below-Sea-Level Paddy Fields & Village Homes",
    "Eagle Point Feeding Zone",
    "Optional Canal-Side Karimeen Lunch Stop",
    "Open Vembanad Lake Horizon",
  ],
  quote:
    "Why we recommend 2.5–3 hours: it gives you ample time to fold the roof under low village bridges, glide through tranquil Kuttanadu canals where houseboats cannot enter, feed eagles at Eagle Point, and emerge into the open lake waters without feeling rushed.",
};

const loopRoute = {
  badge: "2 HOURS · CLASSIC ROUTE · ISLAND & CANAL LOOP",
  title: "2-Hour Shikara Village Loop Experience",
  price: "₹2,000",
  priceNote: "for the entire private boat · up to 7 guests",
  package: "2-Hour Alleppey Shikara Ride",
  lowBridgeStop: 2,
  stops: [
    "Pallathuruthy Starting Point",
    "Shaded Palm-Lined Village Canals",
    "Low Bridge Foldable-Roof Crossing",
    "Traditional Waterside Village Life",
    "Eagle Point Bird Watching",
    "Smooth Return to Pallathuruthy (Loop Route)",
  ],
};

function RouteCard({
  route,
  recommended,
  delay = 0,
}: {
  route: typeof recommendedRoute | typeof loopRoute;
  recommended?: boolean;
  delay?: number;
}) {
  return (
    <ScrollReveal animation="fadeUp" delay={delay}>
      <div className="relative h-full bg-background border border-gold/20 rounded-2xl shadow-luxury overflow-hidden flex flex-col">
        {recommended && <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-gold" />}
        <div className="p-8 flex flex-col h-full">
          <span className="inline-flex self-start px-3 py-1 rounded-full bg-gold/10 text-gold text-[11px] font-semibold tracking-wider mb-4">
            {route.badge}
          </span>
          <h3 className="text-2xl font-display font-bold text-foreground mb-2 heading-premium">{route.title}</h3>
          <p className="mb-6">
            <span className="text-sm text-muted-foreground">Route price </span>
            <span className="text-2xl font-display font-bold text-gold">{route.price}</span>
            <span className="text-sm text-muted-foreground"> · {route.priceNote}</span>
          </p>

          <ol className="space-y-3 mb-6">
            {route.stops.map((stop, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className={cn(
                  "shrink-0 w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center",
                  i === route.lowBridgeStop ? "bg-gold text-jet-black" : "bg-primary/10 text-primary"
                )}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-snug pt-0.5">
                  <span className={i === route.lowBridgeStop ? "text-foreground font-semibold" : "text-muted-foreground"}>
                    {stop}
                  </span>
                  {i === route.lowBridgeStop && (
                    <span className="mt-1 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold/15 text-gold text-[10px] font-semibold tracking-wider uppercase w-fit">
                      <Ban size={11} />
                      Houseboats can't enter — our roof folds down here
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ol>

          {"quote" in route && route.quote && (
            <div className="bg-gold/5 border-l-2 border-gold rounded-r-xl p-4 mb-6 mt-auto">
              <p className="text-sm text-foreground/80 leading-relaxed">{route.quote}</p>
            </div>
          )}

          <div className="mt-auto pt-2">
            <BookingModal
              trigger={
                <Button variant={recommended ? "gold" : "dark"} className="font-semibold group">
                  Book {recommended ? "This Route" : "the 2-Hour Loop"}
                  <ChevronRight size={18} className="arrow-slide" />
                </Button>
              }
              preSelectedPackage={route.package}
            />
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export function RouteBlueprints() {
  return (
    <section id="routes" className="py-24 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Curated Boating Routes</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Your Journey Through <span className="text-gradient-gold">Kuttanadu's Hidden Backwaters</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              Every route takes you deeper into the peaceful side of Alappuzha — from narrow village canals under low
              bridges to expansive open lake views.
            </p>
            <p className="text-muted-foreground body-refined mt-3 text-sm">
              Pallathuruthy River · Kainakary Village Canals · Muttel Bridge · Manalodi Bridge · Meenappally Kayal ·
              Eagle Point · Vembanad Lake — quieter than the Punnamada Lake route, with Nedumudi, Champakulam and
              Pathiramanal Bird Island close by.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <RouteCard route={recommendedRoute} recommended />
          <RouteCard route={loopRoute} delay={0.15} />
        </div>

        <div className="text-center mt-10">
          <a
            href={BUSINESS_INFO.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-gold transition-colors"
          >
            <Check size={16} className="text-gold" />
            Want different timings? Flexible start times between 6:00 AM and 6:00 PM are available on request — ask
            about a custom trip.
          </a>
        </div>
      </div>
    </section>
  );
}
