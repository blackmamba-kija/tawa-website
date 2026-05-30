import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { getFileUrl } from "../api";
import { Link } from "react-router-dom";

interface Slide {
  id?: number;
  type?: "image" | "youtube" | "video" | string;
  image_path?: string;
  youtube_url?: string;
  video_path?: string;
  title?: string;
  subtitle?: string;
  destination?: {
    id: number;
    name: string;
  };
}

interface HeroSectionProps {
  sliders?: Slide[];
}

// Extracts the YouTube video ID from any standard YouTube URL
function extractYouTubeId(url: string): string | null {
  const m = url.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}



const DEFAULT_SLIDE: Slide = {
  type: "video", // default uses local background video
  video_path: "/background%20video/video%20wamimbiki.mp4#t=13",
  title: "Discover the Wild Heart of Tanzania",
  subtitle:
    "Explore 13 pristine game reserves spanning over 100,000 km² of untouched African wilderness. Where conservation meets adventure.",
};

const HeroSection = ({ sliders = [] }: HeroSectionProps) => {
  const slides: Slide[] = sliders.length > 0 ? sliders : [DEFAULT_SLIDE];
  const [current, setCurrent] = useState(0);

  const slide = slides[current];
  const isYoutube = slide.type === "youtube" && !!slide.youtube_url;
  const isNativeVideo = slide.type === "video";

  const next = useCallback(
    () => setCurrent((p) => (p + 1) % slides.length),
    [slides.length]
  );
  const prev = () => setCurrent((p) => (p - 1 + slides.length) % slides.length);

  // Auto-advance every 8 s (skip for video slides — let them play)
  useEffect(() => {
    if (isYoutube || isNativeVideo) return;
    const t = setInterval(next, 8000);
    return () => clearInterval(t);
  }, [current, isYoutube, isNativeVideo, next]);

  const displayTitle =
    slide.title || "Discover the Wild Heart of Tanzania";
  const displaySubtitle =
    slide.subtitle ||
    "Explore 13 pristine game reserves spanning over 100,000 km² of untouched African wilderness.";

  // Build YouTube embed src
  const ytId = isYoutube ? extractYouTubeId(slide.youtube_url!) : null;
  const ytSrc = ytId
    ? `https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1`
    : null;

  return (
    <section
      id="home"
      className="relative h-[94vh] flex items-center overflow-hidden text-white pt-16"
    >
      {/* ── Background Layer ─────────────────────────────── */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {isYoutube && ytSrc ? (
            // YouTube iFrame background
            <motion.div
              key={`yt-${current}`}
              className="absolute inset-0 bg-black"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <iframe
                src={ytSrc}
                className="absolute w-[177.78vh] min-w-full min-h-[56.25vw] h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none border-0"
                allow="autoplay; encrypted-media"
                allowFullScreen={false}
                title="hero-background-youtube"
              />
            </motion.div>
          ) : isNativeVideo ? (
            // Local Video background
            <motion.div
              key={`vid-${current}`}
              className="absolute inset-0 bg-black"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                poster={getFileUrl("/images/front-page/hero-main.jpg")}
                onCanPlay={(e) =>
                  ((e.target as HTMLVideoElement).style.opacity = "1")
                }
                style={{ opacity: 0, transition: "opacity 1s ease" }}
              >
                <source
                  src={getFileUrl(slide.video_path)}
                  type={slide.video_path?.endsWith('.webm') ? 'video/webm' : 'video/mp4'}
                />
              </video>
            </motion.div>
          ) : (
            // Photo Background
            <motion.div
              key={`img-${current}`}
              className="absolute inset-0 bg-black"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
            >
              {/* Static image / Ken Burns */}
              <motion.img
                src={getFileUrl(slide.image_path || "/images/front-page/hero-main.jpg")}
                alt={displayTitle}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 8, ease: "easeOut" }}
                loading="eager"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Overlays */}
        <div className="hero-overlay absolute inset-0 mix-blend-multiply opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-safari-dark/80 via-transparent to-safari-dark/10" />
      </div>

      {/* ── Progress Bar ─────────────────────────────────── */}
      {slides.length > 1 && (
        <motion.div
          key={`pb-${current}`}
          className="absolute top-0 left-0 h-[3px] bg-safari-gold z-30 shadow-[0_0_10px_#c39944]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 8, ease: "linear" }}
        />
      )}

      {/* ── Content ──────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${current}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-3xl"
          >
            {slide.id?.toString().startsWith('dest-') && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-safari-gold text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-safari-gold/20 border border-white/20"
              >
                <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                Featured Sanctuary
              </motion.div>
            )}
            <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-primary-foreground leading-[1] sm:leading-[1.1] mb-6 overflow-wrap-anywhere break-words">
              {displayTitle.split(" ").map((word, i) =>
                word.toLowerCase() === "wild" ||
                  word.toLowerCase() === "heart" ? (
                  <span key={i} className="text-safari-gold italic block sm:inline">
                    {" "}
                    {word}{" "}
                  </span>
                ) : (
                  <span key={i}> {word}</span>
                )
              )}
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/80 font-body max-w-xl mb-10 leading-relaxed">
              {displaySubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to={slide.destination ? `/destinations/${slide.destination.id}` : "/destinations"}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg gold-gradient text-primary-foreground font-semibold text-base transition-transform hover:scale-105 shadow-[0_8px_30px_rgba(234,180,5,0.4)] mirror-shine"
              >
                {slide.destination ? `Explore ${slide.destination.name}` : "Explore Destinations"}
              </Link>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-primary-foreground/30 text-primary-foreground font-medium text-base backdrop-blur-sm hover:bg-primary-foreground/10 transition-colors"
              >
                <Play className="w-5 h-5" />
                Learn More
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Slide controls ───────────────────────────────── */}
        {slides.length > 1 && (
          <div className="absolute bottom-8 right-4 sm:right-8 flex items-center gap-3 z-20">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-safari-gold/60 hover:border-safari-gold transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-400 border border-white/20 ${i === current
                    ? "w-7 h-2 bg-safari-gold shadow-[0_0_8px_#c39944]"
                    : "w-2 h-2 bg-white/40 hover:bg-white/70"
                    }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-safari-gold/60 hover:border-safari-gold transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-primary-foreground/60" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
