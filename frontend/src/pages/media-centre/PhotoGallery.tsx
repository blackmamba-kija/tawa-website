import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Image as ImageIcon, Camera, X, ZoomIn, ChevronLeft, ChevronRight, Grid3X3, LayoutGrid, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import OptimizedImage from "../../components/OptimizedImage";
import api from "../../api";
import { getMediaUrl } from "../../utils/media";

const PhotoGallery = () => {
    const [photoGalleryData, setPhotoGalleryData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState("All Photos");
    const [selectedItem, setSelectedItem] = useState<number | null>(null);
    const [visibleCount, setVisibleCount] = useState(12);
    const [viewMode, setViewMode] = useState<"masonry" | "grid">("masonry");

    useEffect(() => {
        const fetchGallery = async () => {
            try {
                const res = await api.getGallery();
                // Map API data to component structure
                const mapped = res.data.map((p: any) => ({
                    id: p.id,
                    category: p.category || "Wildlife",
                    title: p.title || "TAWA Gallery",
                    description: p.title || "Conservation in action",
                    image: getMediaUrl(p.image_path),
                    size: p.is_featured ? "large" : "standard",
                    location: "Tanzania",
                }));
                setPhotoGalleryData(mapped);
            } catch (error) {
                console.error("Error fetching gallery", error);
            } finally {
                setLoading(false);
            }
        };
        fetchGallery();
    }, []);

    const categories = ["All Photos", ...Array.from(new Set(photoGalleryData.map(item => item.category)))];

    const filteredItems = activeCategory === "All Photos"
        ? photoGalleryData
        : photoGalleryData.filter(item => item.category === activeCategory);

    const displayedItems = filteredItems.slice(0, visibleCount);

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 6);
    };

    const handlePrev = () => {
        if (selectedItem !== null && selectedItem > 0) {
            setSelectedItem(selectedItem - 1);
        }
    };

    const handleNext = () => {
        if (selectedItem !== null && selectedItem < displayedItems.length - 1) {
            setSelectedItem(selectedItem + 1);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px] lg:pt-[220px]">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-grow w-full">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <Link to="/" className="text-primary hover:text-[#5F7F2E] font-medium flex items-center justify-center gap-2 mb-6 transition-colors w-fit mx-auto">
                        <ArrowLeft className="w-5 h-5" /> Back to Home
                    </Link>
                    <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest mb-6">
                        <Camera className="w-4 h-4" /> Media Centre
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat mb-4">
                        Photo Gallery
                    </h1>
                    <p className="text-lg text-muted-foreground mx-auto max-w-2xl">
                        A visual journey through Tanzania's incredible game reserves, wildlife areas, and heritage sites managed by TAWA.
                    </p>
                </motion.div>

                {/* Navigation & Controls */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
                    {/* Category Filters */}
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => {
                                    setActiveCategory(cat);
                                    setVisibleCount(9);
                                }}
                                className={`px-6 py-2 rounded-full font-bold text-sm tracking-wider uppercase transition-all shadow-sm border ${
                                    activeCategory === cat
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "bg-card text-muted-foreground hover:bg-muted border-border"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* View Toggle */}
                    <div className="flex items-center gap-2 bg-card border border-border/50 rounded-xl p-1">
                        <button
                            onClick={() => setViewMode("masonry")}
                            className={`p-2 rounded-lg transition-all ${viewMode === "masonry" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}
                            title="Masonry View"
                        >
                            <LayoutGrid className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => setViewMode("grid")}
                            className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}
                            title="Grid View"
                        >
                            <Grid3X3 className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Gallery Stats */}
                <div className="flex items-center justify-between mb-6 text-sm text-muted-foreground font-semibold">
                    <span>Showing {displayedItems.length} of {filteredItems.length} photos</span>
                    <Link to="/media-centre/videos" className="text-primary hover:text-primary/80 font-bold uppercase tracking-widest text-xs flex items-center gap-1">
                        View Videos →
                    </Link>
                </div>

                {/* Masonry Grid */}
                <motion.div
                    layout
                    className={viewMode === "masonry"
                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]"
                        : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                    }
                >
                    <AnimatePresence mode="popLayout">
                        {displayedItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, delay: index * 0.04 }}
                                onClick={() => setSelectedItem(index)}
                                className={`group relative rounded-2xl overflow-hidden shadow-lg border border-border/50 cursor-pointer ${
                                    viewMode === "masonry"
                                        ? (item.size === "large" ? "col-span-1 lg:col-span-2 row-span-2" :
                                           item.size === "tall" ? "row-span-2" :
                                           item.size === "wide" ? "md:col-span-2" : "row-span-1")
                                        : "aspect-square"
                                }`}
                            >
                                <OptimizedImage
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    containerClassName="w-full h-full"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                                {/* Category Chip */}
                                <div className="absolute top-4 left-4 bg-card/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30 text-white text-xs font-bold tracking-widest uppercase flex items-center gap-2">
                                    <ImageIcon className="w-3 h-3" />
                                    {item.category}
                                </div>

                                {/* Hover Zoom Icon */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="w-14 h-14 bg-card/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50">
                                        <ZoomIn className="w-6 h-6 text-white" />
                                    </div>
                                </div>

                                {/* Title Overlay */}
                                <div className="absolute bottom-6 left-6 right-6 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                    <h3 className={`${viewMode === "masonry" && item.size === "large" ? "text-3xl" : "text-lg"} font-black text-white font-montserrat mb-1 drop-shadow-md`}>
                                        {item.title}
                                    </h3>
                                    <p className="text-white/80 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Load More */}
                {visibleCount < filteredItems.length && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-16 text-center"
                    >
                        <button
                            onClick={handleLoadMore}
                            className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 uppercase tracking-widest text-sm"
                        >
                            Load More Photos
                        </button>
                    </motion.div>
                )}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedItem !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
                        onClick={() => setSelectedItem(null)}
                    >
                        <motion.button
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute top-6 right-6 text-white hover:text-primary transition-colors z-[110]"
                            onClick={() => setSelectedItem(null)}
                        >
                            <X className="w-10 h-10" />
                        </motion.button>

                        {/* Prev Button */}
                        {selectedItem > 0 && (
                            <button
                                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-[110] p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur"
                            >
                                <ChevronLeft className="w-8 h-8 text-white" />
                            </button>
                        )}

                        {/* Next Button */}
                        {selectedItem < displayedItems.length - 1 && (
                            <button
                                onClick={(e) => { e.stopPropagation(); handleNext(); }}
                                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-[110] p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur"
                            >
                                <ChevronRight className="w-8 h-8 text-white" />
                            </button>
                        )}

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center gap-6"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative w-full h-full flex items-center justify-center">
                                <OptimizedImage
                                    src={displayedItems[selectedItem].image}
                                    alt={displayedItems[selectedItem].title}
                                    priority={true}
                                    className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                                    containerClassName="max-w-full max-h-[75vh]"
                                />
                            </div>

                            <div className="text-center text-white max-w-2xl">
                                <h2 className="text-2xl font-black font-montserrat uppercase tracking-tight mb-2">
                                    {displayedItems[selectedItem].title}
                                </h2>
                                <p className="text-white/70 font-medium mb-1">
                                    {displayedItems[selectedItem].description}
                                </p>
                                <p className="text-white/50 text-sm">
                                    {selectedItem + 1} / {displayedItems.length}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
};

export default PhotoGallery;
