import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Users, Leaf, Award, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { ParallaxHero, ParallaxImage, FloatingElement } from "@/components/ui/parallax";

// Import actual tour images
import tourShikara from "@/assets/tour-shikara.jpg";
import tourBackwaters from "@/assets/tour-backwaters.jpg";
import tourEaglePoint from "@/assets/tour-eagle-point.jpg";

const values = [
  {
    icon: Heart,
    title: "Passion for Service",
    description: "We love sharing the beauty of our homeland with visitors from around the world.",
  },
  {
    icon: Users,
    title: "Local Expertise",
    description: "Our guides are locals who know every hidden gem of the backwaters.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "We're committed to preserving the delicate ecosystem of the backwaters.",
  },
  {
    icon: Award,
    title: "Quality Experience",
    description: "Every tour is crafted to give you the most authentic and comfortable experience.",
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

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero with Parallax */}
      <ParallaxHero imageSrc={tourEaglePoint} speed={0.3} overlayOpacity={0.4}>
        <div className="container mx-auto px-4 text-center">
          <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
            About Us
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Our <span className="text-gold">Story</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Sharing the magic of Alleppey's backwaters with the world, one boat ride at a time.
          </p>
        </div>
      </ParallaxHero>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <ParallaxImage
                src={tourShikara}
                alt="GoVillage Shikara Boat"
                className="rounded-2xl shadow-luxury w-full object-cover"
                containerClassName="rounded-2xl"
                speed={25}
              />
              <FloatingElement speed={15} direction="up" className="absolute -bottom-8 -right-8 hidden md:block">
                <div className="bg-gold text-emerald-dark p-8 rounded-2xl shadow-luxury">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="fill-current" size={24} />
                    <span className="text-3xl font-display font-bold">5.0</span>
                  </div>
                  <p className="text-sm font-medium">Google Rating</p>
                </div>
              </FloatingElement>
            </div>

            <div>
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
                Our Journey
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                From Local Knowledge to{" "}
                <span className="text-primary">Memorable Experiences</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  GoVillage Alleppey was born from a deep love for our homeland's backwaters. 
                  Growing up in Pallathuruthy, we spent our childhood navigating these serene 
                  waterways, learning their secrets, and falling in love with their beauty.
                </p>
                <p>
                  We started GoVillage to share this paradise with travelers seeking authentic 
                  experiences. Unlike crowded houseboats, our traditional Shikara boats offer 
                  an intimate journey through narrow canals, giving you access to hidden gems 
                  and authentic village experiences that larger boats simply cannot reach.
                </p>
                <p>
                  Today, we're proud to have hosted hundreds of happy guests, earning a perfect 
                  5-star rating on Google. But for us, the greatest reward is seeing the wonder 
                  in our guests' eyes as they experience the magic of Alleppey's backwaters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Our Values
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              What Sets Us <span className="text-primary">Apart</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center border-0 shadow-lg">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-primary" size={28} />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Shikara */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="lg:order-2">
              <ParallaxImage
                src={tourBackwaters}
                alt="Shikara boat experience"
                className="rounded-2xl shadow-luxury w-full object-cover"
                containerClassName="rounded-2xl"
                speed={25}
              />
            </div>
            <div className="lg:order-1">
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
                Why Shikara?
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                The Perfect Way to{" "}
                <span className="text-primary">Explore Backwaters</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                While houseboats are popular, they're limited to main waterways. Our Shikara 
                boats can navigate narrow canals, giving you access to hidden gems and authentic 
                village experiences that larger boats simply cannot reach.
              </p>
              <ul className="space-y-4">
                {[
                  "Access narrow canals and hidden waterways",
                  "More intimate and peaceful experience",
                  "Closer to nature and village life",
                  "Flexible timing and personalized routes",
                  "More affordable than houseboats",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-emerald-dark">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Guest Reviews
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
              What Our <span className="text-gold">Guests Say</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((review, index) => (
              <Card
                key={index}
                className="p-8 bg-white/5 backdrop-blur-sm border-white/10"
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
                <p className="text-white/90 leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="text-gold font-semibold text-lg">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{review.name}</p>
                    <p className="text-sm text-white/60">Google Review</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            Ready to Experience the Magic?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join us for an unforgettable journey through Alleppey's enchanting backwaters.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/packages">View Packages</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
