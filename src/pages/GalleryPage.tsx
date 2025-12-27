import { Layout } from "@/components/layout/Layout";
import { LazyImage } from "@/components/ui/lazy-image";
import { useState } from "react";
import { X } from "lucide-react";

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
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredImages =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-32 bg-emerald-dark">
        <div className="absolute inset-0 opacity-20">
          <img
            src={tourFamilyBoat}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
            Our Gallery
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Moments on the <span className="text-gold">Backwaters</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Explore stunning visuals from our Shikara boat tours through Alleppey's enchanting waterways.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-secondary sticky top-20 z-30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground hover:bg-primary/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
                onClick={() => setLightboxImage(image.src)}
              >
                <LazyImage
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  containerClassName="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-gold text-emerald-dark text-xs font-medium rounded-full mb-2">
                      {image.category}
                    </span>
                    <p className="text-white text-sm">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-gold transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={lightboxImage}
            alt="Full size view"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Ready to Create Your Own Memories?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Book your Shikara boat tour today and experience the beauty of Alleppey firsthand.
          </p>
          <a
            href="https://wa.me/919995519860?text=Hello! I'm interested in booking a Shikara boat tour."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-emerald-dark font-semibold px-8 py-4 rounded-lg transition-colors"
          >
            Book via WhatsApp
          </a>
        </div>
      </section>
    </Layout>
  );
}
