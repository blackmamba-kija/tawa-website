import React from "react";
import { motion } from "framer-motion";
import { Star, ArrowRight, ShieldCheck, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import OptimizedImage from "./OptimizedImage";

interface ExclusiveSafarisSectionProps {
  destinations?: any[];
}

const ExclusiveSafarisSection = ({ destinations = [] }: ExclusiveSafarisSectionProps) => {
  if (!destinations || destinations.length === 0) return null;

  return (
    <section className="py-8 md:py-12 bg-[#FDFCF8] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
         <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-safari-gold/20 blur-[120px] rounded-full" />
         <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-safari-green/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="flex items-center justify-center gap-2 text-safari-gold font-black text-[10px] uppercase tracking-[0.4em] mb-2">
            <Star className="w-3 h-3 fill-current" />
            Field Explorations
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-[#0A1A0F] uppercase tracking-tighter font-montserrat">
            Premier <span className="text-safari-gold">Destinations</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.slice(0, 6).map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group"
            >
              <Link to={`/destinations/${dest.id}`} className="block">
                <div className="relative h-[180px] rounded-xl overflow-hidden mb-3 shadow-sm border border-black/5 bg-slate-100">
                  <OptimizedImage
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    containerClassName="w-full h-full"
                  />
                  {/* Category Badge on Image */}
                  <div className="absolute top-2 left-2 z-20">
                     <span className="px-2 py-0.5 rounded bg-black/40 backdrop-blur-md text-white text-[7px] font-black uppercase tracking-widest">
                        {dest.category}
                     </span>
                  </div>
                </div>

                <div className="px-1">
                  <h3 className="text-sm md:text-base font-bold text-[#0A1A0F] uppercase tracking-tight group-hover:text-safari-gold transition-colors leading-tight mb-1">
                    {dest.name}
                  </h3>
                  <div className="flex items-center gap-2 text-[#0A1A0F]/50 text-[8px] font-bold uppercase tracking-widest">
                    <span>Explore Field</span>
                    <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="mt-6 text-center"
        >
           <Link to="/destinations" className="inline-flex items-center gap-2 text-black/40 hover:text-safari-gold font-black uppercase tracking-[0.2em] text-[8px] transition-all group">
              Entire Collection <Compass className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform" />
           </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ExclusiveSafarisSection;
