import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { getMediaUrl } from "../utils/media";
import { destinations } from "../data/destinations";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const categories = [
    "All",
    "Game Reserve",
    "Game Controlled Area",
    "WMA",
    "Ramsar Site",
    "Government Zoo",
    "Private Zoo",
    "Historical Site",
    "Others"
];

const DestinationsList = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [allDestinations, setAllDestinations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const hardcoded = destinations; // always our full list

        api.getDestinations().then(res => {
            const apiData: any[] = Array.isArray(res.data) ? res.data : [];

            // Build a lookup of API entries by slug for fast access
            const apiBySlug: Record<string, any> = {};
            apiData.forEach(d => { if (d.slug) apiBySlug[d.slug] = d; });

            // Merge: for every hardcoded destination, enrich with API data if available
            const merged = hardcoded.map(hc => {
                const api = apiBySlug[hc.id]; // hc.id === slug in hardcoded data
                if (!api) return { ...hc, _source: 'local' };

                // Resolve image: prefer DB image if it's a real URL, else use hardcoded
                const resolveImg = (raw: string | null | undefined) => {
                    if (!raw) return null;
                    if (raw.startsWith('http')) return raw;
                    return null; // will fall back to hc.image
                };
                const dbImage = resolveImg(api.image)
                    ?? (api.gallery?.length > 0 ? resolveImg(api.gallery[0]?.image_path) : null);

                return {
                    ...hc,                          // hardcoded base (always has image + content)
                    ...api,                         // DB overrides (slug, category, etc.)
                    id: hc.id,                      // keep frontend slug (used for routing)
                    image: dbImage || hc.image,     // prefer DB image, fall back to local
                    _source: 'api',
                };
            });

            // Also include any API-only destinations not in hardcoded list
            const hardcodedSlugs = new Set(hardcoded.map(h => h.id));
            apiData.forEach(d => {
                if (d.slug && !hardcodedSlugs.has(d.slug)) {
                    merged.push({ ...d, id: d.slug, _source: 'api-only' });
                }
            });

            setAllDestinations(merged);
            setLoading(false);
        }).catch(() => {
            // API failed — fall back entirely to hardcoded data
            setAllDestinations(hardcoded.map(d => ({ ...d, _source: 'local' })));
            setLoading(false);
        });
    }, []);

    const filteredDestinations = selectedCategory === "All"
        ? allDestinations
        : allDestinations.filter(dest => dest.category === selectedCategory);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col pt-[120px] md:pt-[180px]">
                <Navbar />
                <div className="flex-grow flex items-center justify-center">
                    <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background flex flex-col pt-[120px] md:pt-[180px]">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-grow w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <Link to="/" className="text-primary hover:text-[#5F7F2E] font-medium flex items-center justify-center gap-2 mb-6 transition-colors w-fit mx-auto">
                        <ArrowLeft className="w-5 h-5" /> Back to Home
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat mb-4">
                        Protected Areas
                    </h1>
                    <p className="text-lg text-muted-foreground mx-auto max-w-2xl mb-12">
                        Explore the vast and diverse protected areas managed by the Tanzania Wildlife Management Authority (TAWA), from world-class game reserves to vital wetlands and community-managed areas.
                    </p>
 
                    {/* Category Filter */}
                    <div className="relative group max-w-full">
                        <div className="flex overflow-x-auto pb-4 sm:flex-wrap justify-start sm:justify-center gap-3 mb-12 no-scrollbar scroll-smooth px-4">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all duration-300 whitespace-nowrap border-2 ${selectedCategory === cat
                                            ? "bg-primary border-primary text-white shadow-[0_10px_25px_-5px_rgba(95,127,46,0.4)] scale-105"
                                            : "bg-card/50 border-border/50 text-foreground/70 hover:border-primary/30 hover:text-primary"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <div className="absolute right-0 top-0 bottom-12 w-24 bg-gradient-to-l from-background via-background/80 to-transparent pointer-events-none sm:hidden" />
                    </div>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredDestinations.map((dest, i) => (
                            <motion.div
                                key={dest.id || dest.slug}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Link to={`/destinations/${dest.slug || dest.id}`}>
                                    <motion.div
                                        className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-square shadow-lg hover:shadow-2xl transition-all duration-300 bg-slate-100"
                                    >
                                        <img
                                            src={(() => {
                                                const img = dest.image;
                                                if (!img || img.length < 4) return '/images/destinations/general/hero1-min.jpeg';
                                                // Already a full absolute URL (from DB accessor or merge)
                                                if (img.startsWith('http')) return img;
                                                // Local static asset
                                                if (img.startsWith('/images/') || img.startsWith('/')) return img;
                                                // Raw storage path — process through getMediaUrl
                                                return getMediaUrl(img);
                                            })()}
                                            alt={`${dest.name} profile`}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            loading="lazy"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                // If common main.jpg fails, try secondary or placeholder
                                                if (target.src.includes('main.jpg')) {
                                                    target.src = "/images/destinations/general/hero1-min.jpeg";
                                                } else {
                                                    target.src = "/images/destinations/general/hero1-min.jpeg";
                                                }
                                            }}
                                        />
                                        <div className="overlay-gradient absolute inset-0 transition-opacity" />

                                        {/* Badge */}
                                        <div className="absolute top-4 left-4 flex flex-col gap-2">
                                            <span className="px-3 py-1 rounded-full bg-safari-gold text-primary-foreground text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm">
                                                {dest.category}
                                            </span>
                                            {dest.highlight && (
                                                <span className="px-3 py-1 rounded-full bg-white/20 text-white text-[10px] font-semibold backdrop-blur-md shadow-sm">
                                                    {dest.highlight}
                                                </span>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                            <h3 className="font-montserrat font-bold text-white text-xl md:text-2xl mb-1 line-clamp-2 break-words hyphens-auto">{dest.name}</h3>
                                            <p className="text-white/80 text-[10px] md:text-sm font-medium uppercase tracking-wider truncate">
                                                {dest.area && dest.area !== "N/A" ? dest.area : dest.category}
                                            </p>

                                            <div className="flex items-center gap-2 mt-4 text-safari-gold font-bold text-[10px] md:text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 uppercase tracking-widest">
                                                Explore Sanctuary <ArrowRight className="w-4 h-4" />
                                            </div>
                                        </div>
                                    </motion.div>
                                </Link>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default DestinationsList;
