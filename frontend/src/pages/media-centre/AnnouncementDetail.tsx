import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User, Share2, Download, AlertCircle, Info, CheckCircle2, ArrowRight, Megaphone, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import api, { getFileUrl as resolveImage } from "../../api";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import OptimizedImage from "../../components/OptimizedImage";

const priorityConfig = {
    high: { color: "bg-red-500/15 text-red-600 dark:text-red-400", border: "border-red-500/30", icon: AlertCircle, label: "Urgent" },
    medium: { color: "bg-safari-gold/15 text-[#a37c00]", border: "border-safari-gold/30", icon: Info, label: "Important" },
    low: { color: "bg-primary/10 text-primary", border: "border-primary/30", icon: CheckCircle2, label: "General" },
};

const AnnouncementDetail = () => {
    const { id } = useParams<{ id: string }>();
    const [announcement, setAnnouncement] = useState<any>(null);
    const [relatedAnnouncements, setRelatedAnnouncements] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!id) return;
            try {
                // If ID starts with ann- (from our mapping in list page), strip it
                const actualId = id.startsWith('ann-') ? id.replace('ann-', '') : id;
                const res = await api.getAnnouncementDetail(actualId);
                const a = res.data;
                
                const mapped = {
                    id: a.id,
                    category: a.type || "General",
                    title: a.title,
                    content: a.content,
                    date: new Date(a.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                    author: a.author || "TAWA Admin",
                    image: resolveImage(a.image_path || a.image),
                    priority: a.type === "Urgent" ? "high" : (a.type === "Important" ? "medium" : "low"),
                    isNew: new Date(a.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                };
                
                setAnnouncement(mapped);

                // Fetch other announcements for "Related" section
                const allRes = await api.getAnnouncements();
                const related = allRes.data
                    .filter((item: any) => item.id.toString() !== actualId.toString())
                    .slice(0, 3)
                    .map((item: any) => ({
                        id: item.id,
                        title: item.title,
                        date: new Date(item.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                        image: resolveImage(item.image_path || item.image),
                        priority: item.type === "Urgent" ? "high" : (item.type === "Important" ? "medium" : "low"),
                    }));
                setRelatedAnnouncements(related);
                
            } catch (error) {
                console.error("Error fetching announcement detail", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px]">
                <Navbar />
                <div className="flex-grow flex flex-col items-center justify-center p-8">
                    <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                    <p className="uppercase font-black tracking-widest text-muted-foreground">Loading Announcement...</p>
                </div>
                <Footer />
            </div>
        );
    }

    if (!announcement) {
        return (
            <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px]">
                <Navbar />
                <div className="flex-grow flex flex-col items-center justify-center p-8">
                    <div className="text-center">
                        <Megaphone className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
                        <h1 className="text-3xl font-black mb-4 text-foreground font-montserrat uppercase">Announcement Not Found</h1>
                        <p className="text-muted-foreground mb-8">The announcement you're looking for may have been removed or doesn't exist.</p>
                        <Link to="/media-centre/announcements" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all uppercase tracking-wider text-sm">
                            <ArrowLeft className="w-4 h-4" /> Back to All Announcements
                        </Link>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    const pConfig = priorityConfig[announcement.priority as keyof typeof priorityConfig] || priorityConfig.low;
    const PriorityIcon = pConfig.icon;

    return (
        <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px] lg:pt-[220px]">
            <Navbar />

            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full">
                {/* Back Button */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8"
                >
                    <Link to="/media-centre/announcements" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-medium">
                        <ArrowLeft className="w-5 h-5" /> Back to Announcements
                    </Link>
                </motion.div>

                {/* Header Information */}
                <header className="mb-10">
                    {/* Priority & Category Badges */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 mb-6 flex-wrap"
                    >
                        <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${pConfig.color}`}>
                            <PriorityIcon className="w-3.5 h-3.5" />
                            {pConfig.label}
                        </span>
                        <span className="px-4 py-1.5 rounded-full bg-muted text-muted-foreground text-xs font-bold uppercase tracking-widest">
                            {announcement.category}
                        </span>
                        {announcement.isNew && (
                            <span className="px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-widest">
                                New
                            </span>
                        )}
                    </motion.div>

                    {/* Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat leading-tight mb-8"
                    >
                        {announcement.title}
                    </motion.h1>

                    {/* Metadata Bar */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap items-center gap-6 py-6 border-y border-border/50 text-muted-foreground font-semibold text-sm"
                    >
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-safari-gold" />
                            {announcement.date}
                        </div>
                        <div className="flex items-center gap-2">
                            <User className="w-5 h-5 text-safari-gold" />
                            {announcement.author}
                        </div>
                        <div className="ml-auto flex items-center gap-3">
                            <button className="flex items-center gap-2 hover:text-primary transition-colors">
                                <Share2 className="w-5 h-5" />
                                Share
                            </button>
                            <button className="flex items-center gap-2 hover:text-primary transition-colors">
                                <Download className="w-5 h-5" />
                                PDF
                            </button>
                        </div>
                    </motion.div>
                </header>

                {/* Featured Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7 }}
                    className="relative rounded-3xl overflow-hidden mb-12 shadow-2xl aspect-[16/9]"
                >
                    <OptimizedImage
                        src={announcement.image}
                        alt={announcement.title}
                        className="w-full h-full object-cover"
                        containerClassName="w-full h-full"
                    />
                    {/* Priority ribbon */}
                    <div className={`absolute top-6 left-6 px-5 py-2 rounded-full ${pConfig.color} backdrop-blur-md border ${pConfig.border} font-black text-xs uppercase tracking-widest flex items-center gap-2`}>
                        <PriorityIcon className="w-4 h-4" />
                        {pConfig.label} Notice
                    </div>
                </motion.div>

                {/* Announcement Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-montserrat prose-headings:font-black prose-headings:uppercase prose-headings:text-xl prose-headings:mt-10 prose-headings:mb-4 prose-p:text-foreground/90 prose-p:leading-relaxed prose-strong:text-safari-gold prose-li:text-foreground/85 prose-ul:space-y-2"
                    dangerouslySetInnerHTML={{ __html: announcement.content }}
                />

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-12 flex flex-wrap gap-4 pt-8 border-t border-border/50"
                >
                    <button className="px-8 py-3.5 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 uppercase tracking-widest text-sm flex items-center gap-2">
                        <Download className="w-4 h-4" /> Download Full Notice (PDF)
                    </button>
                    <button className="px-8 py-3.5 bg-card text-foreground font-bold rounded-xl shadow-sm border border-border hover:bg-muted transition-all uppercase tracking-widest text-sm flex items-center gap-2">
                        <Share2 className="w-4 h-4" /> Share Announcement
                    </button>
                </motion.div>

                {/* Related Announcements */}
                {relatedAnnouncements.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mt-20"
                    >
                        <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                            <h3 className="text-2xl font-black text-foreground font-montserrat uppercase">Other Announcements</h3>
                            <Link to="/media-centre/announcements" className="text-primary font-bold text-sm uppercase tracking-widest flex items-center gap-1">
                                View All <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            {relatedAnnouncements.map((related, index) => {
                                const rConfig = priorityConfig[related.priority as keyof typeof priorityConfig] || priorityConfig.low;
                                const RIcon = rConfig.icon;
                                return (
                                    <Link
                                        key={related.id}
                                        to={`/media-centre/announcements/${related.id}`}
                                        className="group bg-card rounded-2xl border border-border/50 overflow-hidden shadow-sm hover:shadow-lg transition-all"
                                    >
                                        <div className="h-40 relative overflow-hidden">
                                            <OptimizedImage
                                                src={related.image}
                                                alt={related.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                containerClassName="w-full h-full"
                                            />
                                            <div className="absolute top-3 left-3">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${rConfig.color} backdrop-blur-sm flex items-center gap-1`}>
                                                    <RIcon className="w-3 h-3" /> {rConfig.label}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-5">
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{related.date}</span>
                                            <h4 className="text-sm font-black font-montserrat mt-2 group-hover:text-primary transition-colors leading-snug text-foreground line-clamp-2">
                                                {related.title}
                                            </h4>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}

                {/* Stay Informed CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-16 p-8 md:p-12 rounded-[2.5rem] bg-safari-green text-white shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-safari-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                    <div className="relative z-10 text-center md:text-left flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-1">
                            <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">Stay Updated</h3>
                            <p className="text-white/80 font-medium">Subscribe to receive official TAWA announcements and notices directly in your inbox.</p>
                        </div>
                        <button className="px-8 py-4 bg-safari-gold text-white font-black uppercase tracking-widest text-xs rounded-full hover:bg-card transition-all">
                            Subscribe Now
                        </button>
                    </div>
                </motion.div>
            </article>

            <Footer />
        </div>
    );
};

export default AnnouncementDetail;
