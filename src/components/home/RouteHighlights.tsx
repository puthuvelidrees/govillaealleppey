import { Anchor, Waves, ArrowDownToLine, Bird, Wheat, UtensilsCrossed } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { LowBridgeVideo } from "./LowBridgeVideo";

const routeStops = [
  {
    icon: Anchor,
    title: "Pallathuruthy Starting Point",
    description: "Your journey begins at our dock near Raja Tea Shop, Pallathuruthy.",
  },
  {
    icon: Waves,
    title: "Narrow Village Canals",
    description: "Glide through canals too narrow for houseboats to enter.",
  },
  {
    icon: ArrowDownToLine,
    title: "Low Bridges (Foldable Roof)",
    description: "Watch us fold the roof down to slip under low bridges.",
    withVideo: true,
  },
  {
    icon: Bird,
    title: "Eagle Point Feeding",
    description: "See brahminy kites swoop down to the water for food.",
  },
  {
    icon: Wheat,
    title: "Paddy Fields",
    description: "Kuttanadu's famous below-sea-level rice farms stretch to the horizon.",
  },
  {
    icon: UtensilsCrossed,
    title: "Optional Karimeen Lunch Stop",
    description: "Try fresh Pearl Spot (Karimeen) fry at a local restaurant.",
  },
];

export function RouteHighlights() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Your Journey</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              What You Will <span className="text-gradient-gold">See on the Route</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              Every tour follows the hidden waterways of Kuttanadu — here is what awaits you along the way.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line - desktop */}
          <div className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-0.5 bg-gold/30" />
          {/* Connecting line - mobile */}
          <div className="lg:hidden absolute left-7 top-8 bottom-8 w-0.5 bg-gold/30" />

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-6 gap-10 lg:gap-4">
            {routeStops.map((stop, index) => (
              <StaggerItem key={index}>
                <div className="flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center relative">
                  <div className="relative z-10 w-14 h-14 shrink-0 bg-background border-2 border-gold rounded-full flex items-center justify-center shadow-md">
                    <stop.icon className="text-gold" size={24} />
                  </div>
                  <div className="lg:mt-4">
                    <h3 className="font-display font-semibold text-foreground text-sm lg:text-base mb-1">
                      {stop.title}
                    </h3>
                    <p className="text-muted-foreground text-xs lg:text-sm leading-relaxed">
                      {stop.description}
                    </p>
                    {"withVideo" in stop && stop.withVideo && <LowBridgeVideo />}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
