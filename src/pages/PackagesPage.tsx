import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Users, Check, Star, Utensils, Camera, Anchor } from "lucide-react";
import { BookingModal } from "@/components/BookingModal";
import { packages } from "@/data/packages";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { ImageWithSkeleton } from "@/components/ui/image-skeleton";
import { ParallaxHero } from "@/components/ui/parallax";

// Import actual tour images
import tourBackwaters from "@/assets/tour-backwaters.jpg";


export default function PackagesPage() {
  return (
    <Layout>
      {/* Hero with Parallax */}
      <ParallaxHero imageSrc={tourBackwaters} speed={0.3} overlayOpacity={0.4}>
        <ScrollReveal className="container mx-auto px-4 text-center">
          <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
            Our Packages
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Choose Your <span className="text-gold">Journey</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From quick escapes to full-day adventures, find the perfect package for your backwater experience.
          </p>
        </ScrollReveal>
      </ParallaxHero>
      {/* Packages Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {packages.map((pkg, index) => (
              <ScrollReveal key={pkg.id} animation={index % 2 === 0 ? "slideLeft" : "slideRight"} delay={0.1}>
                <Card
                  className={`overflow-hidden border-0 shadow-luxury card-premium ${
                    index % 2 === 0 ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="grid lg:grid-cols-2">
                    <div className={`group relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:ring-2 hover:ring-[#B78628]/50 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)] ${index % 2 !== 0 ? "lg:order-2" : ""}`}>
                      <ImageWithSkeleton
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-72 lg:h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                        containerClassName="w-full h-72 lg:h-full"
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
                          {pkg.minGuests === pkg.maxGuests 
                            ? `${pkg.maxGuests} guests` 
                            : `${pkg.minGuests}-${pkg.maxGuests} guests`}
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
                        <BookingModal
                          trigger={
                            <Button
                              size="lg"
                              variant="gold"
                              className="font-semibold"
                            >
                              Book Now
                            </Button>
                          }
                          preSelectedPackage={pkg.name}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
                Enhance Your Experience
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Optional <span className="text-primary">Add-ons</span>
              </h2>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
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
              <StaggerItem key={index}>
                <Card className="p-6 text-center border-0 shadow-lg card-premium h-full">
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
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <ScrollReveal className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Need a Custom Package?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            We can create personalized tours based on your preferences, group size, and schedule.
          </p>
          <BookingModal
            trigger={
              <button className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-jet-black font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_8px_24px_hsl(39,70%,44%,0.35)] active:scale-[0.98]">
                Contact Us on WhatsApp
              </button>
            }
          />
        </ScrollReveal>
      </section>
    </Layout>
  );
}
