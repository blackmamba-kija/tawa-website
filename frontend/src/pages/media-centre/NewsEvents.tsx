import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Newspaper, ArrowRight, MapPin, Calendar, Search, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import OptimizedImage from "../../components/OptimizedImage";
import { api, getFileUrl as resolveImage } from "../../api";

const NewsEvents = () => {
    const [newsArticles, setNewsArticles] = useState<any[]>([]);
    const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState<"news" | "events">("news");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [newsRes, announcementsRes] = await Promise.all([
                    api.getNews(),
                    api.getAnnouncements()
                ]);
                
                // 1. Process News Articles (Everything EXCEPT 'Upcoming' category)
                const mappedNews = newsRes.data
                    .filter((n: any) => n.category !== 'Upcoming')
                    .map((n: any) => ({
                        id: n.slug || n.id,
                        category: n.category || "General",
                        title: n.title,
                        excerpt: n.content ? (n.content.replace(/<[^>]*>?/gm, '').substring(0, 160) + '...') : "",
                        date: new Date(n.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                        image: resolveImage(n.image),
                        featured: !!n.is_published,
                    }));

                // 2. Process Upcoming Events (Items WITH 'Upcoming' category + Announcements)
                const newsEvents = newsRes.data
                    .filter((n: any) => n.category === 'Upcoming')
                    .map((n: any) => {
                        const d = new Date(n.date);
                        return {
                            id: n.id,
                            title: n.title,
                            date: d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                            day: d.getDate().toString().padStart(2, '0'),
                            month: d.toLocaleString('default', { month: 'short' }),
                            location: "TAWA Reserved Site",
                            description: n.content.replace(/<[^>]*>?/gm, '').substring(0, 150) + '...',
                            type: "Event",
                            image: resolveImage(n.image)
                        };
                    });

                const mappedAnnouncements = announcementsRes.data.map((a: any) => {
                    const d = new Date(a.created_at);
                    return {
                        id: `ann-${a.id}`,
                        title: a.title,
                        date: d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                        day: d.getDate().toString().padStart(2, '0'),
                        month: d.toLocaleString('default', { month: 'short' }),
                        location: a.author || "TAWA HQ",
                        description: a.content.replace(/<[^>]*>?/gm, '').substring(0, 120) + '...',
                        type: a.type || "Announcement",
                        image: resolveImage(a.image_path)
                    };
                });

                setNewsArticles(mappedNews);
                setUpcomingEvents([...newsEvents, ...mappedAnnouncements]);
            } catch (error) {
                console.error("Error fetching media centre data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const categories = ["All", ...Array.from(new Set(newsArticles.map(a => a.category)))];

    const filteredNews = newsArticles.filter((article) => {
        const matchesCategory = activeCategory === "All" || article.category === activeCategory;
        const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const featuredArticle = filteredNews[0] || null;
    const regularArticles = filteredNews.slice(1);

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
                        <Newspaper className="w-4 h-4" /> Media Centre
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat mb-4">
                        News & Events
                    </h1>
                    <p className="text-lg text-muted-foreground mx-auto max-w-2xl">
                        Stay informed with the latest developments, conservation milestones, and upcoming events from TAWA.
                    </p>
                </motion.div>

                {/* Tab Toggle */}
                <div className="flex items-center justify-center gap-2 mb-10">
                    <button
                        onClick={() => setActiveTab("news")}
                        className={`px-8 py-3 rounded-xl font-bold text-sm tracking-wider uppercase transition-all shadow-sm border ${activeTab === "news"
                            ? "bg-primary text-primary-foreground border-primary shadow-lg"
                            : "bg-card text-muted-foreground hover:bg-muted border-border"
                            }`}
                    >
                        <span className="flex items-center gap-2"><Newspaper className="w-4 h-4" /> Latest News</span>
                    </button>
                    <button
                        onClick={() => setActiveTab("events")}
                        className={`px-8 py-3 rounded-xl font-bold text-sm tracking-wider uppercase transition-all shadow-sm border ${activeTab === "events"
                            ? "bg-primary text-primary-foreground border-primary shadow-lg"
                            : "bg-card text-muted-foreground hover:bg-muted border-border"
                            }`}
                    >
                        <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Upcoming Events</span>
                    </button>
                </div>

                {/* NEWS TAB */}
                {activeTab === "news" && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Search & Filter Bar */}
                        <div className="flex flex-col md:flex-row gap-4 mb-10">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search news articles..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-5 py-2.5 rounded-full font-bold text-xs tracking-wider uppercase transition-all shadow-sm border ${activeCategory === cat
                                            ? "bg-primary text-primary-foreground border-primary"
                                            : "bg-card text-muted-foreground hover:bg-muted border-border"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Featured Article */}
                        {featuredArticle && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className="group relative bg-card rounded-3xl shadow-xl overflow-hidden border border-border/50 flex flex-col md:flex-row cursor-pointer hover:shadow-2xl transition-all duration-300 mb-12"
                            >
                                <div className="md:w-1/2 h-64 md:h-auto relative overflow-hidden">
                                    <OptimizedImage
                                        src={featuredArticle.image}
                                        alt={featuredArticle.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        containerClassName="w-full h-full"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="px-4 py-1.5 rounded-full bg-safari-gold text-primary-foreground text-xs font-bold uppercase tracking-wider shadow-lg backdrop-blur-md">
                                            Featured
                                        </span>
                                    </div>
                                </div>
                                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-card relative">
                                    <div className="flex items-center gap-3 text-sm font-semibold text-primary mb-4">
                                        <span className="flex items-center gap-1"><Newspaper className="w-4 h-4" /> {featuredArticle.category}</span>
                                        <span className="text-muted-foreground">•</span>
                                        <span className="text-muted-foreground">{featuredArticle.date}</span>
                                    </div>
                                    <h2 className="text-3xl font-black text-foreground mb-4 font-montserrat leading-tight group-hover:text-primary transition-colors">
                                        {featuredArticle.title}
                                    </h2>
                                    <p className="text-lg text-foreground/80 leading-relaxed mb-6 line-clamp-3">
                                        {featuredArticle.excerpt}
                                    </p>
                                    <Link to={`/news/${featuredArticle.id}`} className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm group-hover:gap-3 transition-all">
                                        Read Full Story <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </motion.div>
                        )}

                        {/* News Grid */}
                        <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                            <h3 className="text-2xl font-black text-foreground font-montserrat uppercase">Latest Updates</h3>
                            <span className="text-sm text-muted-foreground font-semibold">{filteredNews.length} article{filteredNews.length !== 1 ? "s" : ""}</span>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {regularArticles.map((article, index) => (
                                <motion.div
                                    key={article.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="group bg-card rounded-2xl shadow-lg border border-border/50 overflow-hidden hover:shadow-xl transition-all cursor-pointer flex flex-col"
                                >
                                    <div className="h-48 relative overflow-hidden">
                                        <OptimizedImage
                                            src={article.image}
                                            alt={article.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            containerClassName="w-full h-full"
                                        />
                                        <div className="absolute top-3 left-3">
                                            <span className="px-3 py-1 bg-card/90 backdrop-blur-sm text-primary text-xs font-bold uppercase tracking-wider rounded-lg">{article.category}</span>
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <span className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">{article.date}</span>
                                        <h4 className="text-xl font-bold font-montserrat mb-3 group-hover:text-primary transition-colors leading-snug text-foreground">
                                            {article.title}
                                        </h4>
                                        <p className="text-foreground/70 text-sm line-clamp-3 mb-4 flex-grow">
                                            {article.excerpt}
                                        </p>
                                        <Link to={`/news/${article.id}`} className="text-primary font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                                            Read More <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {filteredNews.length === 0 && (
                            <div className="text-center py-20">
                                <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-foreground mb-2">No articles found</h3>
                                <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
                            </div>
                        )}
                    </motion.div>
                )}

                {/* EVENTS TAB */}
                {activeTab === "events" && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                            <h3 className="text-2xl font-black text-foreground font-montserrat uppercase">Upcoming Events</h3>
                            <span className="text-sm text-muted-foreground font-semibold">{upcomingEvents.length} event{upcomingEvents.length !== 1 ? "s" : ""}</span>
                        </div>

                        <div className="grid gap-6">
                            {upcomingEvents.map((event, index) => (
                                <Link to={`/news/${event.id}`} key={event.id}>
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.4, delay: index * 0.08 }}
                                        className="group bg-card rounded-2xl p-6 md:p-8 border border-border/50 shadow-sm hover:shadow-xl transition-all flex flex-col md:flex-row items-start md:items-center gap-6 cursor-pointer mb-6"
                                    >
                                        {/* Date Badge */}
                                        <div className="bg-primary/10 text-primary font-bold rounded-2xl py-4 px-6 text-center min-w-[100px] shadow-inner flex-shrink-0">
                                            <span className="block text-3xl font-black">{event.day}</span>
                                            <span className="block text-xs uppercase tracking-widest mt-1 font-extrabold">{event.month}</span>
                                        </div>

                                        {/* Thumbnail Image */}
                                        {event.image && (
                                            <div className="w-full md:w-32 h-32 md:h-24 rounded-xl overflow-hidden shadow-md flex-shrink-0">
                                                <OptimizedImage 
                                                    src={event.image} 
                                                    alt={event.title} 
                                                    className="w-full h-full object-cover transition-transform group-hover:scale-110" 
                                                />
                                            </div>
                                        )}

                                        {/* Event Details */}
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="px-3 py-1 rounded-full bg-safari-gold/15 text-[#a37c00] text-[10px] font-black uppercase tracking-widest">{event.type}</span>
                                            </div>
                                            <h4 className="text-xl font-black font-montserrat text-foreground group-hover:text-primary transition-colors leading-snug mb-2 uppercase tracking-tight">
                                                {event.title}
                                            </h4>
                                            <p className="text-foreground/70 text-sm mb-3 leading-relaxed line-clamp-2 md:line-clamp-3">{event.description}</p>
                                            <div className="flex flex-wrap items-center gap-4 mt-2">
                                                <p className="text-muted-foreground text-xs flex items-center gap-2 font-semibold">
                                                    <MapPin className="w-4 h-4 text-primary" /> {event.location}
                                                </p>
                                                <span className="text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                                                    Read Full Detail <ArrowRight className="w-3 h-3" />
                                                </span>
                                            </div>
                                        </div>

                                        {/* Action */}
                                        <div className="flex-shrink-0 hidden md:block">
                                            <div className="px-6 py-3 rounded-xl bg-primary/10 text-primary font-bold text-sm uppercase tracking-wider group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                                View
                                            </div>
                                        </div>
                                    </motion.div>
                                </Link>
                            ))}
                        </div>

                        {/* CTA */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="mt-16 p-8 md:p-12 rounded-[2.5rem] bg-safari-green text-white shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-safari-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                            <div className="relative z-10 text-center md:text-left flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1">
                                    <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">Want to Host an Event?</h3>
                                    <p className="text-white/80 font-medium">Contact TAWA to organize conservation events, educational programs, or community engagements.</p>
                                </div>
                                <Link
                                    to="/#contact"
                                    className="px-8 py-4 bg-safari-gold text-white font-black uppercase tracking-widest text-xs rounded-full hover:bg-card transition-all"
                                >
                                    Contact Us
                                </Link>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default NewsEvents;
