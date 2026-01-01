import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, Clock, Users, Anchor, MapPin, ArrowRight, Shield, Heart, Route, MapPinned, HelpCircle, Sun, Utensils, CloudRain, Baby, Calendar, Snowflake, UtensilsCrossed, Sailboat, Wifi } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { BookingModal } from "@/components/BookingModal";
import { homePackages } from "@/data/packages";
import WaveDivider from "@/components/ui/WaveDivider";
import { HeroContentSection } from "@/components/home/HeroContentSection";
import { HeroBookingBar } from "@/components/home/HeroBookingBar";
import { PromoPopup } from "@/components/PromoPopup";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { ImageWithSkeleton } from "@/components/ui/image-skeleton";
import { ParallaxSection, ParallaxImage, FloatingElement } from "@/components/ui/parallax";

// Import tour images
import tourFamilyBoat from "@/assets/tour-family-boat.jpg";
import tourSunsetBaby from "@/assets/tour-sunset-baby.jpg";
import tourFamilySunset from "@/assets/tour-family-sunset.jpg";
import tourEaglePoint from "@/assets/tour-eagle-point.jpg";
import tourSunset from "@/assets/tour-sunset.jpg";
import tourBackwaters from "@/assets/tour-backwaters.jpg";

const packages = homePackages;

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
  const [videoEnded, setVideoEnded] = useState(false);

  return (
    <Layout>
      {/* Promo Popup */}
      <PromoPopup />
      {/* Hero Section - Video Only */}
      <section className="relative min-h-[70vh] overflow-hidden -mt-20 pt-20">
        {/* Background Image (always present, revealed after video) */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${tourFamilySunset}')` }}
        />
        
        {/* Video Layer (fades out after playing once) */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${videoEnded ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <video
            autoPlay
            muted
            playsInline
            onEnded={() => setVideoEnded(true)}
            className="w-full h-full object-cover"
          >
            <source src="/videos/hero-background.mp4" type="video/mp4" />
          </video>
        </div>
        
        {/* Dark gradient at top for navbar contrast */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-foreground/75 via-foreground/30 to-transparent pointer-events-none" />
        
          {/* Light gradient for smooth transition - reduced height */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-secondary to-transparent" />
      </section>

      {/* Hero Content Section with Scroll Animation */}
      <HeroContentSection />

      {/* Hero Booking Bar */}
      <section className="py-8 -mt-8 relative z-10">
        <div className="container mx-auto px-4 max-w-4xl">
          <HeroBookingBar />
        </div>
      </section>

      {/* About Preview */}
      <section className="relative py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal animation="slideLeft">
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <ParallaxImage
                    src={tourFamilyBoat}
                    alt="Happy family on Shikara Boat"
                    className="rounded-2xl shadow-luxury w-full h-64 object-cover"
                    containerClassName="rounded-2xl"
                    speed={20}
                  />
                  <ParallaxImage
                    src={tourSunsetBaby}
                    alt="Sunset on backwaters"
                    className="rounded-2xl shadow-luxury w-full h-64 object-cover"
                    containerClassName="rounded-2xl mt-8"
                    speed={35}
                  />
                </div>
                <FloatingElement speed={15} direction="up" className="absolute -bottom-6 -right-6">
                  <div className="bg-gold text-emerald-dark p-6 rounded-2xl shadow-luxury">
                    <p className="text-3xl font-display font-bold">7+</p>
                    <p className="text-sm font-medium">Years of Service</p>
                  </div>
                </FloatingElement>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slideRight" delay={0.2}>
              <div>
                <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
                  About GoVillage
                </p>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                  Explore <span className="text-primary">Kuttanadu's</span> Hidden Gems
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  GoVillage brings you an exclusive experience of Kuttanadu's untouched beauty. 
                  Our unique foldable roof shikara allows access to narrow canals and unseen 
                  villages that traditional boats cannot reach, revealing the true essence of Kerala's backwaters.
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
      <section className="py-24 grain-overlay">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
                Why Choose Us
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
                Experience <span className="text-gradient-gold">Kuttanadu</span> with Confidence
              </h2>
              <div className="divider-gold mt-6 mb-4" />
              <p className="text-muted-foreground body-refined">
                Trust your journey to the experts who know these waters best.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: MapPinned,
                title: "Local Expertise",
                description: "Guides born and raised in Kuttanadu with deep knowledge of hidden waterways and village stories",
              },
              {
                icon: Shield,
                title: "Safety First",
                description: "Lifejackets for all guests and trained safety guides. Alcohol is not allowed; your safe return is our priority",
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
                  <h3 className="font-display font-semibold text-foreground mb-2 heading-premium">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="relative py-24 bg-secondary">
        <WaveDivider color="secondary" flip height="sm" />
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Our Packages
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Discover <span className="text-gradient-gold">Kuttanadu</span> Your Way
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              Experience Kuttanadu's hidden beauty with our unique foldable roof shikara.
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
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                    <Clock size={16} />
                    <span>{pkg.duration}</span>
                  </div>
                  <p className="text-muted-foreground mb-4">{pkg.description}</p>
                  
                  {/* Icon-based features */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      <Snowflake size={14} className="text-bamboo-green" />
                      <span>AC Covered</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      <UtensilsCrossed size={14} className="text-bamboo-green" />
                      <span>Welcome Drink</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      <Sailboat size={14} className="text-bamboo-green" />
                      <span>Canoe Ride</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Starts from</p>
                      <p className="text-2xl font-display font-bold text-gold">
                        {pkg.price}
                      </p>
                    </div>
                    <BookingModal
                      trigger={
                        <Button variant="gold" className="font-semibold">
                          Book Now
                        </Button>
                      }
                      preSelectedPackage={pkg.name}
                    />
                  </div>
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

      {/* Gallery Preview */}
      <section className="relative py-24 bg-emerald-dark grain-overlay">
        <WaveDivider color="card" flip height="md" className="opacity-20" />
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Gallery
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 heading-premium">
              Glimpses of <span className="text-gradient-gold">Paradise</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-white/70 body-refined">
              Explore the beauty that awaits you on our Shikara boat tours.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[tourEaglePoint, tourSunset, tourBackwaters].map((img, index) => (
              <ParallaxSection key={index} offset={15 + index * 10}>
                <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:ring-2 hover:ring-[#B78628]/50 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)]">
                  <img
                    src={img}
                    alt={`Tour ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </ParallaxSection>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              variant="gold"
              className="font-semibold group"
            >
              <Link to="/gallery" className="flex items-center gap-2">
                View Full Gallery <ArrowRight size={18} className="arrow-slide" />
              </Link>
            </Button>
          </div>
        </div>
        <WaveDivider color="background" height="md" />
      </section>

      {/* Testimonials */}
      <section className="relative py-24 grain-overlay">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              What Our <span className="text-gradient-gold">Guests Say</span>
            </h2>
            <div className="divider-gold mt-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((review, index) => (
              <Card
                key={index}
                className="p-8 border-0 glass-card hover:shadow-gold transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="text-gold fill-gold"
                    />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed mb-6 italic body-refined">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                    <span className="text-gold font-semibold text-lg">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground heading-premium">{review.name}</p>
                    <p className="text-sm text-muted-foreground">Google Review</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              FAQ
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              Everything you need to know before your journey.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-card border-0 shadow-luxury rounded-xl px-6">
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="text-primary" size={20} />
                    </div>
                    <span className="font-display font-semibold text-foreground">What should I bring on the tour?</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 pl-14">
                  Light and comfortable clothes, sunglasses, camera, and sunscreen. We provide lifejackets for all guests. You can also bring snacks and drinking water.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-card border-0 shadow-luxury rounded-xl px-6">
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar className="text-primary" size={20} />
                    </div>
                    <span className="font-display font-semibold text-foreground">Can we customize the timing?</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 pl-14">
                  Yes! We offer flexible departure times based on your preference. Early morning tours (6-8 AM) are perfect for bird watching, while evening tours (4-6 PM) offer beautiful sunsets.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-card border-0 shadow-luxury rounded-xl px-6">
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Baby className="text-primary" size={20} />
                    </div>
                    <span className="font-display font-semibold text-foreground">Is it safe for children and elderly?</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 pl-14">
                  Absolutely! Our shikara boats are stable and comfortable. Lifejackets are provided for all ages, and our experienced guides ensure everyone's safety throughout the journey.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-card border-0 shadow-luxury rounded-xl px-6">
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Sun className="text-primary" size={20} />
                    </div>
                    <span className="font-display font-semibold text-foreground">What's the best time for the tour?</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 pl-14">
                  Early morning (6-8 AM) is ideal for bird watching and cooler weather. Evening (4-6 PM) offers stunning golden sunsets over the backwaters. Both times are equally magical!
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-card border-0 shadow-luxury rounded-xl px-6">
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Utensils className="text-primary" size={20} />
                    </div>
                    <span className="font-display font-semibold text-foreground">Is food included in the tour?</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 pl-14">
                  We can arrange authentic Kerala meals at excellent local restaurants. We highly recommend trying Pearl Spot (Karimeen) fry – a local delicacy! Food cost is separate from the tour package.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-card border-0 shadow-luxury rounded-xl px-6">
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <CloudRain className="text-primary" size={20} />
                    </div>
                    <span className="font-display font-semibold text-foreground">What if it rains?</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 pl-14">
                  Our unique foldable roof shikara protects you from light rain, making your journey comfortable. For heavy rain, we can reschedule your tour at no extra cost.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-r from-primary to-emerald-light overflow-hidden">
        {/* Water shimmer overlay */}
        <div className="absolute inset-0 water-shimmer pointer-events-none opacity-30" />
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Ready to Explore Alleppey's Backwaters?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Book your Shikara boat experience today and create unforgettable memories 
            on the serene waters of Kerala.
          </p>
          <BookingModal
            trigger={
              <Button
                size="lg"
                className="bg-gold hover:bg-gold-light text-jet-black font-semibold text-lg px-10"
              >
                Book via WhatsApp
              </Button>
            }
          />
        </div>
      </section>

      {/* Location */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
                Location
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Find Us in <span className="text-primary">Pallathuruthy</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Located in the heart of Alappuzha's backwater region, we're easily 
                accessible from the main town. Our starting point is near the iconic 
                Raja Tea Shop in Pallathuruthy.
              </p>
              <div className="flex items-start gap-3 mb-6">
                <MapPin className="text-primary mt-1" size={20} />
                <div>
                  <p className="font-semibold text-foreground">GoVillage Alleppey Shikara Boat</p>
                  <p className="text-muted-foreground">
                    Near Raja Tea Shop, Pallathuruthy,<br />
                    Alappuzha, Kerala 688003
                  </p>
                </div>
              </div>
              <Button
                asChild
                className="bg-jet-black hover:bg-charcoal text-white"
              >
                <a
                  href="https://maps.google.com/?q=GoVillage+Alleppey+Shikara+Boat+Pallathuruthy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Get Directions <ArrowRight size={18} />
                </a>
              </Button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-luxury h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3936.857!2d76.3385!3d9.4897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMjknMjIuOSJOIDc2wrAyMCcxOC42IkU!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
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
