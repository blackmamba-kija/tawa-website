import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowLeft, Newspaper, ArrowRight, MapPin, Calendar, Search,
    Clock, Tag, ChevronRight, Flame, Megaphone, X, ExternalLink,
    Users, Star
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import OptimizedImage from "../../components/OptimizedImage";
import { api, getFileUrl as resolveImage } from "../../api";

/* ─── Types ─────────────────────────────────────────────── */
interface NewsArticle {
    id: string | number;
    category: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    featured: boolean;
}

interface EventItem {
    id: string | number;
    title: string;
    date: string;
    day: string;
    month: string;
    year: string;
    location: string;
    description: string;
    type: string;
    image: string;
}

/* ─── Event Detail Modal ─────────────────────────────────── */
const EventModal = ({ event, onClose }: { event: EventItem; onClose: () => void }) => (
    <AnimatePresence>
        <motion.div
            className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Backdrop */}
            <motion.div
                className="absolute inset-0 bg-black/70 backdrop-blur-md"
                onClick={onClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            />

            {/* Sheet */}
            <motion.div
                className="relative z-10 w-full max-w-2xl bg-card rounded-t-[2.5rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
                initial={{ y: 60, opacity: 0, scale: 0.97 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 60, opacity: 0 }}
                transition={{ type: "spring", damping: 28, stiffness: 300 }}
            >
                {/* Hero Image */}
                {event.image && (
                    <div className="relative h-52 sm:h-64 w-full shrink-0">
                        <OptimizedImage
                            src={event.image}
                            alt={event.title}
                            className="w-full h-full object-cover"
                            containerClassName="w-full h-full"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                        {/* Close btn */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                )}

                <div className="p-6 sm:p-8 flex-grow overflow-y-auto">
                    {/* Type badge */}
                    <div className="flex items-center gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full bg-safari-gold/15 text-safari-gold text-[10px] font-black uppercase tracking-widest">
                            {event.type}
                        </span>
                        <span className="text-xs text-muted-foreground font-semibold">{event.date}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-black text-foreground font-montserrat uppercase tracking-tight mb-4 leading-tight">
                        {event.title}
                    </h2>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                        <span className="flex items-center gap-1.5 font-semibold">
                            <MapPin className="w-4 h-4 text-safari-green" /> {event.location}
                        </span>
                        <span className="flex items-center gap-1.5 font-semibold">
                            <Calendar className="w-4 h-4 text-safari-green" /> {event.month} {event.day}, {event.year}
                        </span>
                    </div>

                    <p className="text-foreground/80 leading-relaxed text-sm sm:text-base">{event.description}</p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                        <Link
                            to={`/news/${event.id}`}
                            className="flex-1 py-3.5 px-6 rounded-2xl bg-safari-green text-white font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-safari-green/20"
                        >
                            Full Details <ArrowRight className="w-4 h-4" />
                        </Link>
                        <button
                            onClick={onClose}
                            className="flex-1 py-3.5 px-6 rounded-2xl border border-border text-muted-foreground font-bold text-xs uppercase tracking-widest hover:bg-muted transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    </AnimatePresence>
);

/* ─── Event Card ─────────────────────────────────────────── */
const EventCard = ({ event, index, onClick }: { event: EventItem; index: number; onClick: () => void }) => (
    <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.07 }}
        whileHover={{ y: -4 }}
        onClick={onClick}
        className="group bg-card border border-border rounded-[1.75rem] overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col sm:flex-row"
    >
        {/* Date badge column */}
        <div className="sm:w-28 shrink-0 bg-gradient-to-br from-safari-green to-[#1a5c16] text-white flex sm:flex-col items-center sm:items-center justify-start sm:justify-center gap-3 sm:gap-1 p-5 sm:p-0">
            <div className="text-center">
                <span className="block text-3xl sm:text-4xl font-black leading-none">{event.day}</span>
                <span className="block text-[10px] font-black uppercase tracking-[0.2em] mt-1 opacity-80">{event.month}</span>
                <span className="block text-[10px] font-semibold opacity-60 mt-0.5">{event.year}</span>
            </div>
        </div>

        {/* Thumbnail */}
        {event.image && (
            <div className="hidden sm:block w-36 h-auto relative overflow-hidden shrink-0">
                <OptimizedImage
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    containerClassName="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/30" />
            </div>
        )}

        {/* Content */}
        <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
            <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-safari-gold/10 text-safari-gold text-[9px] font-black uppercase tracking-widest">
                        <Tag className="w-2.5 h-2.5" /> {event.type}
                    </span>
                </div>
                <h4 className="text-base sm:text-lg font-black font-montserrat text-foreground group-hover:text-safari-green transition-colors leading-tight uppercase tracking-tight mb-2 line-clamp-2">
                    {event.title}
                </h4>
                <p className="text-foreground/60 text-xs sm:text-sm leading-relaxed line-clamp-2">
                    {event.description}
                </p>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50">
                <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-safari-green" />
                    <span className="truncate max-w-[140px] sm:max-w-xs">{event.location}</span>
                </span>
                <span className="flex items-center gap-1 text-safari-green text-[10px] font-black uppercase tracking-wider group-hover:gap-2 transition-all">
                    View <ChevronRight className="w-3 h-3" />
                </span>
            </div>
        </div>
    </motion.div>
);

