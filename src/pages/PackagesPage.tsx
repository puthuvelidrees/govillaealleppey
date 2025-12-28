import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Users, Check, Star, Utensils, Camera, Anchor, Shield, LifeBuoy } from "lucide-react";

// Import actual tour images
import tourShikara from "@/assets/tour-shikara.jpg";
import tourBackwaters from "@/assets/tour-backwaters.jpg";
import tourSunset from "@/assets/tour-sunset.jpg";
import tourEaglePoint from "@/assets/tour-eagle-point.jpg";
import tourHappyGroup from "@/assets/tour-happy-group.jpg";

const packages = [
  {
    id: 1,
    name: "2-Hour Shikara Experience",
    duration: "2 Hours",
    price: "₹1,500",
    priceNote: "per boat (up to 4 guests)",
    description: "A perfect introduction to the serene backwaters of Alleppey. Glide through narrow canals and witness local village life.",
    highlights: [
      "Traditional Shikara boat ride",
      "Scenic canal views",
      "Photo opportunities",
      "Knowledgeable local guide",
      "Safety equipment & lifejackets",
    ],
    image: tourShikara,
    popular: false,
  },
  {
    id: 2,
    name: "Half Day Village Tour",
    duration: "4 Hours",
    price: "₹2,500",
    priceNote: "per boat (up to 4 guests)",
    description: "Explore the authentic rural life of Kerala. Visit local villages, see coir-making, and interact with friendly villagers.",
    highlights: [
      "Extended backwater cruise",
      "Village visits & cultural immersion",
      "Coir-making demonstration",
      "Refreshments included",
      "Experienced local guide",
      "Safety equipment & lifejackets",
    ],
    image: tourBackwaters,
    popular: true,
  },
  {
    id: 3,
    name: "Sunset Cruise",
    duration: "3 Hours",
    price: "₹2,000",
    priceNote: "per boat (up to 4 guests)",
    description: "Experience the magical golden hour on the backwaters. Watch the sky transform as the sun sets over the palm-fringed waterways.",
    highlights: [
      "Golden hour photography",
      "Peaceful evening cruise",
      "Stunning sunset views",
      "Light snacks included",
      "Safety equipment & lifejackets",
    ],
    image: tourSunset,
    popular: false,
  },
  {
    id: 4,
    name: "Full Day Backwater Adventure",
    duration: "8 Hours",
    price: "₹4,500",
    priceNote: "per boat (up to 4 guests)",
    description: "The ultimate backwater experience. A full day of exploration including lunch at a local restaurant with authentic Kerala cuisine.",
    highlights: [
      "Comprehensive backwater exploration",
      "Traditional Kerala lunch",
      "Multiple village visits",
      "Bird watching opportunities",
      "Flexible itinerary",
      "Karimeen (Pearl Spot) fish lunch option",
      "Safety equipment & lifejackets",
    ],
    image: tourEaglePoint,
    popular: true,
  },
  {
    id: 5,
    name: "Sunrise Photography Tour",
    duration: "3 Hours",
    price: "₹2,200",
    priceNote: "per boat (up to 4 guests)",
    description: "For early birds and photography enthusiasts. Capture the misty mornings and serene waters as the sun rises over Alleppey.",
    highlights: [
      "Early morning departure",
      "Best light for photography",
      "Peaceful morning ambiance",
      "Tea/coffee included",
      "Photography tips from guide",
      "Safety equipment & lifejackets",
    ],
    image: tourHappyGroup,
    popular: false,
  },
];

export default function PackagesPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-32 bg-emerald-dark">
        <div className="absolute inset-0 opacity-20">
          <img
            src={tourBackwaters}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
            Our Packages
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Choose Your <span className="text-gold">Journey</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From quick escapes to full-day adventures, find the perfect package for your backwater experience.
          </p>
        </div>
      </section>

      {/* Safety Banner */}
      <section className="py-6 bg-primary/10 border-y border-primary/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center md:text-left">
            <div className="flex items-center gap-2">
              <Shield className="text-primary" size={24} />
              <span className="font-display font-semibold text-foreground">Your Safety is Our Priority</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <LifeBuoy size={16} className="text-primary" />
                Lifejackets for all
              </span>
              <span className="hidden md:inline text-muted-foreground/50">•</span>
              <span>Trained safety guides</span>
              <span className="hidden md:inline text-muted-foreground/50">•</span>
              <span>Alcohol-free boats</span>
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-3 italic">
            "We ensure every guest returns home safely"
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {packages.map((pkg, index) => (
              <Card
                key={pkg.id}
                className={`overflow-hidden border-0 shadow-luxury ${
                  index % 2 === 0 ? "" : "lg:flex-row-reverse"
                }`}
              >
                <div className="grid lg:grid-cols-2">
                  <div className={`relative ${index % 2 !== 0 ? "lg:order-2" : ""}`}>
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="w-full h-72 lg:h-full object-cover"
                    />
                    {pkg.popular && (
                      <div className="absolute top-4 left-4 bg-gold text-emerald-dark px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                        <Star size={14} className="fill-current" />
                        Most Popular
                      </div>
                    )}
                  </div>
                  <div className={`p-8 lg:p-12 ${index % 2 !== 0 ? "lg:order-1" : ""}`}>
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <span className="inline-flex items-center gap-1 text-muted-foreground text-sm">
                        <Clock size={16} />
                        {pkg.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 text-muted-foreground text-sm">
                        <Users size={16} />
                        Up to 4 guests
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                      {pkg.name}
                    </h2>
                    <p className="text-muted-foreground mb-6">{pkg.description}</p>
                    
                    <div className="mb-8">
                      <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-3">
                        What's Included
                      </h4>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {pkg.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm">
                            <Check size={16} className="text-primary flex-shrink-0" />
                            <span className="text-muted-foreground">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-border">
                      <div>
                        <p className="text-3xl font-display font-bold text-primary">
                          {pkg.price}
                        </p>
                        <p className="text-sm text-muted-foreground">{pkg.priceNote}</p>
                      </div>
                      <Button
                        asChild
                        size="lg"
                        className="bg-primary hover:bg-primary/90"
                      >
                        <a
                          href={`https://wa.me/919995519860?text=Hello! I'm interested in the ${pkg.name} package (${pkg.price}).`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Book via WhatsApp
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Enhance Your Experience
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Optional <span className="text-primary">Add-ons</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Utensils,
                title: "Kerala Lunch",
                description: "Traditional Kerala meals with Karimeen (Pearl Spot) fish",
                price: "₹500/person",
              },
              {
                icon: Camera,
                title: "Photography Pack",
                description: "Professional photo spots guide & tripod support",
                price: "₹300",
              },
              {
                icon: Anchor,
                title: "Extended Tour",
                description: "Add extra hour to any package",
                price: "₹400/hour",
              },
            ].map((addon, index) => (
              <Card key={index} className="p-6 text-center border-0 shadow-lg">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <addon.icon className="text-primary" size={28} />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {addon.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {addon.description}
                </p>
                <p className="text-primary font-semibold">{addon.price}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Need a Custom Package?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            We can create personalized tours based on your preferences, group size, and schedule.
          </p>
          <a
            href="https://wa.me/919995519860?text=Hello! I'd like to inquire about a custom tour package."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-emerald-dark font-semibold px-8 py-4 rounded-lg transition-colors"
          >
            Contact Us on WhatsApp
          </a>
        </div>
      </section>
    </Layout>
  );
}
