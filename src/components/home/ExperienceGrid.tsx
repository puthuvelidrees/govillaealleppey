import { ArrowDownToLine, Sun, Bird, Waves, UtensilsCrossed, Ship } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

const experiences = [
  {
    icon: ArrowDownToLine,
    title: "Foldable-Roof Shikara Ride",
    copy: "Access low bridges & narrow canals large boats cannot enter.",
  },
  {
    icon: Sun,
    title: "Panoramic Open-Air Boating",
    copy: "Roof folds back for unobstructed sky & sunset views.",
  },
  {
    icon: Bird,
    title: "Eagle Point Feeding",
    copy: "Up-close bird watching as kites swoop over the water.",
  },
  {
    icon: Waves,
    title: "Narrow Canal Village Immersion",
    copy: "Quiet waterways away from noisy houseboat routes.",
  },
  {
    icon: UtensilsCrossed,
    title: "Traditional Karimeen Lunch Stop",
    copy: "Authentic lakeside Kerala seafood & banana-leaf meals.",
  },
  {
    icon: Ship,
    title: "Kayaking / Canoe Add-On",
    copy: "Available on request for adventure lovers.",
  },
];

export function ExperienceGrid() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">One Boat, Many Experiences</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              The Complete <span className="text-gradient-gold">Backwater Experience</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              Everything a single private ride can include — mix and match based on your interests.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((e, index) => (
            <StaggerItem key={index}>
              <div className="h-full flex items-start gap-4 bg-card border-0 card-glass-premium border-gradient-gold rounded-xl p-6">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                  <e.icon className="text-gold" size={22} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{e.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{e.copy}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
