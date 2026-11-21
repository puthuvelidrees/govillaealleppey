import { Link } from "react-router-dom";
import { foreignEquivalent } from "@/lib/currency";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Users, Check, Star, Utensils, Camera, Zap } from "lucide-react";
import { BookingModal } from "@/components/BookingModal";
import { PackageAdvisor } from "@/components/packages/PackageAdvisor";
import { packages } from "@/data/packages";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { ImageWithSkeleton } from "@/components/ui/image-skeleton";
import { ParallaxHero } from "@/components/ui/parallax";
import { useWebMCP } from "use-webmcp-tool";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";

// Import actual tour images
const tourBackwaters = "/images/tour-backwaters.webp";


export default function PackagesPage() {
  useWebMCP({
    name: "list_visible_tours",
    description: "Read the tour packages shown on the current Packages page, including prices, durations, guest limits and inclusions; does not check availability.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, untrustedContentHint: true },
    execute: () => runWebMCPTool("list_visible_tours", () =>
      packages.map((tour) => `${tour.slug}: ${tour.name}; ${tour.duration}; ${tour.price} per boat; ${tour.minGuests}–${tour.maxGuests} guests. Includes: ${tour.highlights.join(", ")}.`).join("\n")
    ),
  });
  return (
    <Layout>
      {/* Hero with Parallax */}
      <ParallaxHero imageSrc={tourBackwaters} speed={0.3} overlayOpacity={0.4} minHeight="py-12 sm:py-16">
        <ScrollReveal className="container mx-auto px-4 text-center relative">
          <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
            Alleppey Shikara Boat Tour Packages
          </p>
          <h1 className="heading-display text-3xl sm:text-5xl font-bold text-primary-foreground mb-4">
            Best <span className="text-gradient-gold">Kuttanadu Backwater Cruises</span>
          </h1>
          <p className="body-refined text-white/80 text-lg max-w-2xl mx-auto">
            From 1-hour Alleppey Shikara rides to 3-hour backwater tours with our unique foldable roof boat.
          </p>
          <div className="divider-gold mx-auto mt-8" />
        </ScrollReveal>
      </ParallaxHero>
      <PackageAdvisor />
      {/* Packages Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {packages.map((pkg, index) => (
              <ScrollReveal key={pkg.id} animation={index % 2 === 0 ? "slideLeft" : "slideRight"} delay={0.1}>
                <Card
                  className={`overflow-hidden border-0 shadow-luxury card-glass-premium glass-card ${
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
                          Recommended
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
                      <Link to={`/packages/${pkg.slug}`} className="hover:text-gold transition-colors">
                        <h2 className="heading-premium text-2xl md:text-3xl mb-4">
                          {pkg.name}
                        </h2>
                      </Link>
                      {"valueOffer" in pkg && pkg.valueOffer && (
                        <div className="flex items-start gap-3 bg-gold/10 border border-gold/30 rounded-xl px-4 py-3 mb-6">
                          <Zap size={18} className="text-gold shrink-0 mt-0.5" />
                          <p className="text-sm font-semibold text-foreground">{pkg.valueOffer}</p>
                        </div>
                      )}
                      <p className="body-refined text-muted-foreground mb-6">{pkg.description}</p>
                      
                      <div className="mb-8">
                        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-3">
                          What's Included
                        </h3>
                        <ul className="grid sm:grid-cols-2 gap-2">
                          {pkg.highlights.map((highlight, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm">
                              <Check size={16} className="text-primary flex-shrink-0" />
                              <span className="text-muted-foreground">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-gold/20">
                        <div>
                          <p className="text-3xl font-display font-bold text-gradient-gold">
                            {pkg.price}
                          </p>
                          <p className="text-sm body-refined text-muted-foreground">{pkg.priceNote}{foreignEquivalent(pkg.price) ? ` · ${foreignEquivalent(pkg.price)}` : ""}</p>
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
      <section className="py-24 relative" style={{ backgroundColor: '#F8F9FA' }}>
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
                Enhance Your Experience
              </p>
              <h2 className="heading-display text-3xl md:text-4xl mb-4">
                Optional <span className="text-gradient-gold">Add-ons</span>
              </h2>
              <div className="divider-gold mx-auto" />
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid gap-8 md:grid-cols-2 max-w-3xl mx-auto">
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
            ].map((addon, index) => (
              <StaggerItem key={index}>
                <Card className="p-6 text-center border-0 shadow-luxury card-glass-premium glass-card h-full border-gradient-gold">
                  <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 icon-hover-scale">
                    <addon.icon className="text-gold" size={28} />
                  </div>
                  <h3 className="heading-premium text-lg mb-2">
                    {addon.title}
                  </h3>
                  <p className="body-refined text-muted-foreground text-sm mb-4">
                    {addon.description}
                  </p>
                  <p className="text-gradient-gold font-semibold">{addon.price}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white relative overflow-hidden">
        <ScrollReveal className="container mx-auto px-4 text-center relative z-10">
          <h2 className="heading-display text-3xl md:text-4xl mb-6" style={{ color: '#1B4D3E' }}>
            Need a Custom Package?
          </h2>
          <p className="body-refined text-[#333333] text-lg mb-8 max-w-2xl mx-auto">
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
