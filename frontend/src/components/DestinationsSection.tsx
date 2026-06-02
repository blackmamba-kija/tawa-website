import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { getMediaUrl } from "../utils/media";
import { destinations as hardcodedDestinations } from "../data/destinations";
import OptimizedImage from "./OptimizedImage";

interface DestinationsSectionProps {
  destinations?: any[];
}

const DestinationsSection = ({ destinations: propDestinations }: DestinationsSectionProps) => {
  const [featuredDestinations, setFeaturedDestinations] = useState<any[]>(propDestinations || []);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Start with either provided props or empty array
    let currentDests = [...(propDestinations || [])];
    
    // Force include Wami-Mbiki and Pande to prevent them from disappearing
    const mustIncludeSlugs = ['wami-mbiki', 'pande', 'kijereshi', 'selous'];
    mustIncludeSlugs.forEach(slug => {
        if (!currentDests.find(f => f.slug === slug || f.id === slug)) {
            const fromHardcoded = hardcodedDestinations.find(d => d.id === slug);
            if (fromHardcoded) currentDests.push(fromHardcoded);
        }
    });

    if (propDestinations && propDestinations.length > 0) {
      setFeaturedDestinations(currentDests);
      setLoading(false);
      return;
    }

    // Always fetch from API as fallback when no prop destinations
    setLoading(true);
    api.getDestinations().then(res => {
      const allDests = Array.isArray(res.data) ? res.data : [];
      let filtered = allDests.filter((d: any) => d.is_featured);
      
      // Force include Wami-Mbiki and Pande if they aren't marked as featured
      const mustIncludeSlugs = ['wami-mbiki', 'pande', 'kijereshi', 'selous'];
      mustIncludeSlugs.forEach(slug => {
          if (!filtered.find(f => f.slug === slug || f.id === slug)) {
              // Try API first, fallback to hardcoded
              const fromApi = allDests.find(d => d.slug === slug || d.id === slug);
              const fromHardcoded = hardcodedDestinations.find(d => d.id === slug);
              if (fromApi) filtered.push(fromApi);
              else if (fromHardcoded) filtered.push(fromHardcoded);
          }
      });

      // Fallback: If no featured, show first 8
      if (filtered.length === 0) {
        filtered = allDests.slice(0, 8);
      }
      setFeaturedDestinations(filtered);
      setLoading(false);
    }).catch(err => {
      console.error("Failed to fetch destinations:", err);
      // Hard fallback on error
      setFeaturedDestinations(hardcodedDestinations.filter(d => ['wami-mbiki', 'pande', 'kijereshi', 'selous', 'grumeti'].includes(d.id)));
      setLoading(false);
    });
  }, [propDestinations]);

  if (loading) return null; // Only hide during loading, always show section once loaded

  return (
    <section id="destinations" className="py-6 md:py-10 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-safari-green/[0.02] to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-safari-gold font-black text-[9px] uppercase tracking-[0.2em]">TAWA Managed</span>
          <h2 className="text-xl md:text-2xl font-black text-foreground mt-1 mb-1">
            Premier <span className="text-safari-gold italic font-serif">Destinations</span>
          </h2>
        </motion.div>
      </div>

      {/* Rotating Single Line Carousel */}
      <div className="relative w-full overflow-hidden py-2">
        <div
          className="flex gap-4 px-4 animate-infinite-scroll pause-on-hover w-fit"
        >
          {/* Duplicate for infinite loop */}
          {[...featuredDestinations, ...featuredDestinations].map((dest, i) => (
            <Link to={`/destinations/${dest.id}`} key={`${dest.id}-${i}`} className="w-[180px] sm:w-[240px] shrink-0 block group">
              <div className="relative rounded-lg overflow-hidden cursor-pointer aspect-video shadow-sm mb-2 border border-black/5 bg-slate-100">
                <OptimizedImage
                  src={(() => {
                    const imgRaw = dest.image;
                    if (imgRaw && imgRaw.startsWith('http')) return imgRaw;
                    if (imgRaw && imgRaw.length > 5) return getMediaUrl(imgRaw);
                    if (dest.gallery && dest.gallery.length > 0) {
                      const g0 = dest.gallery[0];
                      const g0path = g0.image_path || g0.image;
                      if (g0path && g0path.startsWith('http')) return g0path;
                      return getMediaUrl(g0path);
                    }
                    return `/images/destinations/general/hero1-min.jpeg`;
                  })()}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
                <div className="absolute top-1.5 left-1.5 z-20">
                  <span className="px-1.5 py-0.5 rounded bg-black/40 backdrop-blur-md text-white text-[6px] font-black uppercase tracking-widest leading-none">
                    {dest.category}
                  </span>
                </div>
              </div>

              <div className="px-0.5">
                <h3 className="font-bold text-[#0A1A0F] text-xs md:text-sm leading-tight group-hover:text-safari-gold transition-colors truncate">
                  {dest.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-3"
      >
        <Link
          to="/destinations"
          className="text-black/30 hover:text-safari-gold font-black uppercase tracking-widest text-[7px] transition-all"
        >
          View All
        </Link>
      </motion.div>
    </section>
  );
};

export default DestinationsSection;
