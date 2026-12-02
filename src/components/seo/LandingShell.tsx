import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { breadcrumb, setJsonLd } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/BookingModal";
import { RouteHead } from "@/components/layout/RouteHead";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/businessInfo";
import { Layout } from "@/components/layout/Layout";

interface LandingShellProps {
  /** Page-specific <title> and meta description */
  metaTitle: string;
  metaDescription: string;
  /** Gold uppercase eyebrow above the H1 */
  eyebrow: string;
  /** Main heading (H1) with target keyword */
  h1: ReactNode;
  /** Intro paragraph under the H1 */
  intro: string;
  heroImage: string;
  heroImageFallback?: string;
  heroImageAlt: string;
  children: ReactNode;
  /** Package preselected in the booking modal CTA */
  preSelectedPackage?: string;
}

export function LandingShell({
  metaTitle,
  metaDescription,
  eyebrow,
  h1,
  intro,
  heroImage,
  heroImageFallback,
  heroImageAlt,
  children,
  preSelectedPackage,
}: LandingShellProps) {
  const { pathname } = useLocation();
  const crumbName = eyebrow;
  useEffect(
    () =>
      setJsonLd("landing-breadcrumb", {
        "@context": "https://schema.org",
        ...breadcrumb([
          { name: "Home", path: "/" },
          { name: crumbName, path: pathname },
        ]),
      }),
    [pathname, crumbName],
  );
  return (
    <Layout>
      <RouteHead title={metaTitle} description={metaDescription} />

      {/* Hero */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">{eyebrow}</p>
              <h1 className="text-3xl md:text-5xl font-display font-bold leading-tight mb-6 heading-display" style={{ color: "#1B4D3E" }}>
                {h1}
              </h1>
              <p className="text-lg mb-8 body-refined max-w-xl" style={{ color: "#333333" }}>
                {intro}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <BookingModal
                  preSelectedPackage={preSelectedPackage}
                  trigger={
                    <Button size="lg" className="bg-gold hover:bg-gold-light text-jet-black font-semibold text-lg px-8 btn-gold-glow">
                      Book Your Journey
                    </Button>
                  }
                />
                <Button asChild size="lg" variant="dark" className="font-semibold text-lg px-8 group">
                  <Link to="/packages" className="flex items-center gap-2">
                    View Packages <ArrowRight size={18} className="arrow-slide" />
                  </Link>
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-gold fill-gold" /> 5.0 on Google ({BUSINESS_INFO.stats.googleReviewCount}+ reviews)
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-gold" /> {BUSINESS_INFO.phoneFormatted}
                </span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-luxury">
              <picture className="block">
                {heroImageFallback && <source srcSet={heroImage} type="image/webp" />}
                <img
                  src={heroImageFallback ?? heroImage}
                  alt={heroImageAlt}
                  width={864}
                  height={576}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover aspect-[3/2]"
                />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* Body sections */}
      {children}

      {/* CTA */}
      <section className="py-20" style={{ backgroundColor: "#1B4D3E" }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 heading-premium">
            Ready to <span style={{ color: "#C5A059" }}>Book Your Boat</span>?
          </h2>
          <p className="text-white/80 mb-2 max-w-2xl mx-auto body-refined">
            ₹1,000 per hour for up to 7 guests. A ₹500/hour advance confirms your booking — the balance is paid after the ride.
          </p>
          <p className="text-white/60 text-sm mb-8 flex items-center justify-center gap-2">
            <MapPin size={16} style={{ color: "#C5A059" }} />
            Starting point: {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city}
          </p>
          <BookingModal
            preSelectedPackage={preSelectedPackage}
            trigger={
              <Button size="lg" className="bg-gold hover:bg-gold-light text-jet-black font-semibold text-lg px-10">
                Book via WhatsApp
              </Button>
            }
          />
        </div>
      </section>
    </Layout>
  );
}
