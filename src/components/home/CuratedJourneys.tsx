import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/BookingModal";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { Zap } from "lucide-react";

const sunriseImg = "/images/tour-backwaters.webp";
const villageImg = "/images/tour-shikara.webp";
const sunsetImg = "/images/sunset-canal-guests.webp";

const journeys = [
  {
    title: "Sunrise Cruise",
    badge: "6:00 AM · 3 HOURS · PRIVATE SHIKARA",
    copy: "Start your day on mirror-calm backwaters, surrounded by waking village life, kingfishers, and golden morning light.",
    fomo: "Early mornings are the calmest, coolest time on the water — a quiet start before the day's boat traffic begins.",
    vibes: ["Morning Mist", "Bird Watching", "Quiet Waters", "Morning Tea Stop"],
    image: sunriseImg,
    alt: "Mirror-calm Kuttanadu backwaters at sunrise on an Alleppey shikara birdwatching ride",
    imgPosition: "50% 45%",
    pkg: "Sunrise Photography Tour Alleppey",
    cta: "Explore Sunrise Cruise",
  },
  {
    title: "Kuttanadu Village & Narrow Canal Cruise",
    badge: "FLEXIBLE DAY SLOTS · 2.5 HOURS · FOLDABLE-ROOF SHIKARA",
    copy: "Fold the roof down to pass under low bridges into narrow canals, emerald paddy fields, and authentic Kuttanadu villages.",
    fomo: "Go where houseboats can't — narrow village canals behind the low bridges.",
    vibes: ["Foldable Roof Pass", "Narrow Canals", "Kuttanad Fields", "Eagle Point"],
    image: villageImg,
    alt: "Foldable roof shikara entering a narrow Kainakary village canal in Kuttanadu, Alleppey",
    imgPosition: "50% 78%",
    pkg: "Kuttanadu Village Backwater Tour",
    cta: "Explore Village Cruise",
  },
  {
    title: "Golden Sunset Cruise",
    badge: "4:00 PM / 4:30 PM · 2 HOURS · PRIVATE SHIKARA",
    copy: "Watch the backwaters turn golden as the sun slowly dips below Kerala's palm-lined horizon — our best slot for family & couple photography.",
    fomo: "Sunset departures run 4:00–6:00 PM and 4:30–6:30 PM — check live availability for your date.",
    vibes: ["Golden Reflections", "Cool Breeze", "Open Roof View", "Sunset Photography"],
    image: sunsetImg,
    alt: "Golden sunset over Vembanad Lake on an Alappuzha shikkara sunset cruise",
    imgPosition: "50% 40%",
    pkg: "Sunset Boat Ride Alleppey",
    cta: "Explore Sunset Cruise",
  },
];

export function CuratedJourneys() {
  return (
    <section id="experiences" className="py-24 scroll-mt-24" style={{ backgroundColor: '#F8F9FA' }}>
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Curated Journeys</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 heading-premium">
              Choose Your <span className="text-gradient-gold">Backwater Experience</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              Three atmospheric time slots, each with its own light, mood, and rhythm of village life.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {journeys.map((j, index) => (
            <StaggerItem key={index}>
              <div className="group h-full flex flex-col bg-background border-0 rounded-2xl shadow-luxury overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:ring-2 hover:ring-gold/40 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={j.image}
                    alt={j.alt}
                    width={864}
                    height={649}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: j.imgPosition }}
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold text-jet-black text-[11px] font-semibold tracking-wider shadow-md">
                    {j.badge}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3 heading-premium">{j.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{j.copy}</p>
                  <p className="flex items-start gap-1.5 text-xs font-medium text-gold bg-gold/5 border border-gold/20 rounded-lg px-3 py-2 mb-5">
                    <Zap size={13} className="shrink-0 mt-0.5" />
                    {j.fomo}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {j.vibes.map((vibe) => (
                      <span
                        key={vibe}
                        className="px-3 py-1 rounded-full border border-gold/30 bg-gold/5 text-[11px] font-medium text-foreground/70"
                      >
                        {vibe}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <BookingModal
                      trigger={
                        <Button variant="dark" className="w-full font-semibold group">
                          {j.cta}
                        </Button>
                      }
                      preSelectedPackage={j.pkg}
                    />
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