/* ─── Main Component ─────────────────────────────────────── */
const NewsEvents = () => {
    const [newsArticles,   setNewsArticles]   = useState<NewsArticle[]>([]);
    const [upcomingEvents, setUpcomingEvents] = useState<EventItem[]>([]);
    const [loading,        setLoading]        = useState(true);
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery,    setSearchQuery]    = useState("");
    const [activeTab,      setActiveTab]      = useState<"news" | "events">("news");
    const [selectedEvent,  setSelectedEvent]  = useState<EventItem | null>(null);
    const [eventFilter,    setEventFilter]    = useState("All");

    useEffect(() => {
        (async () => {
            try {
                const [newsRes, announcementsRes] = await Promise.all([
                    api.getNews(),
                    api.getAnnouncements(),
                ]);

                const mappedNews: NewsArticle[] = newsRes.data
                    .filter((n: any) => n.category !== "Upcoming")
                    .map((n: any) => ({
                        id:       n.slug || n.id,
                        category: n.category || "General",
                        title:    n.title,
                        excerpt:  n.content ? n.content.replace(/<[^>]*>?/gm, "").substring(0, 160) + "…" : "",
                        date:     new Date(n.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
                        image:    resolveImage(n.image),
                        featured: !!n.is_published,
                    }));

                const makeEvent = (n: any, isAnn = false): EventItem => {
                    const d = new Date(isAnn ? n.created_at : n.date);
                    return {
                        id:          isAnn ? `ann-${n.id}` : (n.slug || n.id),
                        title:       n.title,
                        date:        d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
                        day:         d.getDate().toString().padStart(2, "0"),
                        month:       d.toLocaleString("default", { month: "short" }).toUpperCase(),
                        year:        d.getFullYear().toString(),
                        location:    isAnn ? (n.author || "TAWA HQ") : "TAWA Reserved Site",
                        description: (isAnn ? n.content : n.content).replace(/<[^>]*>?/gm, "").substring(0, 260) + "…",
                        type:        isAnn ? (n.type || "Announcement") : "Event",
                        image:       resolveImage(isAnn ? n.image_path : n.image),
                    };
                };

                const eventsFromNews: EventItem[]        = newsRes.data.filter((n: any) => n.category === "Upcoming").map((n: any) => makeEvent(n));
                const eventsFromAnnouncements: EventItem[] = announcementsRes.data.map((a: any) => makeEvent(a, true));

                setNewsArticles(mappedNews);
                setUpcomingEvents([...eventsFromNews, ...eventsFromAnnouncements]);
            } catch (err) {
                console.error("Media centre fetch error:", err);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const categories = ["All", ...Array.from(new Set(newsArticles.map(a => a.category)))];
    const eventTypes = ["All", ...Array.from(new Set(upcomingEvents.map(e => e.type)))];

    const filteredNews = newsArticles.filter(a => {
        const mc = activeCategory === "All" || a.category === activeCategory;
        const ms = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                   a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return mc && ms;
    });

    const filteredEvents = upcomingEvents.filter(e =>
        eventFilter === "All" || e.type === eventFilter
    );

    const featuredArticle = filteredNews[0] ?? null;
    const regularArticles = filteredNews.slice(1);

    return (
        <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px] lg:pt-[220px]">
            <Navbar />

            {/* Modal */}
            {selectedEvent && (
                <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex-grow w-full">

                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10 sm:mb-12">
                    <Link to="/" className="text-primary hover:text-safari-green font-medium flex items-center justify-center gap-2 mb-6 transition-colors w-fit mx-auto text-sm">
                        <ArrowLeft className="w-4 h-4" /> Back to Home
                    </Link>
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-safari-green/10 text-safari-green text-[11px] font-black uppercase tracking-[0.2em] mb-5">
                        <Newspaper className="w-4 h-4" /> Media Centre
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat mb-3">
                        News &amp; Events
                    </h1>
                    <p className="text-base text-muted-foreground mx-auto max-w-xl">
                        Stay informed with the latest conservation milestones and upcoming events from TAWA.
                    </p>
                </motion.div>

                {/* Tab Toggle */}
                <div className="flex items-center justify-center gap-2 mb-10 sm:mb-12">
                    {[
                        { id: "news",   label: "Latest News",     Icon: Newspaper },
                        { id: "events", label: "Upcoming Events",  Icon: Calendar  },
                    ].map(({ id, label, Icon }) => (
                        <motion.button
                            key={id}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setActiveTab(id as "news" | "events")}
                            className={`flex items-center gap-2 px-5 sm:px-7 py-3 rounded-xl font-bold text-xs sm:text-sm tracking-wider uppercase transition-all border ${
                                activeTab === id
                                    ? "bg-safari-green text-white border-safari-green shadow-lg shadow-safari-green/20"
                                    : "bg-card text-muted-foreground hover:bg-muted border-border"
                            }`}
                        >
                            <Icon className="w-4 h-4" /> {label}
                        </motion.button>
                    ))}
                </div>

                {/* ═══ NEWS TAB ═══════════════════════════════ */}
                <AnimatePresence mode="wait">
                    {activeTab === "news" && (
                        <motion.div
                            key="news"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Search + Filters */}
                            <div className="flex flex-col sm:flex-row gap-4 mb-10">
                                <div className="relative flex-1">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="Search articles…"
                                        value={searchQuery}
                                        onChange={e => setSearchQuery(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-safari-green/40 text-sm transition-all"
                                    />
                                </div>
                                <div className="flex flex-wrap gap-2 items-center">
                                    {categories.map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => setActiveCategory(cat)}
                                            className={`px-4 py-2.5 rounded-full font-bold text-[10px] sm:text-xs tracking-wider uppercase transition-all border ${
                                                activeCategory === cat
                                                    ? "bg-safari-green text-white border-safari-green shadow"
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
                                    initial={{ opacity: 0, scale: 0.97 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5 }}
                                    className="group relative bg-card rounded-[2rem] shadow-xl overflow-hidden border border-border/50 flex flex-col md:flex-row mb-12 hover:shadow-2xl transition-all"
                                >
                                    <div className="md:w-1/2 h-56 sm:h-72 md:h-auto relative overflow-hidden">
                                        <OptimizedImage
                                            src={featuredArticle.image}
                                            alt={featuredArticle.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            containerClassName="w-full h-full"
                                            priority
                                        />
                                        <div className="absolute top-4 left-4">
                                            <span className="px-4 py-1.5 rounded-full bg-safari-gold text-white text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                                                <Star className="w-3 h-3" /> Featured
                                            </span>
                                        </div>
                                    </div>
                                    <div className="md:w-1/2 p-7 sm:p-10 md:p-12 flex flex-col justify-center">
                                        <div className="flex items-center gap-3 text-xs font-semibold text-safari-green mb-4">
                                            <Newspaper className="w-4 h-4" /> {featuredArticle.category}
                                            <span className="text-muted-foreground">•</span>
                                            <span className="text-muted-foreground">{featuredArticle.date}</span>
                                        </div>
                                        <h2 className="text-2xl sm:text-3xl font-black text-foreground mb-4 font-montserrat leading-tight group-hover:text-safari-green transition-colors">
                                            {featuredArticle.title}
                                        </h2>
                                        <p className="text-foreground/70 leading-relaxed mb-6 text-sm sm:text-base line-clamp-3">
                                            {featuredArticle.excerpt}
                                        </p>
                                        <Link
                                            to={`/news/${featuredArticle.id}`}
                                            className="inline-flex items-center gap-2 text-safari-green font-black uppercase tracking-widest text-[11px] group-hover:gap-3 transition-all"
                                        >
                                            Read Full Story <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </motion.div>
                            )}

                            {/* Grid */}
                            <div className="flex items-center justify-between mb-6 border-b border-border/50 pb-4">
                                <h3 className="text-xl sm:text-2xl font-black font-montserrat uppercase">Latest Updates</h3>
                                <span className="text-xs text-muted-foreground font-semibold">
                                    {filteredNews.length} article{filteredNews.length !== 1 ? "s" : ""}
                                </span>
                            </div>

                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                                {regularArticles.map((article, i) => (
                                    <motion.div
                                        key={article.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: i * 0.08 }}
                                        whileHover={{ y: -4 }}
                                        className="group bg-card rounded-2xl shadow-sm border border-border/50 overflow-hidden hover:shadow-xl transition-all flex flex-col"
                                    >
                                        <div className="h-44 sm:h-48 relative overflow-hidden">
                                            <OptimizedImage
                                                src={article.image}
                                                alt={article.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                containerClassName="w-full h-full"
                                            />
                                            <div className="absolute top-3 left-3">
                                                <span className="px-3 py-1 bg-card/90 backdrop-blur-sm text-safari-green text-[9px] font-black uppercase tracking-widest rounded-lg">
                                                    {article.category}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-5 sm:p-6 flex flex-col flex-grow">
                                            <span className="text-[10px] font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                                                {article.date}
                                            </span>
                                            <h4 className="text-base sm:text-lg font-black font-montserrat mb-3 group-hover:text-safari-green transition-colors leading-snug line-clamp-2">
                                                {article.title}
                                            </h4>
                                            <p className="text-foreground/65 text-sm line-clamp-3 mb-4 flex-grow">
                                                {article.excerpt}
                                            </p>
                                            <Link
                                                to={`/news/${article.id}`}
                                                className="text-safari-green font-black text-xs flex items-center gap-1 group-hover:gap-2 transition-all uppercase tracking-widest"
                                            >
                                                Read More <ArrowRight className="w-3.5 h-3.5" />
                                            </Link>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {filteredNews.length === 0 && (
                                <div className="text-center py-24">
                                    <Search className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold mb-2">No articles found</h3>
                                    <p className="text-muted-foreground text-sm">Adjust your search or filter criteria.</p>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* ═══ EVENTS TAB ══════════════════════════ */}
                    {activeTab === "events" && (
                        <motion.div
                            key="events"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Events hero stat bar */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
                                {[
                                    { label: "Total Events", value: upcomingEvents.length, Icon: Calendar, color: "text-safari-green" },
                                    { label: "Announcements", value: upcomingEvents.filter(e => e.type === "Announcement").length, Icon: Megaphone, color: "text-safari-gold" },
                                    { label: "Active Events", value: upcomingEvents.filter(e => e.type === "Event").length, Icon: Flame, color: "text-red-500" },
                                ].map(({ label, value, Icon, color }, i) => (
                                    <motion.div
                                        key={label}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.08 }}
                                        className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4"
                                    >
                                        <div className={`p-3 rounded-xl bg-safari-green/10 ${color}`}>
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-2xl font-black text-foreground">{value}</p>
                                            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">{label}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Type filter */}
                            <div className="flex flex-wrap gap-2 mb-8">
                                {eventTypes.map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setEventFilter(type)}
                                        className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${
                                            eventFilter === type
                                                ? "bg-safari-green text-white border-safari-green shadow"
                                                : "border-border text-muted-foreground hover:border-safari-green"
                                        }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                                <span className="text-xs text-muted-foreground font-semibold self-center ml-2">
                                    {filteredEvents.length} result{filteredEvents.length !== 1 ? "s" : ""}
                                </span>
                            </div>

                            <div className="flex items-center justify-between mb-6 border-b border-border/50 pb-4">
                                <h3 className="text-xl sm:text-2xl font-black font-montserrat uppercase">Upcoming Events</h3>
                            </div>

                            {/* Event cards */}
                            <div className="grid gap-4 sm:gap-5">
                                {filteredEvents.map((event, i) => (
                                    <EventCard
                                        key={event.id}
                                        event={event}
                                        index={i}
                                        onClick={() => setSelectedEvent(event)}
                                    />
                                ))}
                            </div>

                            {filteredEvents.length === 0 && (
                                <div className="text-center py-24">
                                    <Calendar className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold mb-2">No events found</h3>
                                    <p className="text-muted-foreground text-sm">Check back soon for upcoming TAWA events.</p>
                                </div>
                            )}

                            {/* CTA Banner */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="mt-14 p-8 sm:p-12 rounded-[2.5rem] bg-safari-green text-white shadow-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 bg-safari-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
                                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl pointer-events-none" />
                                <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left">
                                    <div className="flex-1">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/80 text-[10px] font-black uppercase tracking-widest mb-3">
                                            <Users className="w-3 h-3" /> Community Engagement
                                        </div>
                                        <h3 className="text-xl sm:text-2xl font-black mb-2 uppercase tracking-tight">Want to Host an Event?</h3>
                                        <p className="text-white/75 font-medium text-sm sm:text-base">
                                            Contact TAWA to organise conservation events, educational programs, or community engagements across our protected areas.
                                        </p>
                                    </div>
                                    <Link
                                        to="/#contact"
                                        className="shrink-0 px-8 py-4 bg-safari-gold text-white font-black uppercase tracking-widest text-xs rounded-full hover:brightness-110 transition-all shadow-lg shadow-safari-gold/30 flex items-center gap-2"
                                    >
                                        Contact Us <ExternalLink className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <Footer />
        </div>
    );
};

export default NewsEvents;
