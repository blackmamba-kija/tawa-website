import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Star, ArrowRight, Compass, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import OptimizedImage from "./OptimizedImage";

interface ExclusiveSafarisSectionProps {
  destinations?: any[];
}

// 3D tilt magnetic card component
const TiltCard = ({ dest, i }: { dest: any; i: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 18 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);
  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), springConfig);
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Floating bobbing for idle state
  const floatDelay = i * 0.3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Idle floating animation wrapper */}
      <motion.div
        animate={{
          y: [0, -8, 0],
          filter: ["drop-shadow(0 6px 18px rgba(95,127,46,0.12))", "drop-shadow(0 18px 32px rgba(95,127,46,0.28))", "drop-shadow(0 6px 18px rgba(95,127,46,0.12))"],
        }}
        transition={{
          duration: 3 + (i % 3) * 0.5,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
          delay: floatDelay,
        }}
      >
        {/* 3D tilt wrapper */}
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            perspective: 1000,
          }}
          className="group relative"
        >
          <Link to={`/destinations/${dest.id}`} className="block">
            {/* Card */}
            <div className="relative rounded-2xl overflow-hidden border border-border bg-card shadow-md transition-all duration-300 group-hover:border-primary/40">

              {/* Dynamic glare/spotlight effect */}
              <motion.div
                className="absolute inset-0 z-10 pointer-events-none rounded-2xl"
                style={{
                  background: useTransform(
                    [glowX, glowY],
                    ([x, y]: number[]) =>
                      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.18) 0%, transparent 65%)`
                  ),
                }}
              />

              {/* Image */}
              <div className="relative h-[150px] overflow-hidden bg-muted">
                <OptimizedImage
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                  containerClassName="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Floating category badge */}
                <motion.div
                  className="absolute top-2.5 left-2.5 z-20"
                  style={{ translateZ: 20 }}
                >
                  <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[7px] font-black uppercase tracking-widest border border-white/10">
                    {dest.category}
                  </span>
                </motion.div>

                {/* Number badge */}
                <motion.div
                  className="absolute top-2.5 right-2.5 z-20 w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-emerald-600 text-white font-montserrat font-black text-[9px] flex items-center justify-center shadow-lg border border-white/20"
                  style={{ translateZ: 24 }}
                >
                  {i + 1}
                </motion.div>
              </div>

              {/* Card body */}
              <div className="p-3" style={{ transform: "translateZ(0px)" }}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-montserrat font-black text-foreground uppercase tracking-tight group-hover:text-primary transition-colors leading-tight mb-1">
                      {dest.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-muted-foreground text-[8px] font-bold uppercase tracking-widest">
                      <MapPin className="w-2.5 h-2.5 text-primary/60" />
                      <span>Explore Field</span>
                    </div>
                  </div>
                  <motion.div
                    className="shrink-0 w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300"
                    whileHover={{ scale: 1.15 }}
                  >
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </motion.div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const ExclusiveSafarisSection = ({ destinations = [] }: ExclusiveSafarisSectionProps) => {
  if (!destinations || destinations.length === 0) return null;

  return (
    <section className="py-8 md:py-12 bg-background relative overflow-hidden transition-colors duration-300">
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
          className="text-center mb-10"
        >
          <span className="flex items-center justify-center gap-2 text-safari-gold font-black text-[10px] uppercase tracking-[0.4em] mb-2">
            <Star className="w-3 h-3 fill-current" />
            Field Explorations
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-foreground uppercase tracking-tighter font-montserrat">
            Premier <span className="text-safari-gold">Destinations</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest, i) => (
            <TiltCard key={dest.id} dest={dest} i={i} />
          ))}
        </div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="mt-8 text-center"
        >
           <Link to="/destinations" className="inline-flex items-center gap-2 text-muted-foreground hover:text-safari-gold font-black uppercase tracking-[0.2em] text-[8px] transition-all group">
              Entire Collection <Compass className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform" />
           </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ExclusiveSafarisSection;
