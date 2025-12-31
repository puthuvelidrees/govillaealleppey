import { Layout } from "@/components/layout/Layout";
import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { ImageWithSkeleton } from "@/components/ui/image-skeleton";
import { ParallaxHero } from "@/components/ui/parallax";
// Tour images
const tourFamilyBoat = "/images/tour-family-boat.jpg";
const tourSunsetBaby = "/images/tour-sunset-baby.jpg";
const tourFamilySunset = "/images/tour-family-sunset.jpg";
const tourBackwaters = "/images/tour-backwaters.jpg";
const tourShikara = "/images/tour-shikara.jpg";
const tourHappyGuest = "/images/tour-happy-guest.jpg";
const tourSunset2 = "/images/tour-sunset-2.jpg";
const tourEaglePoint = "/images/tour-eagle-point.jpg";
const tourHappyGroup = "/images/tour-happy-group.jpg";
const tourSunset = "/images/tour-sunset.jpg";

const galleryImages = [
  {
    src: tourFamilyBoat,
    alt: "Happy family enjoying Shikara boat ride",
    category: "Guests",
  },
  {
    src: tourSunsetBaby,
    alt: "Beautiful sunset moment with baby on the backwaters",
    category: "Sunset",
  },
  {
    src: tourFamilySunset,
    alt: "Family watching sunset over Kerala backwaters",
    category: "Guests",
  },
  {
    src: tourBackwaters,
    alt: "Traditional houseboats on Alleppey backwaters at dusk",
    category: "Scenery",
  },
  {
    src: tourShikara,
    alt: "Scenic panorama of Kerala backwaters with blue sky",
    category: "Scenery",
  },
  {
    src: tourHappyGuest,
    alt: "Guest enjoying birds flying over the backwaters",
    category: "Guests",
  },
  {
    src: tourSunset2,
    alt: "Romantic couple sunset cruise on Shikara boat",
    category: "Sunset",
  },
  {
    src: tourEaglePoint,
    alt: "Eagle feeding experience at Eagle Point",
    category: "Eagle Point",
  },
  {
    src: tourHappyGroup,
    alt: "Happy group of guests on Shikara tour",
    category: "Guests",
  },
  {
    src: tourSunset,
    alt: "Golden sunset with palm silhouettes over backwaters",
    category: "Sunset",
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
      {/* Hero with Parallax */}
      <ParallaxHero imageSrc={tourFamilyBoat} speed={0.3} overlayOpacity={0.4}>
        <ScrollReveal className="container mx-auto px-4 text-center relative">
          <div className="grain-overlay" />
          <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
            Our Gallery
          </p>
          <h1 className="heading-display text-white mb-6">
            Moments on the <span className="text-gradient-gold">Backwaters</span>
          </h1>
          <p className="body-refined text-white/80 text-lg max-w-2xl mx-auto">
            Explore stunning visuals from our Shikara boat tours through Alleppey's enchanting waterways.
          </p>
          <div className="divider-gold mx-auto mt-8" />
        </ScrollReveal>
      </ParallaxHero>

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

      {/* Gallery Grid */}
      <section className="py-16 relative">
        <div className="grain-overlay" />
        <div className="container mx-auto px-4">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <StaggerItem key={index}>
                <div
                  className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer card-glass-premium img-hover-zoom"
                  onClick={() => setLightboxIndex(index)}
                >
                  <ImageWithSkeleton
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-block px-3 py-1 bg-gold text-jet-black text-xs font-medium rounded-full mb-2">
                        {image.category}
                      </span>
                      <p className="body-refined text-white text-sm">{image.alt}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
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
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="grain-overlay" />
        <ScrollReveal className="container mx-auto px-4 text-center relative z-10">
          <h2 className="heading-display text-3xl md:text-4xl text-white mb-6">
            Ready to Create Your Own Memories?
          </h2>
          <p className="body-refined text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Book your Shikara boat tour today and experience the beauty of Alleppey firsthand.
          </p>
          <a
            href="https://wa.me/919995519860?text=Hello! I'm interested in booking a Shikara boat tour."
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
