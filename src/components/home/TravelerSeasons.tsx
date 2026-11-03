import { ScrollReveal } from "@/components/ui/scroll-reveal";

const cards = [
  {
    title: "🌍 International Travelers (Nov – Feb)",
    text: "English-speaking local Kuttanadu guide, peaceful non-touristy canals away from diesel houseboats, kingfisher & eagle watching, and easy Pay-at-Dock booking (no Indian UPI needed).",
  },
  {
    title: "👨‍👩‍👧‍👦 Families, Kids & NRIs (Mar – May Summer Holidays)",
    text: "100% alcohol-free family environment, lifejackets for children & elders, shaded canopy roof for cool summer cruising, authentic Nadan Karimeen fry lunch, and easy car parking near Raja Tea Shop, Pallathuruthy.",
  },
  {
    title: "🌧️ Monsoon & Nature Lovers (Jun – Jul)",
    text: "Full waterproof protective roof keeps you dry during light monsoon showers while Kuttanadu turns emerald green — backed by our 100% Free Heavy-Rain Rescheduling Guarantee.",
  },
  {
    title: "📸 Couples & Friends Across India",
    text: "Cushioned front sun-deck for stunning sunset & couple photography, transparent per-boat pricing (zero agent commission), and instant UPI slot locking.",
  },
];

export function TravelerSeasons() {
  return (
    <section id="travelers" className="py-24 bg-background scroll-mt-24">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Every Guest, Every Season</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground heading-premium">
              Tailored for Every Traveler &amp; Season in Alleppey
            </h2>
            <div className="divider-gold mt-6" />
          </div>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-luxury"
            >
              <h3 className="font-display text-lg font-semibold text-primary mb-3 leading-snug">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
