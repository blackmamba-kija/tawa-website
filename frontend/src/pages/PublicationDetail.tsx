import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { 
    ArrowLeft, Calendar, User, Share2, Download, FileText, BookOpen, 
    ArrowRight, Eye, Printer, Scale, Newspaper, Image, FlaskConical, 
    DollarSign, FolderOpen, Loader2, ExternalLink 
} from "lucide-react";
import { api, getFileUrl } from "../api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface Publication {
    id: number;
    title: string;
    description: string;
    category: string;
    type: string;
    size: string;
    date: string;
    year: string;
    downloads?: number;
    author: string;
    content: string;
    pages?: number;
    file_path?: string;
}

const categoryColors: Record<string, string> = {
    "Regulations": "bg-red-500",
    "Newsletter": "bg-purple-500",
    "Brochures": "bg-orange-500",
    "Research Publications": "bg-blue-500",
    "Financial Reports": "bg-emerald-500",
    "Other Publications": "bg-slate-500",
};

const categoryIcons: Record<string, any> = {
    "Regulations": Scale,
    "Newsletter": Newspaper,
    "Brochures": Image,
    "Research Publications": FlaskConical,
    "Financial Reports": DollarSign,
    "Other Publications": FolderOpen,
};

const PublicationDetail = () => {
    const { id } = useParams();
    const [publication, setPublication] = useState<Publication | null>(null);
    const [loading, setLoading] = useState(true);
    const [related, setRelated] = useState<Publication[]>([]);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const res = await api.getPublications();
                const data = res.data || [];
                const found = data.find((p: any) => p.id.toString() === id);
                setPublication(found || null);
                
                if (found) {
                    setRelated(data.filter((p: any) => p.category === found.category && p.id.toString() !== id).slice(0, 3));
                }
            } catch (error) {
                console.error("Error fetching publication detail:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDetail();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col pt-[140px]">
                <Navbar />
                <div className="flex-grow flex flex-col items-center justify-center p-8">
                    <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                    <p className="text-muted-foreground font-medium animate-pulse uppercase tracking-widest text-[10px]">Synchronizing with Library...</p>
                </div>
                <Footer />
            </div>
        );
    }

    if (!publication) {
        return (
            <div className="min-h-screen bg-background flex flex-col pt-[140px]">
                <Navbar />
                <div className="flex-grow flex flex-col items-center justify-center p-8">
                    <div className="text-center">
                        <FileText className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
                        <h1 className="text-3xl font-black mb-4 text-foreground font-montserrat uppercase tracking-tighter leading-none">Publication Not Found</h1>
                        <p className="text-muted-foreground mb-8">The publication you're looking for may have been removed or doesn't exist.</p>
                        <Link to="/publications" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all uppercase tracking-wider text-sm">
                            <ArrowLeft className="w-4 h-4" /> Back to Publications
                        </Link>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    const catColor = categoryColors[publication.category] || "bg-primary";
    const CatIcon = categoryIcons[publication.category] || BookOpen;

    return (
        <div className="min-h-screen bg-background flex flex-col pt-[180px]">
            <Navbar />

            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full">
                {/* Back Button */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8"
                >
                    <Link to="/publications" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold uppercase text-[10px] tracking-widest">
                        <ArrowLeft className="w-5 h-5" /> Back to Publications Archive
                    </Link>
                </motion.div>

                {/* Header */}
                <header className="mb-10">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 mb-6 flex-wrap"
                    >
                        <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white ${catColor}`}>
                            <CatIcon className="w-3.5 h-3.5" />
                            {publication.category}
                        </span>
                        <span className="px-4 py-1.5 rounded-full bg-muted text-muted-foreground text-[10px] font-black uppercase tracking-widest border border-border">
                            {publication.year}
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat leading-tight mb-8"
                    >
                        {publication.title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 }}
                        className="text-lg text-foreground/70 leading-relaxed mb-8 font-medium"
                    >
                        {publication.description}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap items-center gap-6 py-6 border-y border-border/50 text-muted-foreground font-bold uppercase tracking-widest text-[10px]"
                    >
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-safari-gold" />
                            {publication.date ? new Date(publication.date).toLocaleDateString('en-US', {day:'numeric', month:'short', year:'numeric'}) : ''}
                        </div>
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-safari-gold" />
                            {publication.author || 'TAWA Official'}
                        </div>
                        {publication.pages && (
                            <div className="flex items-center gap-2">
                                <BookOpen className="w-4 h-4 text-safari-gold" />
                                {publication.pages} pages
                            </div>
                        )}
                        <div className="flex items-center gap-2 ml-auto">
                            <Download className="w-4 h-4 text-safari-green" />
                            {publication.downloads?.toLocaleString()} downloads
                        </div>
                    </motion.div>
                </header>

                {/* Document Preview Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative rounded-[2.5rem] overflow-hidden mb-12 shadow-2xl bg-card border border-border group"
                >
                    <div className={`h-2 ${catColor}`} />
                    <div className="p-10 md:p-16 flex flex-col items-center justify-center text-center">
                        <div className="w-24 h-32 bg-background rounded-xl shadow-xl border border-border/50 flex items-center justify-center mb-6 relative group-hover:scale-110 transition-transform duration-500">
                            <FileText className="w-12 h-12 text-muted-foreground/30" />
                            <div className={`absolute -bottom-2 -right-2 w-8 h-8 ${catColor} rounded-lg flex items-center justify-center shadow-lg`}>
                                <span className="text-white text-[10px] font-black uppercase">PDF</span>
                            </div>
                        </div>
                        <h3 className="text-xl font-black font-montserrat text-foreground mb-2 px-1">{publication.title}</h3>
                        <p className="text-muted-foreground text-[10px] font-black uppercase tracking-widest mb-8">Official {publication.category} • {publication.size || 'Size N/A'}</p>
                        
                        <div className="flex flex-wrap gap-3 justify-center">
                            {publication.file_path ? (
                                <>
                                    <a 
                                        href={getFileUrl(publication.file_path)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-8 py-4 bg-primary text-primary-foreground font-black rounded-full shadow-lg hover:bg-safari-green transition-all uppercase tracking-widest text-xs flex items-center gap-3"
                                    >
                                        <Download className="w-4 h-4" /> Download Official PDF
                                    </a>
                                    <a 
                                        href={getFileUrl(publication.file_path)}
                                        target="_blank"
                                        className="px-8 py-4 bg-muted text-foreground font-black rounded-full border border-border hover:bg-muted/70 transition-all uppercase tracking-widest text-xs flex items-center gap-3"
                                    >
                                        <Eye className="w-4 h-4" /> Preview Online
                                    </a>
                                </>
                            ) : (
                                <div className="p-4 bg-red-50 text-red-500 rounded-2xl text-[10px] font-black uppercase border border-red-100 italic">
                                    Source file pending availability in archive
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Related Publications */}
                {related.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mt-20"
                    >
                        <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                            <h3 className="text-xl font-black text-foreground font-montserrat uppercase tracking-tighter leading-none">Related Resources</h3>
                            <Link to="/publications" className="text-primary font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform">
                                Full Library <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            {related.map((rel) => (
                                <Link
                                    key={rel.id}
                                    to={`/publications/${rel.id}`}
                                    className="group bg-card rounded-[2rem] border border-border/50 overflow-hidden shadow-sm hover:shadow-2xl transition-all h-full flex flex-col"
                                >
                                    <div className="h-32 bg-muted flex items-center justify-center relative">
                                        <div className={`absolute top-0 left-0 right-0 h-1 ${categoryColors[rel.category] || "bg-primary"}`} />
                                        <div className="w-10 h-14 bg-card rounded-lg shadow-md border border-border/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <FileText className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-2">{rel.date ? new Date(rel.date).toLocaleDateString('en-US', {day:'numeric', month:'short', year:'numeric'}) : ''}</span>
                                        <h4 className="text-sm font-black font-montserrat group-hover:text-primary transition-colors leading-snug text-foreground line-clamp-2">
                                            {rel.title}
                                        </h4>
                                        <div className="mt-auto pt-4 flex items-center justify-between">
                                            <span className="text-[8px] font-black uppercase tracking-widest bg-muted px-2 py-1 rounded-md">PDF • {rel.size || 'N/A'}</span>
                                            <ChevronRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0" />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-16 p-8 md:p-12 rounded-[2.5rem] bg-safari-green text-white shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-safari-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                    <div className="relative z-10 text-center md:text-left flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-1">
                            <h3 className="text-2xl font-black mb-2 uppercase tracking-tight tracking-[0.1rem] leading-none">Official Resource Inquiries</h3>
                            <p className="text-white/80 font-medium">Contact the TAWA Communications desk for specific data requests, research permits, or gazetted announcements.</p>
                        </div>
                        <Link
                            to="/#contact"
                            className="px-10 py-5 bg-safari-gold text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-full hover:bg-white hover:text-safari-green hover:scale-105 active:scale-95 transition-all whitespace-nowrap flex items-center gap-2"
                        >
                            <ExternalLink className="w-4 h-4" /> Contact TAWA
                        </Link>
                    </div>
                </motion.div>
            </article>

            <Footer />
        </div>
    );
};

const ChevronRight = ({ className, size = 20 }: { className?: string, size?: number }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="m9 18 6-6-6-6"/>
    </svg>
);

export default PublicationDetail;
