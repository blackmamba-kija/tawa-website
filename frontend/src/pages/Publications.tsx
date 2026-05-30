import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, Search, BookOpen, Newspaper, Image, FlaskConical, DollarSign, FolderOpen, ArrowLeft, ExternalLink, Calendar, Eye, Scale, BarChart3 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { api, getFileUrl } from "../api";

interface Publication {
    id: string;
    title: string;
    description: string;
    category: string;
    type: string;
    size: string;
    date: string;
    year: string;
    downloads?: number;
    file_path?: string;
}

const publicationsData: Publication[] = [];

const categories = [
    { name: "All Publications", icon: BookOpen, color: "text-primary" },
    { name: "Regulations", icon: Scale, color: "text-red-500" },
    { name: "Newsletter", icon: Newspaper, color: "text-purple-500" },
    { name: "Brochures", icon: Image, color: "text-orange-500" },
    { name: "Research Publications", icon: FlaskConical, color: "text-blue-500" },
    { name: "Statistical Reports", icon: BarChart3, color: "text-cyan-500" },
    { name: "Financial Reports", icon: DollarSign, color: "text-emerald-500" },
    { name: "Other Publications", icon: FolderOpen, color: "text-slate-500" },
];

const categoryColors: Record<string, string> = {
    "Regulations": "bg-red-500",
    "Newsletter": "bg-purple-500",
    "Brochures": "bg-orange-500",
    "Research Publications": "bg-blue-500",
    "Statistical Reports": "bg-cyan-500",
    "Financial Reports": "bg-emerald-500",
    "Other Publications": "bg-slate-500",
};

const hashToCategoryMap: Record<string, string> = {
    "regulations": "Regulations",
    "newsletter": "Newsletter",
    "brochures": "Brochures",
    "research": "Research Publications",
    "statistics": "Statistical Reports",
    "financial": "Financial Reports",
    "other": "Other Publications",
};

