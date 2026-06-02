import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Shield, MapPin } from "lucide-react";
import { api, getFileUrl } from "../api";

interface AboutSectionProps {
  title?: string;
  content?: string;
  image_1?: string;
  image_1_slider?: string[];
  image_2?: string;
  image_3?: string;
}

const AboutSection = ({ title, content, image_1, image_1_slider, image_2, image_3 }: AboutSectionProps) => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [latestNews, setLatestNews] = useState<any[]>([]);
  const [publications, setPublications] = useState<any[]>([]);

  useEffect(() => {
    api.getLatestNews().then(res => {
      const items = Array.isArray(res.data) ? res.data : [];
      setLatestNews(items.slice(0, 2));
    }).catch(() => { });
    api.getPublications().then(res => {
      const items = Array.isArray(res.data) ? res.data : [];
      setPublications(items.slice(0, 2));
    }).catch(() => { });
  }, []);

  const img1 = getFileUrl(image_1) || "/images/front-page/front2.jpg";
  const img2 = getFileUrl(image_2) || "/images/front-page/front4.webp";
  const img3 = getFileUrl(image_3) || "/images/front-page/front3.jpeg";

  const displayTitle = title || "Guardians of Tanzania's Wild Legacy";
  const displayContent = content || "The Tanzania Wildlife Management Authority (TAWA) is entrusted with the management and conservation of wildlife resources outside national parks. We oversee game reserves, game controlled areas, and wildlife management areas — protecting one of Africa's greatest natural treasures.";

  const sliderImages = React.useMemo(() => {
    if (!image_1_slider || (Array.isArray(image_1_slider) && image_1_slider.length === 0)) return [img1];
    return Array.isArray(image_1_slider) ? image_1_slider.map(img => getFileUrl(img)) : [getFileUrl(image_1_slider)];
  }, [image_1_slider, img1]);

  React.useEffect(() => {
    if (sliderImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [sliderImages]);

  const features = [
    {
      icon: Shield,
      title: "Conservation First",
      description: "Protecting Tanzania's wildlife heritage through sustainable management and anti-poaching efforts.",
    },
    {
      icon: MapPin,
      title: "28 Game Reserves",
      description: "Over 163,056.96 km² of pristine wilderness spanning diverse ecosystems across Tanzania.",
    },
    {
      icon: Leaf,
      title: "Eco-Tourism",
      description: "Promoting responsible tourism that benefits local communities and preserves biodiversity.",
    },
  ];

  return (
    <section id="about" className="section-padding bg-background overflow-hidden">
      <div className="max-w-[95%] xl:max-w-[1400px] mx-auto px-4 md:pl-4 md:pr-20">
        <div className="grid lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px] gap-6 lg:gap-8 items-start">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-safari-gold font-medium text-sm uppercase tracking-widest">About TAWA</span>
              <h2 className="section-title text-foreground mt-3 mb-6">
                {displayTitle.includes('Wild Legacy') ? (
                  <>Guardians of Tanzania's <span className="text-safari-gold italic">Wild Legacy</span></>
                ) : displayTitle}
              </h2>
              <div
                className="text-muted-foreground text-lg leading-relaxed mb-8 prose dark:prose-invert max-w-none whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: displayContent }}
              />

              <div className="space-y-6">
                {features.map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.15 }}
                    className="flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-lg safari-gradient flex items-center justify-center shrink-0">
                      <f.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground text-lg">{f.title}</h3>
                      <p className="text-muted-foreground text-sm mt-1">{f.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Image grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {/* ─── LARGE SLIDER ─── */}
              <div className="col-span-2 relative overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.2)] bg-muted h-[45vh] md:h-[54vh] group/slider">

                {/* Ken Burns images — all rendered, active one fades in on top */}
                {sliderImages.map((src, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0"
                    animate={{ opacity: i === currentSlide ? 1 : 0 }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                  >
                    <motion.img
                      src={src}
                      alt={`Wildlife scene ${i + 1}`}
                      animate={
                        i === currentSlide
                          ? { scale: 1, x: 0 }
                          : { scale: 1.08, x: 0 }
                      }
                      initial={{ scale: 1.15 }}
                      transition={{ duration: 6, ease: "easeOut" }}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading={i === 0 ? "eager" : "lazy"}
                    />
                  </motion.div>
                ))}

                {/* Subtle gradient layers — picture-first */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent pointer-events-none" />

                {/* Gold animated progress bar (top) */}
                {sliderImages.length > 1 && (
                  <motion.div
                    key={`bar-${currentSlide}`}
                    className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-[#c39944] via-yellow-300 to-[#c39944] z-20 shadow-[0_0_12px_#c39944]"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 5, ease: "linear" }}
                  />
                )}

                {/* Floating slide counter */}
                {sliderImages.length > 1 && (
                  <div className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c39944] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c39944]"></span>
                    </span>
                    <span className="text-white/80 text-[11px] font-black tracking-widest font-mono">
                      {String(currentSlide + 1).padStart(2, '0')} / {String(sliderImages.length).padStart(2, '0')}
                    </span>
                  </div>
                )}

                {/* Bottom caption area */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-5 flex items-end justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`caption-${currentSlide}`}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#c39944] block mb-1">Wildlife Scene</span>
                      <p className="text-white font-bold text-sm leading-tight drop-shadow-lg">Tanzania's Natural Heritage</p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Dot indicators */}
                  {sliderImages.length > 1 && (
                    <div className="flex gap-1.5">
                      {sliderImages.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentSlide(i)}
                          className={`rounded-full transition-all duration-500 border border-white/20 ${i === currentSlide
                              ? "w-8 h-2 bg-[#c39944] shadow-[0_0_8px_#c39944]"
                              : "w-2 h-2 bg-white/30 hover:bg-white/60"
                            }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Prev / Next arrows — visible on hover */}
                {sliderImages.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentSlide((p) => (p - 1 + sliderImages.length) % sliderImages.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-center hover:bg-[#c39944]/60 hover:border-[#c39944]"
                    >
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <button
                      onClick={() => setCurrentSlide((p) => (p + 1) % sliderImages.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-center hover:bg-[#c39944]/60 hover:border-[#c39944]"
                    >
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                  </>
                )}
              </div>

              {/* ─── BOTTOM TWO STATIC IMAGES ─── */}
              <div className="relative overflow-hidden rounded-2xl shadow-xl group/img2">
                <img
                  src={img2}
                  alt="Elephants at waterhole"
                  className="w-full h-[25vh] object-cover transition-transform duration-700 group-hover/img2:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover/img2:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-3 left-3 opacity-0 group-hover/img2:opacity-100 transition-all duration-500 translate-y-2 group-hover/img2:translate-y-0">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#c39944] bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">Game Reserve</span>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl shadow-xl group/img3">
                <img
                  src={img3}
                  alt="Tanzania Wilderness"
                  className="w-full h-[25vh] object-cover transition-transform duration-700 group-hover/img3:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover/img3:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-3 left-3 opacity-0 group-hover/img3:opacity-100 transition-all duration-500 translate-y-2 group-hover/img3:translate-y-0">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#c39944] bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">Wilderness</span>
                </div>
              </div>
            </motion.div>
          </div>{/* end inner 2-col grid */}

          {/* Right Sidebar — Latest Update + Publications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-6 sticky top-24 w-full"
          >
            {/* ── Latest News Card ── */}
            <div className="relative overflow-hidden rounded-3xl bg-[#0A1A0F] text-white shadow-2xl border border-white/10">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#c39944] opacity-[0.1] blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />

              {/* Card Header */}
              <div className="px-6 pt-6 pb-4 border-b border-white/5 flex items-center justify-between">
                <div>
                  <span className="inline-block px-2.5 py-1 bg-[#c39944]/20 text-[#c39944] text-[8px] font-black uppercase tracking-[0.3em] rounded-md mb-2">Latest Update</span>
                  <h4 className="font-outfit font-black text-base leading-tight">News &amp; Events</h4>
                </div>
                <Link to="/media-centre/news-events" className="shrink-0 flex items-center gap-1.5 text-[8px] font-black text-[#c39944] uppercase tracking-widest bg-white/5 px-3 py-2 rounded-xl border border-white/5 hover:bg-[#c39944] hover:text-black transition-all">
                  All News
                  <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </Link>
              </div>

              {/* News Items */}
              <div className="p-4 space-y-3">
                {(latestNews.length > 0 ? latestNews : [
                  { id: 1, title: 'TAWA Conservation Report 2024', slug: '', image: null, created_at: new Date().toISOString() },
                  { id: 2, title: 'Anti-Poaching Operations Update', slug: '', image: null, created_at: new Date().toISOString() },
                ]).map((news: any, i: number) => (
                  <Link
                    key={news.id || i}
                    to={news.slug ? `/news/${news.slug}` : '/media-centre/news-events'}
                    className="group/item flex gap-3 p-3 rounded-2xl hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-white/10"
                  >
                    {/* Thumbnail */}
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-white/5">
                      <img
                        src={getFileUrl(news.image || news.featured_image) || '/images/destinations/general/media-min.jpeg'}
                        alt={news.title}
                        className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                        onError={(e: any) => { e.target.src = '/images/destinations/general/media-min.jpeg'; }}
                      />
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-bold leading-snug text-white/80 line-clamp-2 group-hover/item:text-[#c39944] transition-colors mb-1.5">{news.title}</p>
                      <span className="text-[9px] text-white/30 font-medium">
                        {news.created_at ? new Date(news.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Recent'}
                      </span>
                      <div className="mt-2 flex items-center gap-1 text-[8px] font-black text-[#c39944] uppercase tracking-wider">
                        Read More
                        <svg className="w-2.5 h-2.5 group-hover/item:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* ── Publications Card ── */}
            <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-[#0D1A0F] shadow-2xl border border-[#c39944]/15">
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#c39944] opacity-[0.06] blur-3xl rounded-full translate-y-1/2 -translate-x-1/2" />

              {/* Card Header */}
              <div className="px-6 pt-6 pb-4 border-b border-black/5 dark:border-white/5 flex items-center justify-between">
                <div>
                  <div className="w-8 h-8 rounded-xl bg-[#c39944]/10 flex items-center justify-center mb-2">
                    <svg className="w-4 h-4 text-[#c39944]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                  </div>
                  <h4 className="font-outfit font-black text-base leading-tight text-foreground">Publications</h4>
                </div>
                <a href="/publications" className="shrink-0 flex items-center gap-1.5 text-[8px] font-black text-foreground uppercase tracking-widest border border-black/10 dark:border-white/10 px-3 py-2 rounded-xl hover:border-[#c39944] hover:text-[#c39944] transition-all">
                  All Docs
                  <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </a>
              </div>

              {/* Publication Items */}
              <div className="p-4 space-y-3">
                {(publications.length > 0 ? publications : [
                  { id: 1, title: 'Annual Report 2024', category: 'Financial Reports', cover_image: null },
                  { id: 2, title: 'TAWA Wildlife Brochure', category: 'Brochures', cover_image: null },
                ]).map((pub: any, i: number) => (
                  <a
                    key={pub.id || i}
                    href="/publications"
                    className="group/item flex gap-3 p-3 rounded-2xl hover:bg-[#c39944]/5 transition-all duration-300 border border-transparent hover:border-[#c39944]/20"
                  >
                    {/* Cover */}
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#c39944]/5 flex items-center justify-center border border-[#c39944]/10">
                      {pub.cover_image ? (
                        <img
                          src={getFileUrl(pub.cover_image)}
                          alt={pub.title}
                          className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                          onError={(e: any) => { e.target.style.display = 'none'; }}
                        />
                      ) : (
                        <svg className="w-6 h-6 text-[#c39944]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                      )}
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <span className="text-[8px] font-black text-[#c39944] uppercase tracking-widest">{pub.category || 'Publication'}</span>
                      <p className="text-[11px] font-bold leading-snug text-foreground line-clamp-2 group-hover/item:text-[#c39944] transition-colors mt-0.5 mb-1.5">{pub.title}</p>
                      <div className="flex items-center gap-1 text-[8px] font-black text-[#c39944] uppercase tracking-wider">
                        Access Hub
                        <svg className="w-2.5 h-2.5 group-hover/item:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

        </div>{/* end outer 3-col grid */}
      </div>
    </section>
  );
};

export default AboutSection;
