import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { announcementsData } from '../data/announcements';
import { Link } from 'react-router-dom';

const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = React.useState(true);
  const [isHovered, setIsHovered] = React.useState(false);

  // Take the 4 most recent announcements
  const displayAnnouncements = announcementsData.slice(0, 4);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="fixed left-0 top-[35%] -translate-y-1/2 z-[100] hidden lg:flex items-center"
        >
          {/* 1. AMAZING: Elephant Aura Glow Background (Lighter slate) */}
          {!isHovered && (
            <motion.div
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -inset-10 bg-gradient-to-r from-[#4a4c4e]/60 to-transparent rounded-full blur-[60px] pointer-events-none z-[-1]"
            />
          )}

          {/* Main Floating Card */}
          <motion.div
            animate={{ 
              width: isHovered ? 340 : 60,
              height: isHovered ? 'auto' : 220,
              y: isHovered ? 0 : [0, -8, 0], // Levitating
              x: isHovered ? 0 : [0, 4, 0],   // Gentle sway
            }}
            transition={{ 
              type: "spring", 
              damping: 20, 
              stiffness: 100,
              y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
              x: { repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }
            }}
            className="bg-[#4a4c4e]/95 backdrop-blur-3xl border-r-[3px] border-y border-[#c39944] shadow-[0_20px_80px_rgba(0,0,0,0.6)] rounded-r-3xl overflow-hidden relative group select-none ring-1 ring-white/10"
          >
            {/* 2. AMAZING: Laser Glint */}
            <motion.div 
              animate={{ x: [-800, 1200] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "linear", repeatDelay: 4 }}
              className="absolute inset-x-0 top-0 h-full w-[120px] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[35deg] pointer-events-none z-20"
            />

            {/* Glowing Edge Light */}
            <motion.div 
              animate={{ 
                opacity: [0.5, 1, 0.5],
                boxShadow: isHovered ? "none" : ["0_0_10px_#c39944", "0_0_30px_#c39944", "0_0_10px_#c39944"]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute right-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#c39944] via-white to-[#c39944]"
            />

            <div className="p-3 flex flex-col h-full gap-4 relative z-10 w-full">
              {/* Header Title — shown only when expanded */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="w-full min-w-0"
                  >
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#c39944] block mb-0.5 truncate font-space">Media Portal</span>
                    <h3 className="text-white font-black text-[12px] uppercase tracking-tight leading-tight italic font-display">News &amp; Announcement</h3>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 3. AMAZING: Living Dual Labels */}
              {!isHovered && (
                <div className="flex-1 flex flex-row items-center justify-center gap-2 py-4 max-h-[160px]">
                  <motion.p 
                    animate={{ 
                      y: [0, -4, 0],
                      color: ["#c39944", "#ffffff", "#c39944"] 
                    }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                    className="font-black uppercase tracking-[0.4em] text-[9px] whitespace-nowrap [writing-mode:vertical-lr] select-none font-space"
                  >
                    Latest News
                  </motion.p>
                  <motion.p 
                    animate={{ 
                      y: [0, 4, 0],
                      color: ["#c39944", "#ffffff", "#c39944"]
                    }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1.75 }}
                    className="font-black uppercase tracking-[0.4em] text-[9px] whitespace-nowrap [writing-mode:vertical-lr] select-none font-space"
                  >
                    Announcement
                  </motion.p>
                </div>
              )}

              {/* Expanded Area: Content Items */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-4 py-1 w-full text-white"
                  >
                    <div className="max-h-[380px] overflow-y-auto pr-1 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-[#c39944]/30 scrollbar-track-transparent w-full">
                      {displayAnnouncements.map((announcement) => (
                        <Link 
                          key={announcement.id} 
                          to={`/media-centre/announcements/${announcement.id}`}
                          className="group/news flex gap-4 p-3 rounded-2xl bg-[#0b1b11]/20 hover:bg-[#1e4d2b]/40 border border-[#c39944]/20 transition-all duration-500 w-full overflow-hidden relative"
                        >
                          {/* Image Thumbnail */}
                          <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#c39944]/30 relative z-10 bg-[#1e4d2b]/40">
                            <img loading="lazy" decoding="async" 
                              src={announcement.image} 
                              alt={announcement.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover/news:scale-125"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = '/images/news/news1.jpeg'; // Fallback
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                          </div>

                          <div className="flex-1 min-w-0 relative z-10">
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="text-[8px] font-black uppercase tracking-widest text-[#c39944] bg-[#c39944]/20 px-2 py-0.5 rounded-full border border-[#c39944]/30 shrink-0">
                                {announcement.category}
                              </span>
                              <span className="text-white/40 text-[9px] font-bold">{announcement.date}</span>
                            </div>
                            <h4 className="text-white text-[12px] font-black leading-snug line-clamp-2 group-hover/news:text-[#c39944] transition-colors font-display">
                              {announcement.title}
                            </h4>
                          </div>

                          {/* Interactive Laser Glint for Items */}
                          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 -translate-x-full group-hover/news:translate-x-full transition-transform duration-1000" />
                        </Link>
                      ))}
                    </div>
                    
                    <Link to="/media-centre/announcements" className="group/btn relative mt-2 flex items-center justify-center gap-4 w-full py-5 rounded-2xl bg-gradient-to-r from-[#1e4d2b] to-[#4a4c4e] border-2 border-[#c39944]/60 text-white font-black text-[12px] uppercase tracking-widest transition-all shadow-[0_15px_45px_rgba(0,0,0,0.5)] hover:scale-[1.03] active:scale-[0.98] overflow-hidden">
                      <motion.div 
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[25deg]"
                      />
                      <span className="relative z-10">Open Media Portal</span>
                      <ArrowRight className="relative z-10 w-5 h-5 text-[#c39944] group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Close */}
            <AnimatePresence>
              {isHovered && (
                <button 
                  onClick={(e) => { e.stopPropagation(); setIsVisible(false); }}
                  className="absolute bottom-4 left-4 p-3 bg-red-500/10 hover:bg-red-500 text-white/30 hover:text-white rounded-full transition-all duration-300 group/close shadow-lg hover:shadow-[0_0_20px_#ef4444]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnnouncementBar;
