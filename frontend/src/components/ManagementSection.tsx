import React from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { getFileUrl } from "@/api";

interface Member {
  id: number;
  name: string;
  role: string;
  category: "commissioner" | "deputy" | "assistant" | "director" | string;
  image_path?: string;
  email?: string;
}

interface ManagementSectionProps {
  management?: Member[];
}

const ManagementSection = ({ management = [] }: ManagementSectionProps) => {
  if (!management || management.length === 0) return null;

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop";
  };

  const commissioner = management.find((m) => m.category === "commissioner");
  const deputies = management.filter((m) => m.category === "deputy");
  const assistants = management.filter((m) => m.category === "assistant");
  const directors = management.filter((m) => m.category === "director");

  return (
    <section id="management" className="section-padding bg-background relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30">
             <div className="absolute top-20 right-10 w-64 h-64 bg-safari-green/5 blur-[100px] rounded-full" />
             <div className="absolute bottom-20 left-10 w-96 h-96 bg-safari-gold/5 blur-[120px] rounded-full" />
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-safari-gold font-black text-xs uppercase tracking-[0.3em] block mb-4 italic"
          >
            Leadership & Governance
          </motion.span>
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-3xl md:text-5xl font-black text-foreground font-montserrat uppercase mb-6 tracking-tight"
          >
            Executive <span className="text-safari-green italic">Management</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto font-medium"
          >
            Guided by technical expertise and strategic vision, our executive team oversees the sustainable management of Tanzania's wildlife resources.
          </motion.p>
        </div>

        {/* Commissioner Area */}
        {commissioner && (
          <div className="flex justify-center mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="w-full max-w-xl bg-card rounded-[40px] p-10 md:p-14 shadow-2xl border-t-8 border-safari-green text-center group relative pt-24"
            >
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-slate-200 flex items-center justify-center transition-transform group-hover:scale-105 duration-500">
                <img
                  src={getFileUrl(commissioner.image_path) || "/images/member/kabange.jpg"}
                  alt={commissioner.name}
                  className="w-full h-full object-cover"
                  onError={handleImageError}
                />
              </div>
              <h3 className="text-3xl font-black text-card-foreground uppercase font-montserrat mb-2 leading-tight">
                {commissioner.name}
              </h3>
              <p className="text-safari-green font-black uppercase tracking-widest text-base italic mb-4">
                {commissioner.role}
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded-full border border-border text-muted-foreground text-sm font-medium">
                <Globe className="w-4 h-4" /> {commissioner.email || "cc@tawa.go.tz"}
              </div>
            </motion.div>
          </div>
        )}

        {/* Deputies */}
        {deputies.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {deputies.map((deputy, idx) => (
              <motion.div
                key={deputy.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-card p-10 rounded-[40px] border border-white/10 shadow-lg hover:shadow-2xl transition-all flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-card rounded-full flex items-center justify-center mb-8 group-hover:scale-105 transition-all duration-500 overflow-hidden relative border-2 border-white/10 shadow-md">
                  <img
                    src={getFileUrl(deputy.image_path) || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop"}
                    alt={deputy.name}
                    className="w-full h-full object-cover"
                    onError={handleImageError}
                  />
                </div>
                <h4 className="font-black text-card-foreground text-lg leading-tight mb-3 uppercase font-montserrat">
                  {deputy.name}
                </h4>
                <p className="text-xs font-black uppercase tracking-widest text-safari-green leading-relaxed">
                  {deputy.role}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Assistants */}
        {assistants.length > 0 && (
          <div className="flex flex-col items-center mb-20">
             <h3 className="text-xl font-bold text-muted-foreground uppercase font-montserrat tracking-widest mb-10">Assistant Conservation Commissioners</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
                {assistants.map((acc, idx) => (
                  <motion.div
                    key={acc.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ y: -5 }}
                    className="bg-card p-6 rounded-[32px] border border-white/10 shadow-sm hover:shadow-xl transition-all flex items-center gap-6 group"
                  >
                     <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center overflow-hidden relative border-2 border-border shrink-0 group-hover:scale-105 transition-all duration-500">
                        <img loading="lazy" decoding="async" 
                            src={getFileUrl(acc.image_path) || "https://images.unsplash.com/photo-1544005313-94ddf0286df2"} 
                            alt={acc.name} 
                            className="w-full h-full object-cover relative z-10" 
                            onError={handleImageError} 
                        />
                     </div>
                     <div className="text-left">
                        <h4 className="font-black text-card-foreground text-base leading-tight mb-1 uppercase font-montserrat">{acc.name}</h4>
                        <p className="text-[10px] font-black uppercase tracking-widest text-safari-green leading-snug">{acc.role}</p>
                     </div>
                  </motion.div>
                ))}
             </div>
          </div>
        )}

        {/* Directors */}
        {directors.length > 0 && (
            <div className="flex flex-col items-center">
                <h3 className="text-xl font-bold text-muted-foreground uppercase font-montserrat tracking-widest mb-10">Directors & Senior Managers</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
                    {directors.map((dir, idx) => (
                         <motion.div
                            key={dir.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.05 }}
                            whileHover={{ y: -5 }}
                            className="bg-card p-6 rounded-3xl border border-white/10 shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center group"
                         >
                            <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center overflow-hidden mb-4 border border-border group-hover:scale-105 transition-all">
                                <img loading="lazy" decoding="async" 
                                    src={getFileUrl(dir.image_path) || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"} 
                                    alt={dir.name} 
                                    className="w-full h-full object-cover" 
                                    onError={handleImageError} 
                                />
                            </div>
                            <h4 className="font-bold text-card-foreground text-sm leading-tight mb-1 uppercase font-montserrat">{dir.name}</h4>
                            <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">{dir.role}</p>
                         </motion.div>
                    ))}
                </div>
            </div>
        )}
      </div>
    </section>
  );
};

export default ManagementSection;
