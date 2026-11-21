import { priceForHours } from "@/data/packages";
import { LandingShell } from "@/components/seo/LandingShell";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Link } from "react-router-dom";
import { ArrowRight, Anchor, Bird, Leaf, Users, Utensils, Waves } from "lucide-react";

const highlights = [
  { icon: Anchor, title: "Foldable roof = narrow canals", text: "Our roof folds down at every low bridge, so we enter canals no houseboat or motorboat can reach — the quiet Kuttanadu behind the bridges." },
  { icon: Users, title: "Real village life", text: "Watch coir being woven by hand, kids waving from the banks, and fishermen at work — unscripted, unhurried, just a few metres away." },
  { icon: Leaf, title: "Paddy fields below sea level", text: "Kuttanadu is the 'Rice Bowl of Kerala' — emerald paddies farmed below sea level, ringed by coconut palms and backwater channels." },
  { icon: Bird, title: "Eagle Point feeding", text: "Stop at Eagle Point, where brahminy kites and cormorants swoop down to feed — a highlight children never forget." },
  { icon: Utensils, title: "Optional Karimeen lunch", text: "On request we arrange authentic Kerala meals at a good local restaurant — try the famous Pearl Spot (Karimeen) fry." },
  { icon: Waves, title: "Quiet, shallow waters", text: "Narrow channels stay calm even when Vembanad Lake is choppy — comfortable for children and elderly guests." },
];

const pricing = [
  { duration: "1.5 Hours", price: priceForHours(1.5), note: "Short village canal loop" },
  { duration: "2 Hours", price: priceForHours(2), note: "Village canals + Eagle Point" },
  { duration: "2.5 Hours", price: priceForHours(2.5), note: "Full village immersion at a relaxed pace" },
  { duration: "3 Hours", price: priceForHours(3), note: "Deepest into hidden canals" },
];

const faqs = [
  { q: "What makes the narrow canal tour different?", a: "Our foldable roof lowers at low bridges, so we cruise through canals barely wider than the boat. Houseboats stay on the big lake — we go where the villages actually are." },
  { q: "Will we stop anywhere during the tour?", a: "Yes — we pause at Eagle Point for bird feeding and can arrange a stop for authentic Kerala food, including Pearl Spot (Karimeen) fry, at a local restaurant." },
  { q: "How many guests fit on the boat?", a: "Up to 7 guests comfortably, on a private boat just for your group, with lifejackets for everyone." },
];

export default function CanalVillageLandingPage() {
  return (
    <LandingShell
      metaTitle="Kuttanadu Narrow Canal Village Tour | Hidden Backwaters Alleppey – GoVillage"
      metaDescription="Explore Kuttanadu's narrow canal villages on a private foldable-roof Shikara tour in Alleppey. Eagle Point, coir villages & paddy fields below sea level. From ₹1,000/hour, up to 7 guests."
      eyebrow="Narrow Canal Village Tour"
      h1={<>Kuttanadu Narrow Canal <span style={{ color: "#C5A059" }}>Village Tour</span></>}
      intro="Slip off the wide lake and into the canals where Kuttanadu really lives. Our foldable-roof Shikara ducks under low bridges into channels no larger boat can enter — past coir-making courtyards, paddy fields below sea level and the feeding frenzy at Eagle Point."
      heroImage="/images/tour-backwaters.webp"
      heroImageAlt="Narrow Kuttanadu canal lined with coconut palms, explored by foldable-roof Shikara"
      preSelectedPackage="Kuttanadu Village Backwater Tour"
    >
      {/* Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">What You Will See</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Hidden Kuttanadu, <span className="text-gradient-gold">Up Close</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
          </div>
          <ScrollReveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {highlights.map((item) => (
                <div key={item.title} className="p-6 rounded-2xl border border-border bg-card shadow-luxury">
                  <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="text-gold" size={24} />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2 heading-premium">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Price Guide</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Village Tour <span className="text-gradient-gold">Prices</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">₹1,000 per hour for a private boat of up to 7 guests.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {pricing.map((tier) => (
              <div key={tier.duration} className="p-6 rounded-2xl bg-white shadow-luxury text-center border border-border">
                <p className="text-sm font-medium text-muted-foreground mb-2">{tier.duration}</p>
                <p className="text-2xl font-display font-bold text-gold mb-2">{tier.price}</p>
                <p className="text-xs text-muted-foreground">{tier.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + links */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8 heading-premium text-center">
            Canal Tour <span className="text-gradient-gold">FAQs</span>
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-6 rounded-xl bg-card shadow-luxury border border-border">
                <h3 className="font-display font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4 text-sm">
              Travelling at a different hour? See our{" "}
              <Link to="/alleppey-sunrise-shikara-ride" className="text-primary font-medium underline underline-offset-4">
                sunrise ride
              </Link>{" "}
              or{" "}
              <Link to="/alleppey-sunset-boat-cruise" className="text-primary font-medium underline underline-offset-4">
                sunset cruise
              </Link>
              , or read our{" "}
              <Link to="/blog/kuttanadu-hidden-canals-guide" className="text-primary font-medium underline underline-offset-4">
                Kuttanadu hidden canals guide
              </Link>
              .
            </p>
            <Link to="/packages" className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:text-gold transition-colors">
              View all Shikara packages <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </LandingShell>
  );
}
