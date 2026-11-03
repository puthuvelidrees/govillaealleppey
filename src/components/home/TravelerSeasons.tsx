import { ScrollReveal } from "@/components/ui/scroll-reveal";

const cards = [
  {
    title: "🌍 International Travelers (Nov\u00A0–\u00A0Feb)",
    text: "English-speaking local Kuttanadu guide, peaceful non-touristy canals away from diesel houseboats, kingfisher & eagle watching, and easy Pay-at-Dock booking (no Indian UPI needed).",
    seo: "Our Alleppey narrow canal boat tour is a quiet Kuttanad village backwater tour: canoe & shikara tour Alleppey style, through non-touristy backwaters of Kerala, with bird watching boat rides in Alleppey along Kuttanad paddy canals.",
  },
  {
    title: "👨‍👩‍👧‍👦 Families, Kids & NRIs (Mar\u00A0–\u00A0May Summer Holidays)",
    text: "100% alcohol-free family environment, lifejackets for children & elders, shaded canopy roof for cool summer cruising, authentic Nadan Karimeen fry lunch, and easy car parking near Raja Tea Shop, Pallathuruthy.",
    seo: "Looking for Alappuzha shikara boat rates or the best family boating in Alappuzha? Enjoy Kuttanad shikara boating with food, starting from our Pallathuruthy boat starting point in Alappuzha. Alappuzha families and NRIs book Alappuzha backwater rides here.",
  },
  {
    title: "🌧️ Monsoon & Nature Lovers (Jun\u00A0–\u00A0Jul)",
    text: "Full waterproof protective roof keeps you dry during light monsoon showers while Kuttanadu turns emerald green — backed by our 100% Free Heavy-Rain Rescheduling Guarantee.",
    seo: "Alleppey boating in monsoon is magical: a rain safe covered shikara boat in Alleppey for a backwater ride in June and July in Kerala, through green Kuttanad villages near Alappuzha.",
  },
  {
    title: "📸 Couples & Friends Across India",
    text: "Cushioned front sun-deck for stunning sunset & couple photography, transparent per-boat pricing (zero agent commission), and instant UPI slot locking.",
    seo: "Shikara boating in Alleppey from Bangalore, Chennai, Mumbai or Delhi: clear Alleppey shikara boat cost — shikara boat price per hour in Alleppey is \u20B91,000. Try the best sunrise shikara ride in Alleppey, or compare shikara vs houseboat Alleppey before you book shikara boating in Alappuzha.",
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
              <p className="mt-3 text-xs text-muted-foreground/90 leading-relaxed border-t border-border pt-3">{c.seo}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
