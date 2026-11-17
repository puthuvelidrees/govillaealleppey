import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

const moments = [
  {
    number: "01",
    title: "Narrow Kuttanadu Canals",
    caption: "Folding roof under low village bridges",
    img: "/images/tour-backwaters.webp",
    alt: "Foldable roof shikara boat ducking under low bridge in narrow Kuttanadu village canal, Alleppey",
  },
  {
    number: "02",
    title: "Family & Kids Safe",
    caption: "Peaceful cushioned deck moments with lifejackets",
    img: "/images/tour-family-boat.webp",
    alt: "Family wearing lifejackets on a private Alappuzha shikkara ride through Kuttanad canals",
  },
  {
    number: "03",
    title: "Eagle Point Experience",
    caption: "Watching brahminy kites swoop over the backwaters",
    img: "/images/tour-eagle-point.webp",
    alt: "Brahminy kite swooping over the water at Eagle Point, Kuttanadu backwaters, Alleppey",
  },
  {
    number: "04",
    title: "Golden Hour on Vembanad",
    caption: "Unobstructed open-top sunset reflections",
    img: "/images/tour-sunset-2.webp",
    alt: "Golden sunset reflections over Vembanad Lake on a private Alleppey shikara cruise",
  },
];

export function EditorialGallery() {
  return (
    <div className="mb-16">
      <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {moments.map((m, index) => (
          <StaggerItem key={index}>
            <Link
              to="/gallery"
              className="group block relative overflow-hidden rounded-2xl aspect-[4/3] shadow-luxury transition-all duration-500 hover:-translate-y-1 hover:ring-2 hover:ring-gold/50 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)]"
            >
              <img
                src={m.img}
                alt={m.alt}
                loading="lazy"
                decoding="async"
                width={864}
                height={649}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-jet-black/80 via-jet-black/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="block text-3xl font-display font-bold text-gold mb-1">{m.number}</span>
                <h3 className="font-display font-semibold text-white text-sm mb-1">{m.title}</h3>
                <p className="text-xs text-white/70">{m.caption}</p>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
