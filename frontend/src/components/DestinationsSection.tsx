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
    <section id="destinations" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-safari-green/[0.02] to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-safari-gold font-black text-sm uppercase tracking-[0.3em]">Directly Managed by TAWA</span>
          <h2 className="section-title text-foreground mt-4 mb-6">
            Premier Photographic & <span className="text-safari-gold italic font-serif">Heritage Destinations</span>
          </h2>
          <p className="max-w-3xl mx-auto text-muted-foreground text-lg leading-relaxed font-medium">
            Discover the world's most protected sanctuaries and heritage sites, exclusively managed by TAWA for sustainable photographic tourism.
          </p>
        </motion.div>
      </div>

      {/* Rotating Single Line Carousel */}
      <div className="relative w-full overflow-hidden py-10">
        <div
          className="flex gap-8 px-4 animate-infinite-scroll pause-on-hover w-fit"
        >
          {/* Duplicate for infinite loop */}
          {[...featuredDestinations, ...featuredDestinations].map((dest, i) => (
            <Link to={`/destinations/${dest.id}`} key={`${dest.id}-${i}`} className="w-[280px] sm:w-[350px] shrink-0 block group perspective-1000">
              <motion.div
                whileHover={{ rotateY: 15, scale: 1.05 }}
                className="relative rounded-3xl overflow-hidden cursor-pointer aspect-[4/5] shadow-2xl transition-all duration-500 mirror-shine transform-gpu bg-slate-100"
              >
                <OptimizedImage
                  src={(() => {
                    const imgRaw = dest.image;
                    // Backend accessor returns full absolute URL already — use directly
                    if (imgRaw && imgRaw.startsWith('http')) return imgRaw;
                    if (imgRaw && imgRaw.length > 5) return getMediaUrl(imgRaw);
                    // Fallback to first gallery image
                    if (dest.gallery && dest.gallery.length > 0) {
                      const g0 = dest.gallery[0];
                      const g0path = g0.image_path || g0.image;
                      if (g0path && g0path.startsWith('http')) return g0path;
                      return getMediaUrl(g0path);
                    }
                    return `/images/destinations/general/hero1-min.jpeg`;
                  })()}
                  alt={`${dest.name} landscape`}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  containerClassName="w-full h-full"
                  onError={(e: any) => {
                    e.target.src = "/images/destinations/general/hero1-min.jpeg";
                  }}
                />
                <div className="overlay-gradient absolute inset-0 transition-opacity duration-500 group-hover:opacity-80" />

                {/* Badge */}
                <div className="absolute top-6 left-6 z-20">
                  <span className="px-4 py-1.5 rounded-full bg-safari-gold/90 text-white text-[10px] font-black uppercase tracking-widest backdrop-blur-md shadow-lg">
                    {dest.highlight || dest.category}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-display font-black text-white text-xl mb-2 drop-shadow-lg leading-tight group-hover:text-safari-gold transition-colors line-clamp-2 break-words">{dest.name}</h3>
                  <p className="text-white/80 text-[10px] font-bold uppercase tracking-widest">{dest.area !== "N/A" ? dest.area : dest.category}</p>
                  <div className="flex items-center gap-2 mt-5 text-safari-gold font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0">
                    Explore Entity <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <Link
          to="/destinations"
          className="group inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-safari-green text-white font-black hover:bg-safari-green/90 transition-all duration-300 uppercase tracking-widest text-xs shadow-xl hover:shadow-safari-green/20 hover:-translate-y-1"
        >
          Explore All 28 Reserves
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </section>
  );
};

export default DestinationsSection;
