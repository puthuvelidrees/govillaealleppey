import { priceForHours } from "@/data/packages";
import { LandingShell } from "@/components/seo/LandingShell";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Link } from "react-router-dom";
import { ArrowRight, Camera, Heart, MoonStar, Cookie, Users, Clock } from "lucide-react";

const highlights = [
  { icon: MoonStar, title: "Golden hour on the water", text: "Depart at 4:30 or 5:00 PM and watch the sky turn orange, pink and violet — perfectly mirrored on calm Kuttanadu waters." },
  { icon: Camera, title: "Sunset photography", text: "Silhouetted coconut palms, fishermen casting nets at dusk, and reflections that need no filter. Your guide knows the best vantage points." },
  { icon: Heart, title: "Made for couples", text: "A private boat for just the two of you — the most romantic way to end a day in Alleppey. Minimum 2 guests." },
  { icon: Cookie, title: "Light snacks included", text: "Evening snacks served on board while you drift past the village banks as the light fades." },
  { icon: Users, title: "Perfect for families too", text: "Up to 7 guests on one private boat. Lifejackets for all ages and a calm, sheltered route." },
  { icon: Clock, title: "Just 1.5 hours", text: "A short, sweet cruise that fits any itinerary — ₹1,500 per boat, or extend it for ₹1,000 per extra hour." },
];

const pricing = [
  { duration: "1.5 Hours", price: priceForHours(1.5), note: "Classic golden-hour cruise with snacks" },
  { duration: "2.5 Hours", price: priceForHours(2.5), note: "Sunset plus village canals before dusk" },
  { duration: "3 Hours", price: priceForHours(3), note: "Full evening cruise ending at sunset" },
];

const faqs = [
  { q: "What time should we start the sunset cruise?", a: "We recommend the 5:00 PM departure for the best sunset, or 4:30 PM if you'd like more time on the canals before golden hour." },
  { q: "What if it rains in the evening?", a: "Our foldable roof keeps you dry in light showers. For heavy rain we reschedule your cruise at no extra cost." },
  { q: "How many guests can join?", a: "Up to 7 guests per boat at ₹1,500 for the 1.5-hour cruise — a minimum of 2 guests applies." },
];

export default function SunsetLandingPage() {
  return (
    <LandingShell
      metaTitle="Sunset Boat Ride in Alleppey | Golden Hour Kuttanadu Cruise – GoVillage"
      metaDescription="Book a private sunset boat ride in Alleppey. Golden-hour cruise on Kuttanadu backwaters with light snacks on our foldable-roof Shikara. ₹1,500 per boat, up to 7 guests."
      eyebrow="Sunset Boat Cruise"
      h1={<>Sunset Boat Ride in Alleppey — <span style={{ color: "#C5A059" }}>Golden Hour</span> Kuttanadu Cruise</>}
      intro="Watch the sun melt into the Kuttanadu backwaters from a private foldable-roof Shikara. A 1.5-hour golden-hour cruise with light snacks, glowing skies and mirrored canals — the most photogenic hour in Alleppey."
      heroImage="/images/tour-sunset.webp"
      heroImageAlt="Golden sunset over Alleppey backwaters from a private Shikara boat"
      preSelectedPackage="Sunset Boat Ride Alleppey"
    >
      {/* Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Why Sunset</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Alleppey's <span className="text-gradient-gold">Golden Hour</span>, Privately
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
              Sunset Cruise <span className="text-gradient-gold">Prices</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">One private boat for your group. Departures at 4:30 PM and 5:00 PM.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {pricing.map((tier) => (
              <div key={tier.duration} className="p-8 rounded-2xl bg-white shadow-luxury text-center border border-border">
                <p className="text-sm font-medium text-muted-foreground mb-2">{tier.duration}</p>
                <p className="text-3xl font-display font-bold text-gold mb-2">{tier.price}</p>
                <p className="text-xs text-muted-foreground mb-1">per boat (up to 7 guests)</p>
                <p className="text-sm text-foreground mt-3">{tier.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + links */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8 heading-premium text-center">
            Sunset Cruise <span className="text-gradient-gold">FAQs</span>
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
              Prefer mornings? See our{" "}
              <Link to="/alleppey-sunrise-shikara-ride" className="text-primary font-medium underline underline-offset-4">
                Alleppey sunrise Shikara ride
              </Link>{" "}
              or our{" "}
              <Link to="/kuttanadu-narrow-canal-village-tour" className="text-primary font-medium underline underline-offset-4">
                Kuttanadu narrow canal village tour
              </Link>
              .
            </p>
            <Link to="/blog/alleppey-sunset-cruise-guide" className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:text-gold transition-colors">
              Read our Alleppey sunset cruise guide <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </LandingShell>
  );
}
