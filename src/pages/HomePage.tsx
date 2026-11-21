import { ladderSummary, MAX_PASSENGERS } from "@/data/packages";
import { useEffect } from "react";
import { LifeBuoy, ShieldCheck, Umbrella, Waves } from "lucide-react";
import GoogleReviewsWidget from "@/components/home/GoogleReviewsWidget";
import { useLocation } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Star,
  Clock,
  Users,
  Anchor,
  MapPin,
  ArrowRight,
  Shield,
  Heart,
  Route,
  MapPinned,
  HelpCircle,
  Sun,
  Utensils,
  CloudRain,
  Baby,
  Calendar,
  Snowflake,
  UtensilsCrossed,
  Sailboat,
  ExternalLink,
  Zap,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { BookingModal } from "@/components/BookingModal";
import { homePackages } from "@/data/packages";
import WaveDivider from "@/components/ui/WaveDivider";
import { HeroContentSection } from "@/components/home/HeroContentSection";
import { HeroBookingBar } from "@/components/home/HeroBookingBar";
import { RouteHighlights } from "@/components/home/RouteHighlights";
import { StorySection } from "@/components/home/StorySection";
import { TravelerSeasons } from "@/components/home/TravelerSeasons";
import { HouseboatHook } from "@/components/home/HouseboatHook";
import { foreignEquivalent } from "@/lib/currency";
import { RouteBlueprints } from "@/components/home/RouteBlueprints";
import { CuratedJourneys } from "@/components/home/CuratedJourneys";
import { KeralaFood } from "@/components/home/KeralaFood";
import { TransparentRates } from "@/components/home/TransparentRates";
import { ExperienceGrid } from "@/components/home/ExperienceGrid";
import { EditorialGallery } from "@/components/home/EditorialGallery";
import { HeroVideo } from "@/components/home/HeroVideo";
import { GuestMomentsVideos } from "@/components/home/GuestMomentsVideos";

import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { ImageWithSkeleton } from "@/components/ui/image-skeleton";
import { ParallaxSection, ParallaxImage, FloatingElement } from "@/components/ui/parallax";
import { BUSINESS_INFO, getFullAddress } from "@/lib/businessInfo";

// Use direct paths from public folder (WebP format for faster loading)
const tourFamilyBoat = "/images/tour-family-boat.webp";
const tourSunsetBaby = "/images/tour-sunset-baby.webp";
const tourEaglePoint = "/images/tour-eagle-point.webp";
const tourSunset = "/images/tour-sunset.webp";
const tourBackwaters = "/images/tour-backwaters.webp";
const tourShikara = "/images/tour-shikara.webp";
const tourHappyGuest = "/images/tour-happy-guest.webp";
const tourSunset2 = "/images/tour-sunset-2.webp";
const tourHappyGroup = "/images/tour-happy-group.webp";
const tourFamilySunset = "/images/tour-family-sunset.webp";

const packages = homePackages;

// Gallery images for carousel
const galleryImages = [
  { img: tourFamilyBoat, alt: "Family on a private foldable roof shikara boat in a narrow Kuttanadu village canal, Alleppey", category: "Guests" },
  { img: tourSunsetBaby, alt: "Family with baby on a golden sunset shikara cruise on the Alleppey (Alappuzha) backwaters", category: "Sunset" },
  { img: tourEaglePoint, alt: "Brahminy kites at Eagle Point during a Kuttanadu shikara boat tour from Pallathuruthy", category: "Eagle Point" },
  { img: tourSunset, alt: "Golden sunset over Vembanad Lake seen from a private Alappuzha shikkara cruise", category: "Sunset" },
  { img: tourBackwaters, alt: "Palm-lined narrow Kuttanadu canal near Kainakary village on an Alleppey boat tour", category: "Scenery" },
  { img: tourShikara, alt: "Panoramic Kuttanad backwater view from a foldable roof shikara boat, Alleppey", category: "Scenery" },
  { img: tourHappyGuest, alt: "Happy guest relaxing on the cushioned deck of a private Alleppey shikara ride", category: "Guests" },
  { img: tourSunset2, alt: "Couple on a romantic sunset shikara boat ride in Alleppey backwaters", category: "Sunset" },
  { img: tourHappyGroup, alt: "Group of friends on a private per-boat shikara tour through Kuttanadu canals, Alappuzha", category: "Guests" },
  { img: tourFamilySunset, alt: "Family watching sunset from a shikara boat on the Pallathuruthy river, Alleppey", category: "Sunset" },
];

