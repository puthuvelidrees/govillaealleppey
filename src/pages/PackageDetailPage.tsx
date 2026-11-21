import { useParams, Link, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Users, Check, Star, ArrowLeft, MapPin, Shield } from "lucide-react";
import { BookingModal } from "@/components/BookingModal";
import { packages } from "@/data/packages";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ImageWithSkeleton } from "@/components/ui/image-skeleton";
import { ParallaxHero } from "@/components/ui/parallax";
import { BUSINESS_INFO } from "@/lib/businessInfo";
import { breadcrumb, setJsonLd, SITE, BUSINESS_ID } from "@/lib/schema";

export default function PackageDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pkg = packages.find((p) => p.slug === slug);

  // Set dynamic meta tags
  useEffect(() => {
    if (!pkg) return;

    document.title = pkg.metaTitle;

    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", pkg.metaDescription);
    setMeta("og:title", pkg.metaTitle, "property");
    setMeta("og:description", pkg.metaDescription, "property");
    setMeta("og:type", "product", "property");
    setMeta("og:url", `https://govillagealleppey.com/packages/${pkg.slug}`, "property");

    // JSON-LD: Service + Offer (price from the central package catalog) and breadcrumbs
    const url = `${SITE}/packages/${pkg.slug}`;
    const removeJsonLd = setJsonLd("package", {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${url}#service`,
          name: pkg.name,
          serviceType: "Private Shikara boat tour",
          description: pkg.metaDescription,
          image: pkg.image.startsWith("http") ? pkg.image : `${SITE}${pkg.image}`,
          url,
          areaServed: "Alappuzha, Kerala, India",
          provider: { "@id": BUSINESS_ID },
          offers: {
            "@type": "Offer",
            price: pkg.price.replace(/[₹,]/g, ""),
            priceCurrency: "INR",
            url,
            description: `Price per private boat, ${pkg.duration}, up to ${pkg.maxGuests} guests`,
          },
        },
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "Packages", path: "/packages" },
          { name: pkg.name, path: `/packages/${pkg.slug}` },
        ]),
      ],
    });

    return () => {
      document.title = "GoVillage Alleppey - Best Shikara Boat Tours";
      removeJsonLd();
    };
  }, [pkg]);

  if (!pkg) {
    return <Navigate to="/packages" replace />;
  }

  // Get other packages for "You may also like"
  const otherPackages = packages.filter((p) => p.id !== pkg.id).slice(0, 3);

  return (
    <Layout>
      {/* Hero */}
      <ParallaxHero imageSrc={pkg.image} speed={0.3} overlayOpacity={0.5}>
        <ScrollReveal className="container mx-auto px-4 text-center relative">
          {pkg.popular && (
            <div className="inline-flex items-center gap-1 bg-gold text-emerald-dark px-4 py-1 rounded-full text-sm font-semibold mb-6">
              <Star size={14} className="fill-current" />
              Recommended
            </div>
          )}
          <h1 className="heading-display text-white text-4xl md:text-5xl lg:text-6xl mb-4">
            {pkg.name}
          </h1>
          <div className="flex items-center justify-center gap-6 text-white/80 mb-6">
            <span className="inline-flex items-center gap-2">
              <Clock size={18} />
              {pkg.duration}
            </span>
            <span className="inline-flex items-center gap-2">
              <Users size={18} />
              {pkg.minGuests}-{pkg.maxGuests} guests
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={18} />
              Alleppey, Kerala
            </span>
          </div>
          <p className="text-3xl font-display font-bold text-gradient-gold">
            {pkg.price}
          </p>
          <p className="text-white/70 text-sm mt-1">{pkg.priceNote}</p>
          <div className="divider-gold mx-auto mt-8" />
        </ScrollReveal>
      </ParallaxHero>

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/packages" className="hover:text-primary transition-colors">Packages</Link>
          <span>/</span>
          <span className="text-foreground">{pkg.name}</span>
        </nav>
      </div>

      {/* Main Content */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left: Details */}
            <div className="lg:col-span-2 space-y-10">
              <ScrollReveal>
                <h2 className="heading-premium text-2xl md:text-3xl mb-4">About This Tour</h2>
                <p className="body-refined text-muted-foreground text-lg leading-relaxed">
                  {pkg.longDescription}
                </p>
              </ScrollReveal>

              <ScrollReveal>
                <h3 className="heading-premium text-xl md:text-2xl mb-6">What's Included</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {pkg.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border">
                      <Check size={20} className="text-gold flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{highlight}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="flex items-start gap-3 p-6 rounded-lg bg-gold/5 border border-gold/20">
                  <Shield size={24} className="text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Safety First</h3>
                    <p className="text-muted-foreground text-sm">
                      All tours include lifejackets and safety equipment. Our experienced boatmen are certified and trained in water safety. We maintain the highest safety standards for a worry-free experience.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Sticky Booking Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card className="p-6 border-0 shadow-luxury glass-card">
                  <div className="text-center mb-6">
                    <p className="text-4xl font-display font-bold text-gradient-gold">{pkg.price}</p>
                    <p className="text-sm text-muted-foreground mt-1">{pkg.priceNote}</p>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{pkg.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Group Size</span>
                      <span className="font-medium">{pkg.minGuests}-{pkg.maxGuests} guests</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-medium">Alleppey, Kerala</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Availability</span>
                      <span className="font-medium text-green-600">Daily</span>
                    </div>
                  </div>

                  <BookingModal
                    trigger={
                      <Button variant="gold" size="lg" className="w-full font-semibold text-base">
                        Book Now
                      </Button>
                    }
                    preSelectedPackage={pkg.name}
                  />

                  <p className="text-center text-xs text-muted-foreground mt-4">
                    Free cancellation • Instant confirmation
                  </p>
                </Card>

                <div className="mt-4 text-center">
                  <Link
                    to="/packages"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ArrowLeft size={16} />
                    View All Packages
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Packages */}
      <section className="py-20" style={{ backgroundColor: '#F8F9FA' }}>
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-12">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Explore More
            </p>
            <h2 className="heading-display text-3xl md:text-4xl">
              You May Also <span className="text-gradient-gold">Like</span>
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {otherPackages.map((other) => (
              <ScrollReveal key={other.id}>
                <Link to={`/packages/${other.slug}`}>
                  <Card className="overflow-hidden border-0 shadow-luxury glass-card group cursor-pointer h-full">
                    <div className="relative overflow-hidden">
                      <ImageWithSkeleton
                        src={other.image}
                        alt={other.name}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                        containerClassName="w-full h-48"
                      />
                      {other.popular && (
                        <div className="absolute top-3 left-3 bg-gold text-emerald-dark px-3 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1">
                          <Star size={12} className="fill-current" />
                          Popular
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                        <span className="inline-flex items-center gap-1"><Clock size={12} />{other.duration}</span>
                        <span className="inline-flex items-center gap-1"><Users size={12} />{other.minGuests}-{other.maxGuests}</span>
                      </div>
                      <h3 className="heading-premium text-lg mb-2 group-hover:text-gold transition-colors">{other.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{other.description}</p>
                      <p className="text-gradient-gold font-bold text-lg">{other.price}</p>
                    </div>
                  </Card>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}