import { Layout } from "@/components/layout/Layout";
import { useState } from "react";
import { X } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1593693411515-c20261f58892?w=800&q=80",
    alt: "Traditional Shikara boat on Alleppey backwaters",
    category: "Boats",
  },
  {
    src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
    alt: "Serene backwater view with palm trees",
    category: "Scenery",
  },
  {
    src: "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80",
    alt: "Sunset over Kerala backwaters",
    category: "Sunset",
  },
  {
    src: "https://images.unsplash.com/photo-1584812918540-6d32b56a2426?w=800&q=80",
    alt: "Coconut palms lining the waterway",
    category: "Scenery",
  },
  {
    src: "https://images.unsplash.com/photo-1590767596442-7e6c6e20c7fd?w=800&q=80",
    alt: "Traditional Kerala houseboat",
    category: "Boats",
  },
  {
    src: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80",
    alt: "Morning mist on backwaters",
    category: "Scenery",
  },
  {
    src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    alt: "Villagers fishing in backwaters",
    category: "Culture",
  },
  {
    src: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=800&q=80",
    alt: "Golden sunset reflections",
    category: "Sunset",
  },
  {
    src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",
    alt: "Traditional Kerala landscape",
    category: "Scenery",
  },
  {
    src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
    alt: "Bird watching in backwaters",
    category: "Wildlife",
  },
];

const categories = ["All", "Boats", "Scenery", "Sunset", "Culture", "Wildlife"];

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
            src="https://images.unsplash.com/photo-1593693411515-c20261f58892?w=1920&q=80"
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
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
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
            src={lightboxImage.replace("w=800", "w=1600")}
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
