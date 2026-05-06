import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Megaphone, ArrowRight, Bell, Clock, AlertCircle, Info, CheckCircle2, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import OptimizedImage from "../../components/OptimizedImage";
import api from "../../api";

const priorityConfig = {
    high: { color: "bg-red-500/15 text-red-600 dark:text-red-400", icon: AlertCircle, label: "Urgent" },
    medium: { color: "bg-safari-gold/15 text-[#a37c00]", icon: Info, label: "Important" },
    low: { color: "bg-primary/10 text-primary", icon: CheckCircle2, label: "General" },
};

const Announcements = () => {
    const [announcementsData, setAnnouncementsData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState("All");

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const res = await api.getAnnouncements();
                const mapped = res.data.map((a: any) => ({
                    id: a.id,
                    category: a.type || "General",
                    title: a.title,
                    excerpt: a.content ? (a.content.replace(/<[^>]*>?/gm, '').substring(0, 160) + '...') : "",
                    date: new Date(a.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                    image: a.image,
                    priority: a.type === "Urgent" ? "high" : (a.type === "Important" ? "medium" : "low"),
                    isNew: new Date(a.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                }));
                setAnnouncementsData(mapped);
            } catch (error) {
                console.error("Error fetching announcements", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnnouncements();
    }, []);

    const allCategories = ["All", ...Array.from(new Set(announcementsData.map(a => a.category)))];

    const filtered = announcementsData.filter(a =>
        activeCategory === "All" || a.category === activeCategory
    );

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
                        <Megaphone className="w-4 h-4" /> Media Centre
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat mb-4">
                        Announcements
                    </h1>
                    <p className="text-lg text-muted-foreground mx-auto max-w-2xl">
                        Official announcements, notices, tenders, and communications from the Tanzania Wildlife Management Authority.
                    </p>
                </motion.div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {[
                        { label: "Total Announcements", value: announcementsData.length, color: "text-primary" },
                        { label: "Urgent", value: announcementsData.filter(a => a.priority === "high").length, color: "text-red-500" },
                        { label: "Important", value: announcementsData.filter(a => a.priority === "medium").length, color: "text-[#a37c00]" },
                        { label: "New", value: announcementsData.filter(a => a.isNew).length, color: "text-emerald-500" },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className="bg-card rounded-2xl p-5 border border-border/50 text-center shadow-sm"
                        >
                            <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
                            <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mt-1">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-2 mb-10 justify-center">
                    {allCategories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2 rounded-full font-bold text-xs tracking-wider uppercase transition-all shadow-sm border ${
                                activeCategory === cat
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "bg-card text-muted-foreground hover:bg-muted border-border"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Announcements List */}
                <div className="space-y-4">
                    {filtered.map((announcement, index) => {
                        const pConfig = priorityConfig[announcement.priority];
                        const PriorityIcon = pConfig.icon;

                        return (
                            <motion.div
                                key={announcement.id}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.06 }}
                            >
                                <Link
                                    to={`/media-centre/announcements/${announcement.id}`}
                                    className={`group bg-card rounded-2xl border shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col md:flex-row ${
                                        announcement.priority === "high" ? "border-red-500/30" : "border-border/50"
                                    }`}
                                >
                                    {/* Image Thumbnail */}
                                    <div className="md:w-56 lg:w-64 h-48 md:h-auto relative overflow-hidden flex-shrink-0">
                                        <OptimizedImage
                                            src={announcement.image}
                                            alt={announcement.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            containerClassName="w-full h-full"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 md:bg-gradient-to-l" />
                                        {/* Priority Badge on Image */}
                                        <div className="absolute top-3 left-3 md:hidden">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${pConfig.color} backdrop-blur-sm flex items-center gap-1`}>
                                                <PriorityIcon className="w-3 h-3" /> {pConfig.label}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 md:p-8 flex-1 flex flex-col md:flex-row items-start md:items-center gap-4">
                                        {/* Priority Icon (Desktop) */}
                                        <div className={`hidden md:flex p-3 rounded-xl ${pConfig.color} flex-shrink-0`}>
                                            <PriorityIcon className="w-6 h-6" />
                                        </div>

                                        {/* Text Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-2 flex-wrap">
                                                <span className={`px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${pConfig.color}`}>
                                                    {pConfig.label}
                                                </span>
                                                <span className="px-3 py-0.5 rounded-full bg-muted text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
                                                    {announcement.category}
                                                </span>
                                                {announcement.isNew && (
                                                    <span className="px-3 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest animate-pulse">
                                                        New
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="text-lg font-black font-montserrat text-foreground group-hover:text-primary transition-colors leading-snug mb-2">
                                                {announcement.title}
                                            </h3>
                                            <p className="text-foreground/60 text-sm line-clamp-2 mb-3">
                                                {announcement.excerpt}
                                            </p>
                                            <div className="flex items-center gap-4 text-muted-foreground text-sm">
                                                <span className="flex items-center gap-1.5 font-semibold">
                                                    <Clock className="w-4 h-4" /> {announcement.date}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Read More Arrow */}
                                        <div className="flex-shrink-0 hidden md:block">
                                            <div className="p-3 rounded-full bg-muted group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                                <ArrowRight className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-20">
                        <Bell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-foreground mb-2">No announcements found</h3>
                        <p className="text-muted-foreground">No announcements match the selected category.</p>
                    </div>
                )}

                {/* Subscribe CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-16 p-8 md:p-12 rounded-[2.5rem] bg-safari-green text-white shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-safari-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
                    <div className="relative z-10 text-center md:text-left flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-1">
                            <h3 className="text-2xl font-black mb-2 uppercase tracking-tight flex items-center gap-3">
                                <Bell className="w-6 h-6" /> Never Miss an Update
                            </h3>
                            <p className="text-white/80 font-medium">Subscribe to receive official TAWA announcements directly in your inbox.</p>
                        </div>
                        <div className="flex gap-2 w-full md:w-auto">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="px-5 py-3 rounded-full bg-white/10 backdrop-blur text-white placeholder:text-white/50 border border-white/20 focus:outline-none focus:border-safari-gold flex-1 md:w-64"
                            />
                            <button className="px-6 py-3 bg-safari-gold text-white font-black uppercase tracking-widest text-xs rounded-full hover:bg-safari-gold/90 transition-all whitespace-nowrap">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            <Footer />
        </div>
    );
};

export default Announcements;
