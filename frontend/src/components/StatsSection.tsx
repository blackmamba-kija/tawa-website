import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TreePine, Binoculars, PawPrint, Users, MapPin } from "lucide-react";

const stats = [
  { icon: TreePine, value: 13, suffix: "", label: "Game Reserves", prefix: "" },
  { icon: Binoculars, value: 100, suffix: "K+", label: "Square Kilometers", prefix: "" },
  { icon: PawPrint, value: 500, suffix: "+", label: "Wildlife Species", prefix: "" },
  { icon: Users, value: 250, suffix: "K", label: "Annual Visitors", prefix: "" },
];

function AnimatedCounter({ target, suffix, prefix }: { target: number; suffix: string; prefix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          let start = 0;
          const duration = 2000;
          const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, started]);

  return (
    <div ref={ref} className="font-display font-bold text-4xl md:text-5xl text-primary">
      {prefix}{count}{suffix}
    </div>
  );
}

interface StatsItem {
  label: string;
  value: string | number;
  suffix?: string;
  prefix?: string;
}

interface StatsSectionProps {
  items?: StatsItem[];
}

const StatsSection = ({ items }: StatsSectionProps) => {
  const displayItems = items || [
    { label: "Game Reserves", value: 28, suffix: "", icon: TreePine },
    { label: "Square Kilometers", value: 163, suffix: "K+", icon: MapPin },
    { label: "Wildlife Species", value: 500, suffix: "+", icon: PawPrint },
    { label: "Annual Visitors", value: 250, suffix: "K", icon: Users },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {displayItems.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-card border border-white/10 shadow-xl mirror-shine p-8 text-center group hover:border-safari-gold/30 hover:shadow-2xl transition-all duration-500 rounded-3xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-safari-green/5 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-safari-green/10 transition-all duration-500">
                {stat.icon ? <stat.icon className="w-7 h-7 text-primary" /> : <Binoculars className="w-7 h-7 text-primary" />}
              </div>
              <AnimatedCounter target={Number(stat.value)} suffix={stat.suffix || ""} prefix={stat.prefix || ""} />
              <div className="h-0.5 w-12 bg-safari-gold/40 mx-auto my-4 transform group-hover:w-20 transition-all duration-500 rounded-full" />
              <p className="text-muted-foreground font-montserrat font-bold text-xs uppercase tracking-[0.2em]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
