import { LandingShell } from "@/components/seo/LandingShell";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Link } from "react-router-dom";
import { ArrowRight, Bird, Camera, CloudSun, Coffee, Clock, LifeBuoy } from "lucide-react";

const highlights = [
  { icon: CloudSun, title: "Misty morning waters", text: "Watch the first light burn off the mist over calm, mirror-like Kuttanadu canals — the most beautiful hour on the backwaters." },
  { icon: Bird, title: "Bird watching hour", text: "Kingfishers, herons, cormorants and brahminy kites are most active at dawn, before boat traffic disturbs the banks." },
  { icon: Camera, title: "Best photography light", text: "Soft golden light and glassy reflections — every frame looks professional. Photography tips included from your local guide." },
  { icon: Coffee, title: "Tea & coffee on board", text: "Warm up with complimentary tea or coffee while you glide through the narrow village canals." },
  { icon: Clock, title: "Cooler, quieter hours", text: "Mornings are 5–7°C cooler than midday — comfortable even in summer, and the canals are at their calmest." },
  { icon: LifeBuoy, title: "Safety first", text: "Lifejackets for every guest, an experienced local guide, and our unique foldable roof for sudden light showers." },
];

const pricing = [
  { duration: "1 Hour", price: "₹1,000", note: "Quick sunrise canal loop" },
  { duration: "2 Hours", price: "₹2,000", note: "Deeper into the village canals" },
  { duration: "3 Hours", price: "₹3,000", note: "Full sunrise tour with tea/coffee stop" },
];

const itinerary = [
  { time: "6:00 AM", text: "Board your private Shikara near Raja Tea Shop, Pallathuruthy. Tea or coffee served as you set off." },
  { time: "6:00 – 7:30 AM", text: "Glide through narrow village canals in morning mist — bird watching and photography at Eagle Point." },
  { time: "7:30 – 8:30 AM", text: "Paddy fields and village waking up: coir workers, children heading to school, fishermen hauling nets." },
  { time: "8:30 – 9:00 AM", text: "Return along the wider backwaters as the mist clears. Disembark near the starting point." },
];

const faqs = [
  { q: "What time does the sunrise Shikara ride start?", a: "The sunrise tour departs at 6:00 AM sharp — the mist and bird activity peak in the first two hours after sunrise." },
  { q: "What should I bring on a sunrise ride?", a: "Light warm layer for the early hour, camera, sunscreen and sunglasses. We provide lifejackets and tea or coffee on board." },
  { q: "Is it safe for children and elderly guests?", a: "Yes. The boat is stable, lifejackets are provided for all ages, and the early canals are calm with almost no other boat traffic." },
];

export default function SunriseLandingPage() {
  return (
    <LandingShell
      metaTitle="Alleppey Sunrise Shikara Ride | Misty Morning Kuttanadu Cruise – GoVillage"
      metaDescription="Book an Alleppey sunrise Shikara ride at 6:00 AM. Misty Kuttanadu canals, bird watching & golden-hour photography on our foldable-roof boat. From ₹1,000/hour, up to 7 guests."
      eyebrow="Sunrise Shikara Ride"
      h1={<>Alleppey Sunrise Shikara Ride — Misty Morning <span style={{ color: "#C5A059" }}>Kuttanadu Cruise</span></>}
      intro="Start your day the way Kuttanadu wakes up: mist floating over glassy canals, kingfishers diving for breakfast, and villages stirring to life along the banks. Our foldable-roof Shikara leaves at 6:00 AM — the quietest, most beautiful hour on the Alleppey backwaters."
      heroImage="/images/tour-happy-group.webp"
      heroImageAlt="Guests on an early morning sunrise Shikara ride through Kuttanadu canals, Alleppey"
      preSelectedPackage="Sunrise Photography Tour Alleppey"
    >
      {/* Why sunrise */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Why Sunrise</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              The Backwaters at Their <span className="text-gradient-gold">Most Magical</span>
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
              Sunrise Ride <span className="text-gradient-gold">Prices</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">One private boat for your group — up to 7 guests. ₹1,000 per hour.</p>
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

      {/* Itinerary */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Your Morning</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground heading-premium">
              Typical <span className="text-gradient-gold">3-Hour Itinerary</span>
            </h2>
            <div className="divider-gold mt-6 mb-4 mx-auto" />
          </div>
          <div className="space-y-6">
            {itinerary.map((step) => (
              <div key={step.time} className="flex gap-6 items-start">
                <span className="font-display font-bold text-gold text-lg w-28 flex-shrink-0">{step.time}</span>
                <p className="text-muted-foreground leading-relaxed pt-1">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + links */}
      <section className="py-20" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8 heading-premium text-center">
            Sunrise Ride <span className="text-gradient-gold">FAQs</span>
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-6 rounded-xl bg-white shadow-luxury border border-border">
                <h3 className="font-display font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4 text-sm">
              Not an early riser? See our{" "}
              <Link to="/alleppey-sunset-boat-cruise" className="text-primary font-medium underline underline-offset-4">
                Alleppey sunset boat cruise
              </Link>{" "}
              or browse all{" "}
              <Link to="/packages" className="text-primary font-medium underline underline-offset-4">
                Shikara boat packages
              </Link>
              .
            </p>
            <Link to="/blog/best-time-to-visit-alleppey-backwaters" className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:text-gold transition-colors">
              When is the best time to visit Alleppey? <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </LandingShell>
  );
}
