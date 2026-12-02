import { packageEnquiryUrl } from "@/lib/whatsapp";
import { Layout } from "@/components/layout/Layout";
import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

// Tour images (WebP format for faster loading)
const tourFamilyBoat = "/images/tour-family-boat.webp";
const tourSunsetBaby = "/images/tour-sunset-baby.webp";
const tourFamilySunset = "/images/tour-family-sunset.webp";
const tourBackwaters = "/images/tour-backwaters.webp";
const tourShikara = "/images/tour-shikara.webp";
const tourHappyGuest = "/images/tour-happy-guest.webp";
const tourSunset2 = "/images/tour-sunset-2.webp";
const tourEaglePoint = "/images/tour-eagle-point.webp";
const tourHappyGroup = "/images/tour-happy-group.webp";
const tourSunset = "/images/tour-sunset.webp";

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
}

const galleryImages: GalleryImage[] = [
  {
    src: "/images/sunset-canal-guests.webp",
    alt: "Guests watching the sun set over a Kuttanadu canal from a private shikara boat, Alleppey",
    category: "Sunset",
    width: 1200,
    height: 1600,
  },
  {
    src: "/images/sunset-guests-closeup.webp",
    alt: "Couple enjoying a golden sunset shikara cruise on Alleppey backwaters",
    category: "Guests",
    width: 1200,
    height: 1600,
  },
  {
    src: tourFamilyBoat,
    alt: "Family on a foldable roof shikara boat ducking under a low bridge in a narrow Kuttanadu village canal, Alleppey",
    category: "Guests",
    width: 864,
    height: 1184,
  },
  {
    src: tourSunsetBaby,
    alt: "Family on a 90-minute golden sunset shikara boat ride, Alleppey (Alappuzha) backwaters",
    category: "Sunset",
    width: 864,
    height: 1184,
  },
  {
    src: tourFamilySunset,
    alt: "Family watching sunset over Vembanad Lake from a private shikkara cruise, Alleppey",
    category: "Guests",
    width: 864,
    height: 1184,
  },
  {
    src: tourBackwaters,
    alt: "Foldable roof shikara in a narrow Kuttanad canal where houseboats cannot enter, Alleppey",
    category: "Scenery",
    width: 1024,
    height: 1024,
  },
  {
    src: tourShikara,
    alt: "Scenic Kuttanadu backwaters panorama near Kainakary on an Alleppey shikara ride",
    category: "Scenery",
    width: 864,
    height: 1184,
  },
  {
    src: tourHappyGuest,
    alt: "Guest birdwatching from a shikara boat near Eagle Point, Alappuzha backwaters",
    category: "Guests",
    width: 1184,
    height: 864,
  },
  {
    src: tourSunset2,
    alt: "Cushioned front sun-deck on private Alappuzha shikkara cruise at golden sunset on Vembanad Lake",
    category: "Sunset",
    width: 1184,
    height: 864,
  },
  {
    src: tourEaglePoint,
    alt: "Brahminy kite swooping at Eagle Point during a Kuttanadu shikara boat tour from Pallathuruthy",
    category: "Eagle Point",
    width: 864,
    height: 1184,
  },
  {
    src: tourHappyGroup,
    alt: "Happy group on a private per-boat shikara tour through Kuttanadu village canals, Alleppey",
    category: "Guests",
    width: 864,
    height: 1184,
  },
  {
    src: tourSunset,
    alt: "Golden sunset with coconut palm silhouettes on the Pallathuruthy river, Alleppey",
    category: "Sunset",
    width: 864,
    height: 1184,
  },
];

const categories = ["All", "Sunset", "Guests", "Scenery", "Eagle Point"];


export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const goToPrevious = useCallback(() => {
    if (lightboxIndex !== null && lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
    }
  }, [lightboxIndex]);

  const goToNext = useCallback(() => {
    if (lightboxIndex !== null && lightboxIndex < filteredImages.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
    }
  }, [lightboxIndex, filteredImages.length]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrevious();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNext();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, goToPrevious, goToNext, closeLightbox]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-background py-12 sm:py-16 relative">
        <ScrollReveal className="container mx-auto px-4 text-center relative z-10">
          <p className="font-medium tracking-widest uppercase text-sm mb-4" style={{ color: '#C5A059' }}>
            Our Gallery
          </p>
          <h1 className="heading-display text-3xl sm:text-5xl font-bold text-forest-green mb-4">
            Alleppey Backwater Tour <span className="text-gradient-gold">Gallery</span>
          </h1>
          <p className="body-refined text-[#333333] text-lg max-w-2xl mx-auto">
            Explore stunning visuals from our Kuttanadu Shikara boat tours - see why we're the best Alleppey backwater cruise.
          </p>
          <div className="divider-gold mx-auto mt-8" />
        </ScrollReveal>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-secondary sticky top-20 z-30 glass-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-[1.05] active:scale-[0.98] ${
                  selectedCategory === category
                    ? "bg-gold text-jet-black shadow-gold"
                    : "bg-card text-foreground hover:bg-gold/10 hover:shadow-md glass-card"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={`${image.src}-${index}`}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setLightboxIndex(index)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="w-full aspect-[4/3] object-cover block transition-transform duration-500 ease-in-out group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-gold text-jet-black text-xs font-medium rounded-full mb-2">
                      {image.category}
                    </span>
                    <p className="body-refined text-white text-sm line-clamp-2">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 text-white hover:text-gold transition-colors z-10"
            onClick={closeLightbox}
          >
            <X size={32} />
          </button>

          {/* Left arrow */}
          {lightboxIndex > 0 && (
            <button
              className="absolute left-4 md:left-8 p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110 z-10"
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
            >
              <ChevronLeft size={48} />
            </button>
          )}

          {/* Image */}
          <img
            src={filteredImages[lightboxIndex].src}
            alt={filteredImages[lightboxIndex].alt}
            width={filteredImages[lightboxIndex].width}
            height={filteredImages[lightboxIndex].height}
            loading="lazy"
            decoding="async"
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Right arrow */}
          {lightboxIndex < filteredImages.length - 1 && (
            <button
              className="absolute right-4 md:right-8 p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110 z-10"
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
            >
              <ChevronRight size={48} />
            </button>
          )}

          {/* Image counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm font-medium">
            {lightboxIndex + 1} / {filteredImages.length}
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-24 relative overflow-hidden" style={{ backgroundColor: '#F8F9FA' }}>
        <ScrollReveal className="container mx-auto px-4 text-center relative z-10">
          <h2 className="heading-display text-3xl md:text-4xl mb-6" style={{ color: '#1B4D3E' }}>
            Ready to Create Your Own Memories?
          </h2>
          <p className="body-refined text-[#333333] text-lg mb-8 max-w-2xl mx-auto">
            Book your Shikara boat tour today and experience the beauty of Alleppey firsthand.
          </p>
          <a
            href={packageEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-jet-black font-semibold px-8 py-4 rounded-lg btn-gold-glow"
          >
            Book via WhatsApp
          </a>
        </ScrollReveal>
      </section>
    </Layout>
  );
}