import { Coffee, Utensils, Fish, CupSoda, MessageCircle } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { BUSINESS_INFO } from "@/lib/businessInfo";

const foods = [
  {
    icon: Coffee,
    title: "Breakfast · Idli, Puttu & Sambar",
    copy: "Start your morning ride with a warm, authentic Kerala breakfast and steaming village tea.",
  },
  {
    icon: Utensils,
    title: "Traditional Lunch · Kerala Meals on Banana Leaf",
    copy: "Enjoy a traditional Kerala meals served fresh on a banana leaf at a clean waterside restaurant.",
  },
  {
    icon: Fish,
    title: "Kerala Specialities · Fresh Karimeen Fry & Prawns",
    copy: "Taste Kuttanadu's famous Pearl Spot (Karimeen) fry and fresh backwater prawns — loved by our Google reviewers!",
  },
  {
    icon: CupSoda,
    title: "Evening Refreshment · Kappa, Pazhampori & Raja Tea Shop Stop",
    copy: "Experience authentic Kuttanadu canal-side snacks and local tea culture as the light turns golden.",
  },
];

export function KeralaFood() {
  return (
    <section id="food" className="py-24 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Local Cuisine</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Taste the <span className="text-gradient-gold">Flavours of Kuttanadu</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              Make your backwater journey even more memorable with authentic canal-side Kerala food stops.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {foods.map((f, index) => (
            <StaggerItem key={index}>
              <div className="h-full bg-background border border-gold/15 rounded-2xl shadow-luxury p-7 text-center transition-all duration-500 hover:-translate-y-1 hover:ring-2 hover:ring-gold/40 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)]">
                <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <f.icon className="text-gold" size={26} />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-3 heading-premium">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.copy}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="text-center mt-12">
          <a
            href={BUSINESS_INFO.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 hover:ring-2 hover:ring-[#B78628]/50 transition-all"
          >
            <MessageCircle size={18} />
            Ask About Food + Boating Combo on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
