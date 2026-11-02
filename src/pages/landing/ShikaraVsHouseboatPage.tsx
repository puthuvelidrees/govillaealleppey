import { LandingShell } from "@/components/seo/LandingShell";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Link } from "react-router-dom";
import { ArrowRight, Anchor, Clock, IndianRupee, Users, Waves, X } from "lucide-react";
import { Check } from "lucide-react";

const comparison = [
  { feature: "Access to narrow village canals", shikara: "Yes — foldable roof ducks under every low bridge", houseboat: "No — stays on the wide lake and big channels" },
  { feature: "Booking flexibility", shikara: "1 to 3 hours, your chosen departure time", houseboat: "Usually overnight trips, fixed check-in" },
  { feature: "Price", shikara: "₹1,000 per hour (up to 7 guests)", houseboat: "Typically charges a per-night package price for the whole boat" },
  { feature: "Privacy", shikara: "Private boat for just your group", houseboat: "Private but large, slow-moving vessel" },
  { feature: "Food", shikara: "Optional local restaurant stop — try Karimeen fry", houseboat: "Cooked on board, included in the night package" },
  { feature: "Best for", shikara: "Half-day exploring, couples, families, photographers", houseboat: "Full-day lounging and overnight stays" },
];

const priceGuide = [
  { duration: "1 Hour", price: "₹1,000" },
  { duration: "1.5 Hours", price: "₹1,500" },
  { duration: "2 Hours", price: "₹2,000" },
  { duration: "2.5 Hours", price: "₹2,500" },
  { duration: "3 Hours", price: "₹3,000" },
];

const shikaraWins = [
  "Glides through canals houseboats cannot enter",
  "Pay by the hour — book 1 to 3 hours, any day",
  "Up to 7 guests on one private boat",
  "Lifejackets and experienced local Kuttanadu guides",
  "Foldable roof shelters you from sun and light rain",
];

export default function ShikaraVsHouseboatPage() {
  return (
    <LandingShell
      metaTitle="Shikara vs Houseboat Alleppey: Price Guide & Comparison – GoVillage"
      metaDescription="Shikara vs houseboat in Alleppey compared: prices from ₹1,000/hour, canal access, flexibility and who each is best for. Book a private foldable-roof Shikara with GoVillage."
      eyebrow="Price Guide & Comparison"
      h1={<>Shikara vs Houseboat in Alleppey: <span style={{ color: "#C5A059" }}>Price Guide</span> & Comparison</>}
      intro="Which is right for you — a houseboat or a Shikara? Here is an honest comparison: what each costs, what each can reach, and why our foldable-roof Shikara is the better way to actually see the Kuttanadu backwaters in a few hours."
      heroImage="/images/tour-shikara.webp"
      heroImageAlt="Private foldable-roof Shikara boat on Alleppey backwaters"
      preSelectedPackage="2-Hour Alleppey Shikara Ride"
    >
      {/* Comparison table */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Head to Head</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Shikara <span className="text-gradient-gold">vs</span> Houseboat
            </h2>
            <div className="divider-gold mt-6 mb-4 mx-auto" />
          </div>
          <ScrollReveal>
            <div className="max-w-5xl mx-auto overflow-x-auto rounded-2xl shadow-luxury border border-border">
              <table className="w-full bg-white text-sm md:text-base">
                <thead>
                  <tr style={{ backgroundColor: "#1B4D3E" }}>
                    <th className="p-4 text-left text-white/70 font-medium">Feature</th>
                    <th className="p-4 text-left text-gold font-display font-bold">Shikara (GoVillage)</th>
                    <th className="p-4 text-left text-white/70 font-medium">Houseboat</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr key={row.feature} className={i % 2 === 0 ? "bg-white" : "bg-[#F8F9FA]"}>
                      <td className="p-4 font-medium text-foreground align-top">{row.feature}</td>
                      <td className="p-4 text-foreground align-top">{row.shikara}</td>
                      <td className="p-4 text-muted-foreground align-top">{row.houseboat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Price guide */}
      <section className="py-20" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Alleppey Shikara Price Guide</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
                Simple Hourly <span className="text-gradient-gold">Pricing</span>
              </h2>
              <div className="divider-gold mt-6 mb-6" />
              <div className="space-y-3">
                {priceGuide.map((tier) => (
                  <div key={tier.duration} className="flex items-center justify-between p-4 rounded-xl bg-white shadow-luxury border border-border">
                    <span className="flex items-center gap-3 text-foreground font-medium">
                      <Clock size={18} className="text-gold" /> {tier.duration}
                    </span>
                    <span className="flex items-center font-display font-bold text-lg text-gold">
                      <IndianRupee size={16} className="text-gold" /> {tier.price.replace("₹", "")}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground text-sm mt-4">
                All prices are per boat for up to 7 guests. A ₹500/hour advance confirms the booking; the balance is paid after the ride.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white shadow-luxury border border-border">
              <h3 className="font-display font-bold text-xl mb-6 heading-premium" style={{ color: "#1B4D3E" }}>
                Why guests pick our Shikara
              </h3>
              <ul className="space-y-4">
                {shikaraWins.map((win) => (
                  <li key={win} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={14} className="text-gold" />
                    </span>
                    <span className="text-muted-foreground text-sm leading-relaxed">{win}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 p-4 rounded-xl bg-[#F8F9FA] border border-border">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">When a houseboat makes sense:</strong> if you want to spend a whole night on the water with meals cooked on board, an overnight houseboat is a lovely experience. For seeing the real villages in a few hours — at a fraction of the cost — a private Shikara wins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4 heading-premium">
            Still <span className="text-gradient-gold">Deciding</span>?
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Read our detailed comparison of the Alleppey backwater experiences, or just tell us your date and group size on WhatsApp — we'll recommend the right boat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/blog/shikara-vs-houseboat-alleppey"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors border-2"
              style={{ borderColor: "#1B4D3E", color: "#1B4D3E" }}
            >
              Detailed Comparison Article <ArrowRight size={18} />
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors border-2"
              style={{ borderColor: "#1B4D3E", color: "#1B4D3E" }}
            >
              Browse Packages <Anchor size={18} />
            </Link>
          </div>
        </div>
      </section>
    </LandingShell>
  );
}
