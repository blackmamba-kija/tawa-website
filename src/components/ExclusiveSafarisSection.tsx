import React from "react";
import { motion } from "framer-motion";
import { Star, ArrowRight, ShieldCheck, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import OptimizedImage from "./OptimizedImage";

interface ExclusiveSafarisSectionProps {
  destinations?: any[];
}

const ExclusiveSafarisSection = ({ destinations = [] }: ExclusiveSafarisSectionProps) => {
  // Filter destinations that have exclusive tours or are featured prominently
  // For now, we take destinations passed from homeData
  if (!destinations || destinations.length === 0) return null;

  return (
    <section className="section-padding bg-[#FDFCF8] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
         <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-safari-gold/20 blur-[120px] rounded-full" />
         <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-safari-green/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="flex items-center justify-center gap-2 text-safari-gold font-black text-xs uppercase tracking-[0.4em] mb-4">
            <Star className="w-4 h-4 fill-current" />
            Field Explorations
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-[#0A1A0F] uppercase tracking-tighter mb-6 font-montserrat">
            Premier <span className="text-safari-gold">Destinations</span>
          </h2>
          <p className="max-w-2xl mx-auto text-[#0A1A0F]/60 text-lg font-medium leading-relaxed">
            Discover Tanzania's most prestigious and preserved wilderness areas. Meticulously curated gateways to the heart of Africa's natural heritage.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.slice(0, 6).map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative min-h-[500px] h-auto rounded-[2.5rem] overflow-hidden border border-white/5 bg-white/5 hover:border-safari-gold/30 transition-all duration-700"
            >
              <Link to={`/destinations/${dest.id}`} className="absolute inset-0 z-10">
                <span className="sr-only">View details for {dest.name}</span>
              </Link>
              
              <OptimizedImage
                src={dest.image}
                alt={dest.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                containerClassName="absolute inset-0 w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              {/* Top Badge */}
              <div className="absolute top-8 left-8 z-20">
                 <div className="px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-safari-gold" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest leading-none">Official TAWA Exclusive</span>
                 </div>
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-8 md:p-10 bg-gradient-to-t from-black/95 via-black/40 to-transparent min-h-[500px]">
                <span className="text-safari-gold text-xs font-black uppercase tracking-[0.2em] mb-2 drop-shadow-md">{dest.category}</span>
                <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4 transition-colors group-hover:text-safari-gold leading-none drop-shadow-xl line-clamp-2">
                  {dest.name}
                </h3>
                
                <div className="flex flex-wrap gap-2 mb-8">
                   {(dest.tours || []).sort((a:any, b:any) => (b.is_exclusive ? 1 : 0) - (a.is_exclusive ? 1 : 0)).slice(0, 3).map((tour: any, j: number) => (
                      <span key={j} className={`text-[9px] font-black px-3 py-1.5 rounded-full border uppercase tracking-tighter shadow-sm whitespace-nowrap overflow-hidden text-ellipsis max-w-[150px] ${tour.is_exclusive ? 'bg-safari-gold text-black border-safari-gold' : 'bg-white/10 text-white border-white/20'}`}>
                         {typeof tour === 'string' ? tour : tour.name}
                      </span>
                   ))}
                </div>

                <div className="w-full py-4 bg-safari-gold text-white font-black uppercase tracking-widest text-xs rounded-2xl flex items-center justify-center gap-3 group-hover:bg-white group-hover:text-black transition-all shadow-2xl relative z-20 pointer-events-none">
                  Discover the Experience
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="mt-16 text-center"
        >
           <Link to="/destinations" className="inline-flex items-center gap-4 text-white/40 hover:text-safari-gold font-black uppercase tracking-[0.3em] text-[10px] transition-all group">
              View Entire Collection <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform" />
           </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ExclusiveSafarisSection;
