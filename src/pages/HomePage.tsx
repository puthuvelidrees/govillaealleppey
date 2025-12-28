import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, Clock, Users, Anchor, MapPin, ArrowRight, Shield, Heart, Route, MapPinned, HelpCircle, Sun, Utensils, CloudRain, Baby, Calendar } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";

// Import tour images
import tourFamilyBoat from "@/assets/tour-family-boat.jpg";
import tourSunsetBaby from "@/assets/tour-sunset-baby.jpg";
import tourFamilySunset from "@/assets/tour-family-sunset.jpg";
import tourEaglePoint from "@/assets/tour-eagle-point.jpg";
import tourSunset from "@/assets/tour-sunset.jpg";
import tourBackwaters from "@/assets/tour-backwaters.jpg";

const packages = [
  {
    name: "2-Hour Shikara Experience",
    duration: "2 Hours",
    price: "₹1,500",
    description: "Explore Kuttanadu's canals with our foldable roof shikara",
  },
  {
    name: "Half Day Village Tour",
    duration: "4 Hours",
    price: "₹2,500",
    description: "Access hidden villages and narrow waterways of Kuttanadu",
  },
  {
    name: "Sunset Cruise",
    duration: "3 Hours",
    price: "₹2,000",
    description: "Watch golden sunsets over Kuttanadu's untouched backwaters",
  },
];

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
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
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
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-dark/85 via-emerald-dark/60 to-emerald-dark/30" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-white">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4 animate-fade-in">
              Unique Experiences
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Unfold <span className="text-gold">Kuttanadu's</span> Hidden Beauty
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Discover Kuttanadu's natural beauty with our foldable roof shikara, accessing narrow canals and unseen villages. Satisfaction guaranteed for an unforgettable journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Button
                asChild
                size="lg"
                className="bg-gold hover:bg-gold-light text-emerald-dark font-semibold text-lg px-8"
              >
                <a
                  href="https://wa.me/919995519860?text=Hello! I'm interested in booking a Shikara boat tour."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book Your Journey
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-emerald-dark font-semibold text-lg px-8"
              >
                <Link to="/packages">View Packages</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex gap-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          {[
            { icon: Star, label: "5.0 Rating", sublabel: "Google Reviews" },
            { icon: Users, label: "500+", sublabel: "Happy Guests" },
            { icon: Clock, label: "5+ Years", sublabel: "Experience" },
          ].map((stat, index) => (
            <div key={index} className="flex items-center gap-3 text-white">
              <stat.icon className="w-8 h-8 text-gold" />
              <div>
                <p className="font-semibold">{stat.label}</p>
                <p className="text-xs text-white/70">{stat.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={tourFamilyBoat}
                  alt="Happy family on Shikara Boat"
                  className="rounded-2xl shadow-luxury w-full h-64 object-cover"
                />
                <img
                  src={tourSunsetBaby}
                  alt="Sunset on backwaters"
                  className="rounded-2xl shadow-luxury w-full h-64 object-cover mt-8"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gold text-emerald-dark p-6 rounded-2xl shadow-luxury">
                <p className="text-3xl font-display font-bold">5+</p>
                <p className="text-sm font-medium">Years of Service</p>
              </div>
            </div>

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
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link to="/about" className="flex items-center gap-2">
                  Learn More <ArrowRight size={18} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Experience <span className="text-primary">Kuttanadu</span> with Confidence
            </h2>
            <p className="text-muted-foreground">
              Trust your journey to the experts who know these waters best.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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
              <Card key={index} className="p-6 text-center border-0 shadow-luxury hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-primary" size={28} />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Our Packages
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Discover <span className="text-primary">Kuttanadu</span> Your Way
            </h2>
            <p className="text-muted-foreground">
              Experience Kuttanadu's hidden beauty with our unique foldable roof shikara.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-0 shadow-luxury hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-gold" />
                <div className="p-8">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <Anchor className="text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                    <Clock size={16} />
                    <span>{pkg.duration}</span>
                  </div>
                  <p className="text-muted-foreground mb-6">{pkg.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-display font-bold text-primary">
                      {pkg.price}
                    </p>
                    <Button
                      asChild
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <a
                        href={`https://wa.me/919995519860?text=Hello! I'm interested in the ${pkg.name} package.`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Book Now
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/packages" className="flex items-center gap-2">
                View All Packages <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 bg-emerald-dark">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Gallery
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Glimpses of <span className="text-gold">Paradise</span>
            </h2>
            <p className="text-white/70">
              Explore the beauty that awaits you on our Shikara boat tours.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[tourEaglePoint, tourSunset, tourBackwaters].map((img, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3]"
              >
                <img
                  src={img}
                  alt={`Tour ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-gold-light text-emerald-dark font-semibold"
            >
              <Link to="/gallery" className="flex items-center gap-2">
                View Full Gallery <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              What Our <span className="text-primary">Guests Say</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((review, index) => (
              <Card
                key={index}
                className="p-8 border-0 shadow-luxury bg-card"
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
                <p className="text-foreground leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold text-lg">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{review.name}</p>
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
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-muted-foreground">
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
      <section className="py-24 bg-gradient-to-r from-primary to-emerald-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Ready to Explore Alleppey's Backwaters?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Book your Shikara boat experience today and create unforgettable memories 
            on the serene waters of Kerala.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-gold hover:bg-gold-light text-emerald-dark font-semibold text-lg px-10"
          >
            <a
              href="https://wa.me/919995519860?text=Hello! I'm interested in booking a Shikara boat tour."
              target="_blank"
              rel="noopener noreferrer"
            >
              Book via WhatsApp
            </a>
          </Button>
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
                className="bg-primary hover:bg-primary/90"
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