const Publications = () => {
    const location = useLocation();
    const [activeCategory, setActiveCategory] = useState("All Publications");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState<"date" | "downloads">("date");
    const [publications, setPublications] = useState<Publication[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getPublications()
            .then(res => {
                setPublications(Array.isArray(res.data) ? res.data : []);
            })
            .catch(() => {
                setPublications([]);
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        const hash = location.hash.replace("#", "");
        if (hash && hashToCategoryMap[hash]) {
            setActiveCategory(hashToCategoryMap[hash]);
        }
    }, [location.hash]);

    const filtered = publications
        .filter(pub => {
            const matchesCategory = activeCategory === "All Publications" || pub.category === activeCategory;
            const matchesSearch = pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                pub.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        })
        .sort((a, b) => {
            if (sortBy === "downloads") return (b.downloads || 0) - (a.downloads || 0);
            return 0;
        });

    const categoryCount = (cat: string) =>
        cat === "All Publications"
            ? publications.length
            : publications.filter(p => p.category === cat).length;

    return (
        <div className="min-h-screen bg-background pt-[180px]">
            <Navbar />

            {/* Hero Section - Refined Design with Mesh Gradient */}
            <div className="relative h-[40vh] flex items-center pt-24 overflow-hidden border-b-4 border-safari-gold bg-slate-900">
                {/* Animated Background Orbs for 'Wonderful' look */}
                <div className="absolute top-0 -left-20 w-96 h-96 bg-safari-green/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-0 -right-20 w-96 h-96 bg-safari-gold/20 rounded-full blur-[100px] animate-pulse delay-700" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(50,70,30,0.15)_0%,transparent_70%)]" />
                
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <motion.div
                        className="flex flex-col items-center text-center"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 backdrop-blur-md text-safari-gold text-xs font-bold uppercase tracking-[0.2em] mb-8 border border-white/10 shadow-[0_0_20px_rgba(234,179,8,0.1)]">
                            <BookOpen className="w-3.5 h-3.5" /> Resource Library
                        </div>
                        <h1 className="text-5xl md:text-8xl font-black text-white mb-6 uppercase tracking-tighter font-montserrat leading-none">
                            Official <span className="text-safari-gold">Archive</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/70 leading-relaxed font-medium max-w-2xl mx-auto">
                            The central access point for <span className="text-white">Regulations</span>, <span className="text-white">Statistics</span>, and <span className="text-white">Official Reports</span> ensuring total transparency.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
                {/* Category Navigation */}
                <div className="mb-10">
                    <div className="flex flex-wrap gap-3 justify-center">
                        {categories.map((cat) => {
                            const Icon = cat.icon;
                            const count = categoryCount(cat.name);
                            return (
                                <button
                                    key={cat.name}
                                    onClick={() => setActiveCategory(cat.name)}
                                    className={`px-5 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all shadow-sm border flex items-center gap-2 ${
                                        activeCategory === cat.name
                                            ? "bg-primary text-primary-foreground border-primary shadow-lg"
                                            : "bg-card text-muted-foreground hover:bg-muted border-border"
                                    }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {cat.name}
                                    <span className={`ml-1 px-2 py-0.5 rounded-full text-[10px] font-black ${
                                        activeCategory === cat.name
                                            ? "bg-primary-foreground/20 text-primary-foreground"
                                            : "bg-muted text-muted-foreground"
                                    }`}>
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Search & Sort Bar */}
                <div className="flex flex-col md:flex-row gap-4 mb-10">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search publications by title or keyword..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground font-semibold whitespace-nowrap">Sort by:</span>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as "date" | "downloads")}
                            className="px-4 py-3 rounded-xl border border-border bg-card text-foreground font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                        >
                            <option value="date">Latest First</option>
                            <option value="downloads">Most Downloaded</option>
                        </select>
                    </div>
                </div>

                {/* Results Count */}
                <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                    <h3 className="text-xl font-black text-foreground font-montserrat uppercase">
                        {activeCategory === "All Publications" ? "All Publications" : activeCategory}
                    </h3>
                    <span className="text-sm text-muted-foreground font-semibold">
                        {filtered.length} publication{filtered.length !== 1 ? "s" : ""}
                    </span>
                </div>

                {/* Publications Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((item, i) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <div
                                    className="group p-0 bg-card rounded-3xl border border-border shadow-md hover:shadow-2xl transition-all flex flex-col h-full overflow-hidden"
                                >
                                    {/* Document Preview Area */}
                                    <div className="relative h-56 bg-gradient-to-br from-muted to-muted/30 flex items-center justify-center overflow-hidden">
                                        {/* Category-colored top stripe */}
                                        <div className={`absolute top-0 left-0 right-0 h-1.5 ${categoryColors[item.category] || "bg-primary"}`} />

                                        {/* Category badge - Glassmorphism */}
                                        <div className={`absolute top-5 left-5 backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 text-foreground px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg`}>
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${categoryColors[item.category] || "bg-primary"}`} />
                                                {item.category}
                                            </div>
                                        </div>

                                        {/* Year badge - Glassmorphism */}
                                        <div className="absolute top-5 right-5 backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 text-foreground px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                                            {item.year || item.date?.split(' ').pop()}
                                        </div>

                                        {/* Document Icon - Enhanced */}
                                        <div className="flex flex-col items-center gap-3 relative z-10">
                                            <div className="w-20 h-24 bg-card rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.2)] border border-border/50 flex items-center justify-center relative group-hover:scale-110 group-hover:-rotate-2 transition-all duration-500">
                                                <FileText className="w-10 h-10 text-muted-foreground/40 group-hover:text-safari-green transition-colors" />
                                                <div className={`absolute -bottom-2 -right-2 w-8 h-8 ${categoryColors[item.category] || "bg-primary"} rounded-lg flex items-center justify-center shadow-lg`}>
                                                    <span className="text-white text-[10px] font-black uppercase">PDF</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Background decoration */}
                                        <div className={`absolute -bottom-10 -right-10 w-32 h-32 ${categoryColors[item.category] || "bg-primary"} opacity-5 rounded-full blur-3xl`} />
                                    </div>

                                    {/* Content */}
                                    <div className="p-8 flex flex-col flex-grow">
                                        <h3 className="text-xl font-black font-montserrat mb-4 text-foreground leading-tight group-hover:text-safari-green transition-colors line-clamp-2 min-h-[3.5rem]">
                                            {item.title}
                                        </h3>
                                        <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow leading-relaxed font-medium">
                                            {item.description}
                                        </p>

                                        {/* Meta - Enhanced */}
                                        <div className="flex items-center justify-between text-[11px] text-muted-foreground font-bold border-t border-border/50 pt-5 mb-6 bg-transparent">
                                            <div className="flex items-center gap-4">
                                                <span className="flex items-center gap-1.5">
                                                    <Calendar className="w-4 h-4 text-safari-gold" /> {item.date ? new Date(item.date).toLocaleDateString('en-US', {day:'numeric', month:'short', year:'numeric'}) : ''}
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <Download className="w-4 h-4 text-safari-green" /> {item.downloads?.toLocaleString() || 0}
                                                </span>
                                            </div>
                                            <span className="bg-muted px-3 py-1 rounded-lg uppercase tracking-wider text-[10px]">{item.size || 'PDF'}</span>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                                            <Link 
                                                to={`/publications/${item.id}`}
                                                className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 text-center"
                                            >
                                                <Eye className="w-4 h-4" /> View
                                            </Link>
                                            <a 
                                                href={getFileUrl(item.file_path)} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                download
                                                className="px-4 py-2.5 bg-muted text-foreground font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-muted/70 transition-all flex items-center justify-center gap-2"
                                            >
                                                <Download className="w-4 h-4" /> PDF
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* No Results */}
                {filtered.length === 0 && (
                    <div className="text-center py-20">
                        <FileText className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-foreground mb-2">No publications found</h3>
                        <p className="text-muted-foreground">Try adjusting your search query or filter category.</p>
                    </div>
                )}

                {/* Archive Search Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-20 p-8 md:p-12 rounded-[2.5rem] bg-safari-green text-white shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-safari-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
                    <div className="relative z-10 text-center md:text-left flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-1">
                            <h3 className="text-2xl font-black mb-2 uppercase tracking-tight flex items-center gap-3">
                                <BookOpen className="w-6 h-6" /> Full Publication Archive
                            </h3>
                            <p className="text-white/80 font-medium">
                                We maintain an extensive digital library of gazetted notices, research papers, and official documents dating back to 2016.
                            </p>
                        </div>
                        <button className="px-8 py-4 bg-safari-gold text-white font-black uppercase tracking-widest text-xs rounded-full hover:bg-safari-gold/90 transition-all whitespace-nowrap flex items-center gap-2">
                            <ExternalLink className="w-4 h-4" /> Browse Archive
                        </button>
                    </div>
                </motion.div>
            </div>

            <Footer />
        </div>
    );
};

export default Publications;
