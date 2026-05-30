import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Image as ImageIcon, Video as VideoIcon, Play as PlayIcon, X } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OptimizedImage from "../components/OptimizedImage";
import { api, getFileUrl as resolveImage } from "../api";

const Gallery = () => {
    const [mediaItems, setMediaItems] = useState<any[]>([]);
    const [activeCategory, setActiveCategory] = useState("All Media");
    const [selectedItem, setSelectedItem] = useState<number | null>(null);
    const [visibleCount, setVisibleCount] = useState(6);
    const [loading, setLoading] = useState(true);
    const categories = ["All Media", "Wildlife", "Landscapes", "Community", "Videos"];

    useEffect(() => {
        const fetchMedia = async () => {
            try {
                const [photosRes, videosRes] = await Promise.all([
                    api.getGallery(),
                    api.getVideos()
                ]);

                const photos = (photosRes.data || []).map((p: any) => ({
                    ...p,
                    id: `p-${p.id}`,
                    type: 'image',
                    image: p.image_url || p.image,
                }));

                const videos = (videosRes.data || []).map((v: any) => ({
                    ...v,
                    id: `v-${v.id}`,
                    type: 'video',
                    image: v.thumbnail, // Thumbnail property exists on MediaVideo
                    category: 'Videos'
                }));

                setMediaItems([...photos, ...videos]);
            } catch (err) {
                console.error("Error fetching gallery media:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchMedia();
    }, []);

    const getYouTubeEmbedUrl = (url: string) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
    };

    const allFilteredItems = activeCategory === "All Media"
        ? mediaItems
        : activeCategory === "Videos" 
            ? mediaItems.filter(item => item.type === "video")
            : mediaItems.filter(item => item.category === activeCategory);

    const displayedItems = allFilteredItems.slice(0, visibleCount);

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 6);
    };

    if (loading) return <div className="min-h-screen bg-background pt-40 text-center font-black uppercase tracking-widest">Loading Gallery...</div>;

    return (
        <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px] lg:pt-[220px]">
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
                        Media Gallery
                    </h1>
                    <p className="text-lg text-muted-foreground mx-auto max-w-2xl">
                        A visual journey through the Tanzania Wildlife Management Authority's 13 incredible game reserves.
                    </p>
                </motion.div>

                {/* Category Navigation */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => {
                                setActiveCategory(cat);
                                setVisibleCount(6); // Reset count on filter change
                            }}
                            className={`px-6 py-2 rounded-full font-bold text-sm tracking-wider uppercase transition-all shadow-sm border ${activeCategory === cat
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-card text-muted-foreground hover:bg-muted border-border"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Stunning Masonry/Grid Layout */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]"
                >
                    <AnimatePresence mode="popLayout">
                        {displayedItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                onClick={() => {
                                    if (item.type === "video" && item.is_youtube) {
                                        window.open(item.video_url, '_blank');
                                    } else {
                                        setSelectedItem(index);
                                    }
                                }}
                                className={`group relative rounded-2xl overflow-hidden shadow-lg border border-border/50 cursor-pointer ${item.size === "large" ? "col-span-1 lg:col-span-2 row-span-2" :
                                    item.size === "tall" ? "row-span-2" :
                                        item.size === "wide" ? "md:col-span-2" : "row-span-1"
                                    }`}
                            >
                                <OptimizedImage
                                    src={resolveImage(item.image)}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    containerClassName="w-full h-full"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                                <div className="absolute top-4 left-4 bg-card/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30 text-white text-xs font-bold tracking-widest uppercase flex items-center gap-2">
                                    {item.type === "video" ? <VideoIcon className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                                    {item.category}
                                </div>
                                {item.type === "video" && (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60">
                                        <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 border-white shadow-2xl mb-4 transform scale-90 group-hover:scale-100 transition-transform ${item.is_youtube ? 'bg-red-600' : 'bg-primary'}`}>
                                            <PlayIcon className="w-8 h-8 text-white ml-1" />
                                        </div>
                                        <div className="flex flex-col items-center gap-2">
                                            {item.is_youtube ? (
                                                <>
                                                    <span className="text-[11px] font-black text-white uppercase tracking-[0.3em] bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/30">Open YouTube</span>
                                                    <span className="text-[15px] font-black text-red-500 uppercase tracking-tighter drop-shadow-md">External Link</span>
                                                </>
                                            ) : (
                                                <span className="text-[11px] font-black text-white uppercase tracking-[0.3em] bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/30">Watch Local Video</span>
                                            )}
                                        </div>
                                    </div>
                                )}
                                <div className="absolute bottom-6 left-6 right-6 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                    <h3 className="text-xl font-black text-white font-montserrat mb-1 drop-shadow-md">
                                        {item.title}
                                    </h3>
                                    {item.type === "video" && item.is_youtube && (
                                        <p className="text-[10px] text-white/60 font-medium truncate mb-2">
                                            {item.video_url}
                                        </p>
                                    )}
                                    <p className="text-white/80 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {visibleCount < allFilteredItems.length && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-16 text-center"
                    >
                        <button
                            onClick={handleLoadMore}
                            className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 uppercase tracking-widest text-sm"
                        >
                            Load Full Directory
                        </button>
                    </motion.div>
                )}
            </div>

            {/* Lightbox / Modal */}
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

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center gap-6"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative w-full h-full flex items-center justify-center bg-black/50 rounded-2xl overflow-hidden min-h-[50vh]">
                                {displayedItems[selectedItem].video_url || displayedItems[selectedItem].video_file_path ? (
                                    !!displayedItems[selectedItem].is_youtube ? (
                                        <iframe
                                            src={getYouTubeEmbedUrl(displayedItems[selectedItem].video_url)}
                                            className="w-full aspect-video max-w-4xl"
                                            title={displayedItems[selectedItem].title}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        ></iframe>
                                    ) : (
                                        <video 
                                            src={resolveImage(displayedItems[selectedItem].video_file_path)} 
                                            controls 
                                            className="w-full max-h-[75vh] max-w-4xl rounded-xl shadow-2xl"
                                            autoPlay
                                        >
                                            Your browser does not support the video tag.
                                        </video>
                                    )
                                ) : (
                                    <img
                                        src={resolveImage(displayedItems[selectedItem].image)}
                                        alt={displayedItems[selectedItem].title}
                                        className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                                    />
                                )}
                            </div>
                            
                            <div className="text-center text-white max-w-2xl">
                                <h2 className="text-2xl font-black font-montserrat uppercase tracking-tight mb-2">
                                    {displayedItems[selectedItem].title}
                                </h2>
                                <p className="text-white/70 font-medium">
                                    {displayedItems[selectedItem].description}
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

export default Gallery;