// FAQ Data for Schema and Accordion
const faqData = [
  {
    question: "How much does Shikara (Shikkara) boating in Alleppey (Alappuzha) cost?",
    answer: `Our private foldable-roof Shikara is charged per boat, never per person: ${ladderSummary()} — for up to ${MAX_PASSENGERS} guests in one boat.`,
    icon: "HelpCircle"
  },
  {
    question: "Is a Shikara cheaper than a houseboat in Alleppey?",
    answer: "Yes. A private Shikara costs ₹1,000–₹3,000 per boat for 1–3 hours, while an overnight houseboat usually starts around ₹6,000–₹12,000+. Our small foldable-roof Shikara also enters the narrow Kuttanadu (Kuttanad) canals that houseboats cannot reach.",
    icon: "Utensils"
  },
  {
    question: "Where does the ride start — Pallathuruthy or Punnamada jetty?",
    answer: "We start near Raja Tea Shop, Pallathuruthy, Alappuzha — not the busy Punnamada Lake jetty. Pallathuruthy is closer to the Kainakary village canals, Eagle Point and the quieter Kuttanadu backwaters, and has easy car parking.",
    icon: "Calendar"
  },
  {
    question: "Which Kuttanadu (Kuttanad) places does the Shikara route cover?",
    answer: "Routes follow the Pallathuruthy River into the Kainakary village canals, under low bridges like Muttel Bridge and Manalodi Bridge, past Meenappally Kayal to Eagle Point at the edge of Vembanad Lake. Every ride includes a short 5–10 minute village walk.",
    icon: "Sun"
  },
  {
    question: "Can we do Shikara boating in Alleppey during the monsoon rain?",
    answer: "Yes. Our foldable roof doubles as a rain-safe canopy, so light monsoon showers are comfortable. In heavy rain or unsafe weather we reschedule your ride at no extra cost.",
    icon: "CloudRain"
  },
  {
    question: "Is it safe for children and elderly guests?",
    answer: "Yes. Lifejackets are provided for children and elders, boats are stable, and experienced local Kuttanad boatmen guide every trip. Alcohol is not allowed on board.",
    icon: "Baby"
  },
  {
    question: "How do international tourists book and pay?",
    answer: "Book online or on WhatsApp. Indian guests confirm with a small UPI advance (₹500 per hour). International guests without UPI can message us on WhatsApp and we will confirm the best way to pay before your ride.",
    icon: "Calendar"
  },
  {
    question: "What is the best time for a Shikara ride in Alleppey?",
    answer: "Early morning (6 AM sunrise ride) is calm, cool and best for birdwatching; late afternoon (4:00–6:00 or 4:30–6:30 PM) gives golden sunset light. We operate daily from 6:00 AM to 6:30 PM.",
    icon: "Sun"
  },
  {
    question: "Is food included? Can we try Karimeen fry?",
    answer: "Food is not included in the boat price, but we can stop at a local restaurant for Kerala meals and Pearl Spot (Karimeen) fry — paid separately at the restaurant.",
    icon: "Utensils"
  }
];

const faqIcons = {
  HelpCircle,
  Calendar,
  Baby,
  Sun,
  Utensils,
  CloudRain
} as const;

const testimonials = [
  {
    name: "Asif Khan",
    text: "Fabulous experience. Must recommend.",
    rating: 5,
  },
  {
    name: "Akram Valapattanam",
    text: "We realized that a Shikara is much more comfortable and convenient than a houseboat for truly enjoying the beauty of the backwaters. They took us to an excellent hotel for lunch where we had delicious Pearl Spot (Karimeen) fry. Highly recommend!",
    rating: 5,
  },
];

