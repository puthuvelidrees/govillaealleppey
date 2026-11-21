import { useEffect, useRef } from "react";
import happyGuests from "@/assets/videos/happy-guests-canal.mp4.asset.json";
import lowBridge from "@/assets/videos/low-bridge-canal.mp4.asset.json";
import openWater from "@/assets/videos/open-backwaters.mp4.asset.json";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

const clips = [
  {
    src: happyGuests.url,
    poster: "/images/happy-guests-canal-poster.webp",
    title: "Smiles in the Village Canals",
    caption: "Guests gliding under coconut palms in Kuttanadu",
  },
  {
    src: lowBridge.url,
    poster: "/images/low-bridge-canal-poster.webp",
    title: "Under the Low Bridges",
    caption: "Where houseboats can't go — only a shikara fits",
  },
  {
    src: openWater.url,
    poster: "/images/open-backwaters-poster.webp",
    title: "Out on the Open Lake",
    caption: "Calm, wide waters of the Alleppey backwaters",
  },
];

function AutoVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const obs = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.4 }
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
    />
  );
}

export function GuestMomentsVideos() {
  return (
    <section className="relative py-24 bg-secondary/40">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">Real Guest Moments</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 heading-premium text-primary">
              Filmed on Our <span className="text-gradient-gold">Shikara Rides</span>
            </h2>
            <div className="divider-gold mt-6 mb-4" />
            <p className="text-muted-foreground body-refined">
              Unedited clips from recent guests — narrow canals, low bridges and open backwaters.
            </p>
          </div>
        </ScrollReveal>
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 max-w-[18rem] sm:max-w-4xl mx-auto">
          {clips.map((c) => (
            <StaggerItem key={c.src}>
              <figure className="group relative overflow-hidden rounded-2xl aspect-[9/16] shadow-luxury border border-gold/20 transition-all duration-500 hover:-translate-y-1 hover:ring-2 hover:ring-gold/50">
                <AutoVideo src={c.src} poster={c.poster} label={c.title} />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-jet-black/85 via-jet-black/30 to-transparent">
                  <h3 className="font-display font-semibold text-white text-lg">{c.title}</h3>
                  <p className="text-white/80 text-sm mt-1">{c.caption}</p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
