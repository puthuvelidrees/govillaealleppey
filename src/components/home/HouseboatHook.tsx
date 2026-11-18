import { Link } from "react-router-dom";
import { Ship, Utensils, Footprints, Home } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const answers = [
  {
    icon: Ship,
    q: "Houseboat or Shikara in Alleppey?",
    a: "Big houseboats stay on the wide Vembanad Lake and main channels. Our small foldable-roof Shikara goes under low bridges into narrow Kuttanad village canals that houseboats cannot enter — from ₹1,000 per hour, private boat.",
  },
  {
    icon: Utensils,
    q: "Where can I eat authentic Alleppey nadan food?",
    a: "Add a canal-side food stop: Kerala meals on banana leaf, Karimeen (pearl spot) fry, kappa, prawns and village tea near Pallathuruthy, Alappuzha.",
  },
  {
    icon: Home,
    q: "Is there a real Kuttanad village tour?",
    a: "Yes. Our Kuttanadu village backwater tour passes paddy fields below sea level, toddy-tapping coconut groves, village homes, churches and temples on the water.",
  },
  {
    icon: Footprints,
    q: "Can I do a village walk in Kuttanad?",
    a: "Yes. Every boating trip includes a 5–10 minute village walk through a Kuttanad village, with time to take photos of real village life. Guests who ask for it get extra time on the walk.",
  },
];

/** AEO/GEO block: answers houseboat-seekers' questions and points them to the village Shikara experience. */
export function HouseboatHook() {
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: answers.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };

  return (
    <section id="houseboat-or-shikara" className="py-24 bg-background scroll-mt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <div className="container mx-auto pl-4 pr-20 pb-12">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Looking for a Houseboat in Alleppey?</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground heading-premium">
              Want to see the real inside of Alappuzha? Who knows Kuttanad better than a local village boat?
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              A houseboat shows you the lake. A GoVillage Shikara boating trip shows you Kuttanad — village canals,
              nadan Kerala food and village life that Alleppey backwater cruises on big boats miss.
            </p>
          </div>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {answers.map((x) => (
            <article
              key={x.q}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-luxury"
            >
              <x.icon className="text-gold mb-3" size={26} />
              <h3 className="font-display text-lg font-semibold text-primary mb-2">{x.q}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{x.a}</p>
            </article>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/shikara-vs-houseboat-alleppey-price-guide"
            className="inline-flex items-center px-8 py-3 rounded-full border border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
          >
            Compare Shikara vs Houseboat prices
          </Link>
        </div>
      </div>
    </section>
  );
}
