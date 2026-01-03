import { Layout } from "@/components/layout/Layout";
import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ImageWithSkeleton } from "@/components/ui/image-skeleton";
import Masonry from "react-masonry-css";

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

// Image size types for masonry
type ImageSize = "tall" | "wide" | "square";

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
  size: ImageSize;
}

const galleryImages: GalleryImage[] = [
  {
    src: tourFamilyBoat,
    alt: "Family enjoying foldable roof Shikara boat ride in Kuttanadu narrow canals",
    category: "Guests",
    size: "wide",
  },
  {
    src: tourSunsetBaby,
    alt: "Sunset boat ride Alleppey backwaters with family",
    category: "Sunset",
    size: "tall",
  },
  {
    src: tourFamilySunset,
    alt: "Family watching sunset on Alleppey backwater cruise",
    category: "Guests",
    size: "square",
  },
  {
    src: tourBackwaters,
    alt: "Shikara vs Houseboat - foldable roof boat in narrow Kuttanadu canal",
    category: "Scenery",
    size: "tall",
  },
  {
    src: tourShikara,
    alt: "Best Alleppey Shikara ride - scenic Kuttanadu backwaters panorama",
    category: "Scenery",
    size: "wide",
  },
  {
    src: tourHappyGuest,
    alt: "Guest enjoying bird watching on Alleppey backwater cruise",
    category: "Guests",
    size: "square",
  },
  {
    src: tourSunset2,
    alt: "Romantic sunset cruise on Alleppey Shikara boat",
    category: "Sunset",
    size: "tall",
  },
  {
    src: tourEaglePoint,
    alt: "Eagle Point feeding experience during Kuttanadu boat tour",
    category: "Eagle Point",
    size: "wide",
  },
  {
    src: tourHappyGroup,
    alt: "Happy group on best Alleppey Shikara tour",
    category: "Guests",
    size: "square",
  },
  {
    src: tourSunset,
    alt: "Golden sunset with palm silhouettes on Alleppey backwaters",
    category: "Sunset",
    size: "tall",
  },
];

const categories = ["All", "Sunset", "Guests", "Scenery", "Eagle Point"];

// Masonry breakpoint columns
const breakpointColumnsObj = {
  default: 3,
  1024: 3,
  768: 2,
  640: 1,
};

// Get aspect ratio class based on size
const getAspectRatio = (size: ImageSize) => {
  switch (size) {
    case "tall":
      return "aspect-[3/4]";
    case "wide":
      return "aspect-[16/9]";
    case "square":
    default:
      return "aspect-[4/3]";
  }
};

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
      {/* Hero Section - Solid Dark Background */}
      <section className="bg-primary py-32 md:py-40 relative">
        <div className="grain-overlay" />
        <ScrollReveal className="container mx-auto px-4 text-center relative z-10">
          <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
            Our Gallery
          </p>
          <h1 className="heading-display text-white mb-6">
            Alleppey Backwater Tour <span className="text-gradient-gold">Gallery</span>
          </h1>
          <p className="body-refined text-white/70 text-lg max-w-2xl mx-auto">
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

      {/* Masonry Gallery Grid */}
      <section className="py-16 relative">
        <div className="grain-overlay" />
        <div className="container mx-auto px-4">
          <Masonry
            breakpointCols={breakpointColumnsObj}
            className="flex -ml-6 w-auto"
            columnClassName="pl-6 bg-clip-padding"
          >
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className={`mb-6 group relative overflow-hidden rounded-2xl cursor-pointer card-glass-premium img-hover-zoom ${getAspectRatio(image.size)}`}
                onClick={() => setLightboxIndex(index)}
              >
                <ImageWithSkeleton
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  containerClassName="w-full h-full"
                />
                {/* Always visible gradient and tags */}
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
          </Masonry>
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