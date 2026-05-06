import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Play, X, Video, Camera, ExternalLink, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import OptimizedImage from "../../components/OptimizedImage";
import api from "../../api";

interface VideoItem {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    duration: string;
    category: string;
    date: string;
    video_url?: string;
    is_youtube?: boolean;
    video_file_path?: string;
}

const VideoGallery = () => {
    const [videosData, setVideosData] = useState<VideoItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState("All Videos");
    const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

    const resolveImage = (img?: string) => {
        if (!img) return "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800";
        if (img.startsWith('http')) return img;
        if (img.startsWith('/')) return img;
        return `/storage/${img}`;
    };

    const getYouTubeEmbedUrl = (url: string) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
    };

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const res = await api.getVideos();
                const mapped = (res.data || []).map((v: any) => ({
                    id: v.id.toString(),
                    title: v.title,
                    description: v.title, 
                    thumbnail: v.thumbnail,
                    duration: "Play Video",
                    category: v.category || "Promotional",
                    date: new Date(v.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
                    video_url: v.video_url,
                    is_youtube: !!v.is_youtube,
                    video_file_path: v.video_file_path
                }));
                setVideosData(mapped);
            } catch (error) {
                console.error("Error fetching videos", error);
            } finally {
                setLoading(false);
            }
        };
        fetchVideos();
    }, []);

    const videoCategories = ["All Videos", ...Array.from(new Set(videosData.map(v => v.category)))];

    const filteredVideos = activeCategory === "All Videos"
        ? videosData
        : videosData.filter(v => v.category === activeCategory);

    const featuredVideo = filteredVideos[0];
    const remainingVideos = filteredVideos.slice(1);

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
                        <Video className="w-4 h-4" /> Media Centre
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat mb-4">
                        Video Gallery
                    </h1>
                    <p className="text-lg text-muted-foreground mx-auto max-w-2xl">
                        Watch documentaries, operation highlights, and conservation stories from Tanzania's wildlife management areas.
                    </p>
                </motion.div>

                {/* Navigation */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {videoCategories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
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
                    <Link to="/media-centre/photos" className="text-primary hover:text-primary/80 font-bold uppercase tracking-widest text-xs flex items-center gap-1">
                        <Camera className="w-4 h-4" /> View Photos →
                    </Link>
                </div>

                {/* Featured Video */}
                {featuredVideo && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="group relative rounded-3xl overflow-hidden shadow-2xl mb-12 cursor-pointer"
                        onClick={() => {
                            if (featuredVideo.is_youtube && featuredVideo.video_url) {
                                window.open(featuredVideo.video_url, '_blank');
                            } else {
                                setSelectedVideo(featuredVideo);
                            }
                        }}
                    >
                        <div className="aspect-video relative">
                            <OptimizedImage
                                src={resolveImage(featuredVideo.thumbnail)}
                                alt={featuredVideo.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                containerClassName="w-full h-full"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                            {/* Play Button */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-24 h-24 bg-primary/80 backdrop-blur-md rounded-full flex items-center justify-center border-4 border-white/30 shadow-2xl group-hover:bg-primary transition-all"
                                >
                                    <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
                                </motion.div>
                            </div>

                            {/* Featured Badge */}
                            <div className="absolute top-6 left-6">
                                <span className="px-4 py-1.5 rounded-full bg-safari-gold text-primary-foreground text-xs font-bold uppercase tracking-wider shadow-lg backdrop-blur-md">
                                    Featured Video
                                </span>
                            </div>

                            {/* Duration */}
                            <div className="absolute top-6 right-6">
                                <span className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold tracking-wider">
                                    {featuredVideo.duration}
                                </span>
                            </div>

                            {/* Info Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                                <span className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block">{featuredVideo.category}</span>
                                <h2 className="text-3xl md:text-4xl font-black text-white font-montserrat mb-3 leading-tight">
                                    {featuredVideo.title}
                                </h2>
                                <p className="text-white/80 text-lg max-w-3xl line-clamp-2">
                                    {featuredVideo.description}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Video Grid */}
                <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                    <h3 className="text-2xl font-black text-foreground font-montserrat uppercase">All Videos</h3>
                    <span className="text-sm text-muted-foreground font-semibold">{filteredVideos.length} video{filteredVideos.length !== 1 ? "s" : ""}</span>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {remainingVideos.map((video, index) => (
                        <motion.div
                            key={video.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            className="group bg-card rounded-2xl shadow-lg border border-border/50 overflow-hidden hover:shadow-xl transition-all cursor-pointer flex flex-col"
                            onClick={() => {
                                if (video.is_youtube && video.video_url) {
                                    window.open(video.video_url, '_blank');
                                } else {
                                    setSelectedVideo(video);
                                }
                            }}
                        >
                            {/* Thumbnail */}
                            <div className="aspect-video relative overflow-hidden">
                                <OptimizedImage
                                    src={resolveImage(video.thumbnail)}
                                    alt={video.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    containerClassName="w-full h-full"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                                {/* Play Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="w-16 h-16 bg-primary/80 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30 shadow-xl">
                                        <Play className="w-7 h-7 text-white ml-0.5" fill="currentColor" />
                                    </div>
                                </div>

                                {/* Duration Badge */}
                                <div className="absolute bottom-3 right-3">
                                    <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur text-white text-xs font-bold">
                                        {video.duration}
                                    </span>
                                </div>

                                {/* Category Badge */}
                                <div className="absolute top-3 left-3">
                                    <span className="px-3 py-1 bg-card/90 backdrop-blur-sm text-primary text-xs font-bold uppercase tracking-wider rounded-lg">
                                        {video.category}
                                    </span>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="p-6 flex flex-col flex-grow">
                                <span className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">{video.date}</span>
                                <h4 className="text-lg font-black font-montserrat mb-2 group-hover:text-primary transition-colors leading-snug text-foreground">
                                    {video.title}
                                </h4>
                                <p className="text-foreground/70 text-sm line-clamp-2 flex-grow">
                                    {video.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredVideos.length === 0 && (
                    <div className="text-center py-20">
                        <Video className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-foreground mb-2">No videos found</h3>
                        <p className="text-muted-foreground">No videos match the selected category.</p>
                    </div>
                )}
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {selectedVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
                        onClick={() => setSelectedVideo(null)}
                    >
                        <motion.button
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute top-6 right-6 text-white hover:text-primary transition-colors z-[110]"
                            onClick={() => setSelectedVideo(null)}
                        >
                            <X className="w-10 h-10" />
                        </motion.button>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="relative max-w-5xl w-full flex flex-col items-center gap-6"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Video Player Placeholder */}
                            <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black/50 relative shadow-2xl border border-white/10">
                                {selectedVideo.video_file_path ? (
                                    <video 
                                        src={resolveImage(selectedVideo.video_file_path)} 
                                        controls 
                                        autoPlay 
                                        className="w-full h-full"
                                    />
                                ) : (
                                    <>
                                        <OptimizedImage
                                            src={resolveImage(selectedVideo.thumbnail)}
                                            alt={selectedVideo.title}
                                            className="w-full h-full object-cover opacity-40"
                                            containerClassName="w-full h-full"
                                        />
                                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                                            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-2xl">
                                                <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                                            </div>
                                            <p className="text-white/60 text-sm font-semibold">Video Player — {selectedVideo.duration}</p>
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="text-center text-white max-w-3xl">
                                <span className="text-primary font-bold text-xs uppercase tracking-widest mb-2 block">{selectedVideo.category}</span>
                                <h2 className="text-2xl font-black font-montserrat uppercase tracking-tight mb-3">
                                    {selectedVideo.title}
                                </h2>
                                <p className="text-white/70 font-medium">
                                    {selectedVideo.description}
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

export default VideoGallery;
