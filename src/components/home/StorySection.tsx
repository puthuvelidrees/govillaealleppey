import { MapPin, Waves, Bird, Camera, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { BookingModal } from "@/components/BookingModal";
import { Link } from "react-router-dom";

const hiddenGems = [
  { icon: MapPin, title: "Low Bridge Foldable-Roof Pass", copy: "The moment houseboats turn back — we fold the roof and keep going." },
  { icon: Waves, title: "Mirror-Calm Village Canals", copy: "Narrow waterways where the only sound is paddling and birdsong." },
  { icon: Bird, title: "Below-Sea-Level Paddy Fields", copy: "Kuttanadu farming you can only witness from canal level." },
  { icon: Camera, title: "360° Open-Lake Photography", copy: "The roof opens again on Vembanad Lake for golden-hour shots." },
];

export function StorySection() {
  return (
    <section id="story" className="py-24 scroll-mt-24" style={{ backgroundColor: '#F8F9FA' }}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal animation="slideLeft">
            <div>
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
                Village Immersion · Beyond the Tourist Crowd
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6 heading-premium">
                The Side of Alleppey Large Boats Can't Reach{" "}
                <span className="text-gradient-gold">(And How You Can See It All)</span>
              </h2>
              <p className="text-muted-foreground body-refined mb-6">
                Massive houseboats and tall fixed-roof boats are physically restricted to wide, busy commercial
                waterways — they simply cannot pass under the low stone bridges of Pallathuruthy and inner Kuttanadu.
                So their cruises stay on the wide, busy main waterways.
              </p>
              <p className="text-muted-foreground body-refined mb-8">
                Right behind those low bridges lie mirror-calm narrow canals, locals fishing from their front yards,
                below-sea-level paddy fields, and swooping Brahminy kites. Our custom Foldable-Roof Shikara folds its
                roof down in seconds to glide under the bridges — then opens up on the lake for unobstructed 360°
                sunset photography.
              </p>

              <div className="bg-gold/5 border-l-2 border-gold rounded-r-xl p-5 mb-8">
                <p className="text-foreground/90 leading-relaxed font-medium">
                  "If you visit Alleppey and only cruise the wide main river, you'll miss the village canals that make
                  Kuttanadu special. Cross the low bridges with us and see the other side of the backwaters."
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <BookingModal
                  trigger={
                    <Button variant="gold" className="font-semibold group">
                      See the Village Canals — Book Your Ride
                      <ArrowRight size={18} className="arrow-slide" />
                    </Button>
                  }
                />
                <Button asChild variant="dark" className="font-semibold">
                  <Link to="/packages">View Packages</Link>
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="slideRight" delay={0.15}>
            <div className="grid sm:grid-cols-2 gap-5">
              {hiddenGems.map((g, index) => (
                <div
                  key={index}
                  className="bg-background border border-gold/15 rounded-2xl shadow-soft p-6 transition-all duration-500 hover:-translate-y-1 hover:ring-2 hover:ring-gold/40 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)]"
                >
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mb-4">
                    <g.icon className="text-gold" size={22} />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">{g.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{g.copy}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
