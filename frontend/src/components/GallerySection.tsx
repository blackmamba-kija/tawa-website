import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import OptimizedImage from "./OptimizedImage";

import { destinations } from "../data/destinations";

const photoDestinations = [
  "makuyuni", "mpanga", "pande", "kijereshi", "swagaswaga",
  "wami-mbiki", "lake-natron", "kilwa", "tabora-zoo", "ruhila-zoo",
  "kunduchi", "lundo"
];

const galleryImages = destinations
  .filter(d => photoDestinations.includes(d.id))
  .map(d => ({
    src: d.image,
    alt: d.name,
    category: d.category || "Photographic"
  }));

import { getMediaUrl } from "../utils/media";

interface GalleryImage {
  src: string;
  alt?: string;
  category?: string;
}

interface GallerySectionProps {
  title?: string;
  images?: GalleryImage[];
}

const GallerySection = ({ title, images }: GallerySectionProps) => {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const displayTitle = title || "Captured Moments";
  const displayImages = images || galleryImages;

  const getImageUrl = (src: string) => {
    return getMediaUrl(src);
  };

  return (
    <section id="gallery" className="section-padding bg-safari-sand text-foreground">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-safari-gold font-medium text-sm uppercase tracking-widest">Gallery</span>
          <h2 className="section-title text-foreground mt-3 mb-4">
            {displayTitle.includes('Moments') ? (
              <>Captured <span className="text-safari-gold italic">Moments</span></>
            ) : displayTitle}
          </h2>
          <p className="section-subtitle mx-auto">
            Stunning photography from Tanzania's most breathtaking game reserves.
          </p>
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {displayImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="break-inside-avoid group cursor-pointer relative rounded-2xl overflow-hidden"
              onClick={() => setLightbox(i)}
            >
              <OptimizedImage
                src={getImageUrl(img.src)}
                alt={img.alt}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-foreground font-display font-semibold text-lg">
                  {img.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] bg-foreground/95 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-primary-foreground" onClick={() => setLightbox(null)}>
            <X className="w-8 h-8" />
          </button>
          <img
            src={getImageUrl(displayImages[lightbox].src)}
            alt={displayImages[lightbox].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