export default function HomePage() {
  const location = useLocation();

  // Smooth-scroll to #hash anchors (Routes, Food, Pricing, ...) from the navbar
  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (el) {
      // slight delay so lazy route content is mounted before scrolling
      window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
  }, [location]);

  // FAQ Schema JSON-LD for rich snippets
  useEffect(() => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqData.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-schema';
    script.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('faq-schema');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <Layout>
      {/* Immersive, looping backwater video with a sunset poster. */}
      <section className="relative overflow-hidden -mt-4 bg-secondary">
        <div className="relative w-full min-h-[420px] md:min-h-[540px] mx-auto">
          <HeroVideo />

          {/* Light gradient for smooth transition into next section */}
          <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-secondary to-transparent pointer-events-none" />
        </div>
      </section>

      {/* Hero Content Section with Scroll Animation */}
      <HeroContentSection />

      {/* Hero Booking Bar */}
      <section className="py-8 -mt-8 relative z-10">
        <div className="container mx-auto px-4 max-w-6xl">
          <HeroBookingBar />
        </div>
      </section>

      {/* What You Will See on the Route */}
      <div className="cv-auto"><RouteHighlights /></div>

      {/* Curated Route Blueprints (Stop 01 → 07) */}
      <div className="cv-auto"><StorySection /></div>
      <div className="cv-auto"><HouseboatHook /></div>
      <div className="cv-auto"><TravelerSeasons /></div>
      <div className="cv-auto"><RouteBlueprints /></div>

      {/* About Preview */}
      <section className="cv-auto relative pt-10 pb-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal animation="slideLeft">
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <ParallaxImage
                    src={tourFamilyBoat}
                    alt="Family enjoying foldable roof Shikara boat ride in Kuttanadu narrow canals"
                    className="rounded-2xl shadow-luxury w-full h-64 object-cover"
                    containerClassName="rounded-2xl"
                    speed={20}
                  />
                  <ParallaxImage
                    src={tourSunsetBaby}
                    alt="Sunset cruise on Alleppey backwaters with baby"
                    className="rounded-2xl shadow-luxury w-full h-64 object-cover"
                    containerClassName="rounded-2xl mt-8"
                    speed={35}
                  />
                </div>
                <FloatingElement speed={15} direction="up" className="absolute -bottom-6 right-0 sm:-right-6">
                  <div className="bg-gold text-emerald-dark p-6 rounded-2xl shadow-luxury">
                    <p className="text-3xl font-display font-bold">7+</p>
                    <p className="text-sm font-medium">Years of Service</p>
                  </div>
                </FloatingElement>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slideRight" delay={0.2}>
              <div>
                <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">About GoVillage</p>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                  Explore <span className="text-primary">Kuttanadu's</span> Hidden Gems
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  GoVillage brings you an exclusive experience of Kuttanadu's untouched beauty. Our unique foldable roof
                  shikara allows access to narrow canals and unseen villages that traditional boats cannot reach,
                  revealing the true essence of Kerala's backwaters.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Foldable roof shikara for accessing narrow canals",
                    "Explore unseen villages and hidden waterways",
                    "Experienced local guides from Kuttanadu",
                    "Satisfaction guaranteed experience",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-gold rounded-full" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="dark" className="group">
                  <Link to="/about" className="flex items-center gap-2">
                    Learn More <ArrowRight size={18} className="arrow-slide" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
        <ParallaxSection offset={15} className="absolute bottom-0 left-0 right-0">
          <WaveDivider color="background" height="md" />
        </ParallaxSection>
      </section>

      {/* Why Choose Us */}
      <section className="cv-auto py-24 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Why Choose Us</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
                Why Choose Our <span className="text-gradient-gold">Foldable Roof Shikara</span> Tours
              </h2>
              <div className="divider-gold mt-6 mb-4" />
              <p className="text-muted-foreground body-refined">
                Best boat tours in Alleppey - access narrow canals that houseboats cannot reach.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: MapPinned,
                title: "Local Expertise",
                description:
                  "Guides born and raised in Kuttanadu with deep knowledge of hidden waterways and village stories",
              },
              {
                icon: Shield,
                title: "Safety First",
                description:
                  "Government-licensed boats, experienced English/Hindi/Malayalam speaking local Kuttanad boatmen, lifejackets for children and elders, and zero agent commission. Alcohol is not allowed on board.",
              },
              {
                icon: Heart,
                title: "Private & Family-Friendly",
                description: "Your own private boat, peaceful and perfect for families with children of all ages",
              },
              {
                icon: Route,
                title: "Custom Timings & Routes",
                description: "Flexible schedules and personalized routes based on your preferences and interests",
              },
            ].map((item, index) => (
              <StaggerItem key={index}>
                <Card className="p-6 text-center border-0 card-glass-premium h-full border-gradient-gold">
                  <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="text-gold" size={28} />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2 heading-premium">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="cv-auto relative py-24" style={{ backgroundColor: '#F8F9FA' }}>
        <WaveDivider color="secondary" flip height="sm" />
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Alleppey Shikara Boat Tour Packages</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Best <span className="text-gradient-gold">Kuttanadu Boat Tour</span> Packages
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              From 1-hour Shikara rides to 3-hour backwater tours with our unique foldable roof boat.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-0 shadow-luxury card-premium bg-background"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-gold" />
                <div className="p-8">
                  <div className="w-12 h-12 bg-bamboo-green/10 rounded-xl flex items-center justify-center mb-6">
                    <Anchor className="text-bamboo-green" size={24} />
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-2" style={{ color: '#1B4D3E' }}>{pkg.name}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                    <Clock size={16} />
                    <span>{pkg.duration}</span>
                  </div>
                  <p className="text-muted-foreground mb-4">{pkg.description}</p>
                  {"valueOffer" in pkg && !!pkg.valueOffer && (
                    <div className="flex items-start gap-2 bg-gold/10 border border-gold/30 rounded-xl px-3 py-2.5 mb-4">
                      <Zap size={16} className="text-gold shrink-0 mt-0.5" />
                      <p className="text-xs font-semibold text-foreground leading-relaxed">{pkg.valueOffer as string}</p>
                    </div>
                  )}
                  <p className="mb-6 text-foreground">
                    <span className="text-sm text-muted-foreground">Starting from </span>
                    <span className="text-2xl font-display font-bold text-gold">{pkg.price}</span>
                    {foreignEquivalent(pkg.price) && <span className="ml-1 text-xs text-muted-foreground">{foreignEquivalent(pkg.price)}</span>}
                    <span className="text-sm text-muted-foreground">/boat (Up to {pkg.maxGuests} Guests)</span>
                  </p>

                  <BookingModal
                    trigger={
                      <Button variant="gold" className="font-semibold">
                        Book Now
                      </Button>
                    }
                    preSelectedPackage={pkg.name}
                  />
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="dark" className="group">
              <Link to="/packages" className="flex items-center gap-2">
                View All Packages <ArrowRight size={18} className="arrow-slide" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Curated Journeys with Vibe Pills */}
      <div className="cv-auto"><CuratedJourneys /></div>

      {/* Kerala Food Section */}
      <div className="cv-auto"><KeralaFood /></div>

      {/* Transparent Per-Boat Rates */}
      <div className="cv-auto"><TransparentRates /></div>

      {/* Complete Backwater Experience Grid */}
      <div className="cv-auto"><ExperienceGrid /></div>

      {/* Gallery Preview - Carousel */}
      <section id="gallery" className="cv-auto relative py-24 bg-white scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Gallery</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 heading-premium" style={{ color: '#1B4D3E' }}>
              Glimpses of <span className="text-gradient-gold">Paradise</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-[#333333] body-refined">Explore the beauty that awaits you on our Shikara boat tours.</p>
          </div>

          {/* Numbered editorial story cards (01–04) */}
          <EditorialGallery />

          {/* Auto-scrolling Carousel */}
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
                stopOnInteraction: true,
                stopOnMouseEnter: true,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {galleryImages.map((item, index) => (
                <CarouselItem key={index} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                  <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:ring-2 hover:ring-gold/50 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)]">
                    <img
                      src={item.img}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      width={864}
                      height={649}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                    />
                    {/* Always visible category tag */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="inline-block px-3 py-1 bg-gold text-jet-black text-xs font-medium rounded-full mb-2">
                          {item.category}
                        </span>
                        <p className="text-white text-sm line-clamp-1">{item.alt}</p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 bg-[#1B4D3E]/10 border-[#1B4D3E]/20 text-[#1B4D3E] hover:bg-[#1B4D3E]/20" />
            <CarouselNext className="right-2 bg-[#1B4D3E]/10 border-[#1B4D3E]/20 text-[#1B4D3E] hover:bg-[#1B4D3E]/20" />
          </Carousel>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {galleryImages.slice(0, 5).map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full bg-[#1B4D3E]/30 transition-colors"
              />
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild size="lg" variant="gold" className="font-semibold group">
              <Link to="/gallery" className="flex items-center gap-2">
                View Full Gallery <ArrowRight size={18} className="arrow-slide" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="cv-auto"><GuestMomentsVideos /></div>

      {/* Testimonials with Google Reviews Badge */}
      <section id="reviews" className="cv-auto relative py-24 scroll-mt-24" style={{ backgroundColor: '#1B4D3E' }}>
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-medium tracking-widest uppercase text-sm mb-4" style={{ color: '#C5A059' }}>Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 heading-premium">
              Guest Experiences &amp; <span style={{ color: '#C5A059' }}>Google Reviews</span>
            </h2>
            <div className="divider-gold mt-6 mb-6" />
            
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-10">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl bg-background p-6 shadow-lg">
                <div className="flex gap-1 mb-3 text-gold" aria-label={`${t.rating} out of 5 stars`}>{"★".repeat(t.rating)}</div>
                <blockquote className="text-foreground body-refined">“{t.text}”</blockquote>
                <figcaption className="mt-4 font-semibold text-primary">— {t.name}, Google review</figcaption>
              </figure>
            ))}
          </div>

          <GoogleReviewsWidget />

          {/* Review us on Google CTA */}
          <div className="text-center mt-10">
            <a
              href="https://g.page/r/CWyExH8gTgF-EAI/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C5A059] px-5 py-2 text-sm font-medium text-[#C5A059] transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#C5A059]/10 hover:shadow-[0_0_16px_rgba(197,160,89,0.35)]"
            >
              <ExternalLink size={16} />
              Review us on Google
            </a>
          </div>
        </div>
      </section>

      {/* Safety & Comfort Guarantee */}
      <section aria-labelledby="safety-heading" className="cv-auto py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 id="safety-heading" className="text-center font-display text-2xl md:text-3xl font-bold text-primary mb-8">Safety &amp; Comfort Guarantee</h2>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { icon: LifeBuoy, label: "Provided Life Jackets" },
              { icon: ShieldCheck, label: "Licensed Local Captains" },
              { icon: Umbrella, label: "Foldable Roof Boats for Rain/Sun Protection" },
              { icon: Waves, label: "Access to Narrow Canals" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-center text-center gap-3 rounded-2xl bg-background p-5 shadow-sm border border-gold/30">
                <Icon className="text-gold" size={28} aria-hidden="true" />
                <span className="text-sm font-semibold text-foreground">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="cv-auto py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">Everything you need to know before your journey.</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqData.map((faq, index) => {
                const IconComponent = faqIcons[faq.icon as keyof typeof faqIcons];
                return (
                  <AccordionItem key={index} value={`item-${index + 1}`} className="bg-card border-0 shadow-luxury rounded-xl px-6">
                    <AccordionTrigger className="hover:no-underline py-6">
                      <div className="flex items-center gap-3 text-left">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <IconComponent className="text-primary" size={20} />
                        </div>
                        <span className="font-display font-semibold text-foreground">{faq.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-6 pl-14">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cv-auto relative py-24 bg-[#F8F9FA] overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6" style={{ color: '#1B4D3E' }}>
            Ready to Explore Alleppey's Backwaters?
          </h2>
          <p className="text-[#333333] text-lg mb-8 max-w-2xl mx-auto">
            Book your Shikara boat experience today and create unforgettable memories on the serene waters of Kerala.
          </p>
          <BookingModal
            trigger={
              <Button size="lg" className="bg-gold hover:bg-gold-light text-jet-black font-semibold text-lg px-10">
                Book via WhatsApp
              </Button>
            }
          />
        </div>
      </section>

      {/* Location */}
      <section id="location" className="cv-auto py-24 bg-white scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Location</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Find Us in <span className="text-primary">Pallathuruthy</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Located in the heart of Alappuzha's backwater region, we're easily accessible from the main town. Our
                starting point is near the iconic Raja Tea Shop in Pallathuruthy.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                From the Pallathuruthy River we reach the Kainakary Village Canals, Muttel Bridge, Manalodi Bridge,
                Meenappally Kayal and Eagle Point on Vembanad Lake. Nedumudi, Champakulam and Pathiramanal Bird Island
                are nearby — and unlike the crowded Punnamada Lake jetty, Pallathuruthy puts you straight into the quiet
                Kuttanadu (Kuttanad) backwaters of Alleppey (Alappuzha).
              </p>
              <div className="flex items-start gap-3 mb-6">
                <MapPin className="text-primary mt-1" size={20} />
                <div>
                  <p className="font-semibold text-foreground">{BUSINESS_INFO.name}</p>
                  <p className="text-muted-foreground">
                    {BUSINESS_INFO.address.street},<br />
                    {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} {BUSINESS_INFO.address.pincode}
                  </p>
                </div>
              </div>
              <Button asChild className="bg-jet-black hover:bg-charcoal text-white">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                  href={BUSINESS_INFO.maps.shortUrl}
                >
                  Get Directions <ArrowRight size={18} />
                </a>
              </Button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-luxury h-[400px]">
              <iframe
                src={BUSINESS_INFO.maps.embedUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GoVillage Location"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
