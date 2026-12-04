import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { api, resolveImage } from "../api";
import { Camera, ArrowRight, Loader2, MapPin } from "lucide-react";
import HuntingTourismContent from "../components/tourism/HuntingTourismContent";

const AutoLayoutContent = ({ html }: { html: string }) => {
    if (!html) return null;

    // Fast, robust parser that extracts text out of CMS HTML and converts numbered lists to grids
    const cleanLines = html.replace(/<br\s*\/?>/gi, '\n')
                           .replace(/<\/p>/gi, '\n')
                           .replace(/<[^>]+>/g, '')
                           .replace(/&nbsp;/g, ' ')
                           .split('\n')
                           .map((l: string) => l.trim())
                           .filter((l: string) => l.length > 0);

    const elements: any[] = [];
    let currentCards: any[] = [];
    let currentTextLines: string[] = [];

    cleanLines.forEach((line: string) => {
        const match = line.match(/^(\d+)\.\s*([^:]+):\s*(.*)/);
        if (match) {
            if (currentTextLines.length > 0) {
                elements.push({ type: 'textBlock', lines: currentTextLines });
                currentTextLines = [];
            }
            currentCards.push({
                num: match[1],
                title: match[2].trim(),
                desc: match[3].trim()
            });
        } else {
            if (currentCards.length > 0) {
                elements.push({ type: 'grid', cards: currentCards });
                currentCards = [];
            }
            currentTextLines.push(line);
        }
    });

    if (currentTextLines.length > 0) {
        elements.push({ type: 'textBlock', lines: currentTextLines });
    }
    if (currentCards.length > 0) {
        elements.push({ type: 'grid', cards: currentCards });
    }

    return (
        <div className="w-full space-y-16">
            {elements.map((el, i) => {
                if (el.type === 'textBlock') {
                    return (
                        <div key={i} className="max-w-4xl mx-auto bg-card/50 backdrop-blur-md border border-border/50 shadow-2xl rounded-[2.5rem] p-8 md:p-14 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-64 h-64 bg-safari-gold/5 rounded-full blur-[80px]" />
                            <div className="relative z-10 space-y-6">
                                {el.lines.map((line: string, k: number) => {
                                    if (line.length > 0 && line.length < 70 && !line.includes('.') && line === line.toUpperCase()) {
                                        return <h2 key={k} className="text-3xl md:text-4xl text-center font-black uppercase tracking-tight font-montserrat">{line}</h2>
                                    }
                                    if (line.length > 0 && line.length < 70 && !line.includes('.')) {
                                        return <h3 key={k} className="text-2xl font-black uppercase tracking-tight text-safari-gold font-montserrat">{line}</h3>
                                    }
                                    return <p key={k} className="text-xl text-muted-foreground leading-relaxed">{line}</p>
                                })}
                            </div>
                        </div>
                    );
                }
                if (el.type === 'grid') {
                    return (
                        <div key={i} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-none">
                            {el.cards.map((c: any, j: number) => (
                                <div key={j} className="bg-card border border-border shadow-xl rounded-[2.5rem] p-8 hover:border-safari-gold/50 transition-all hover:-translate-y-2 group flex flex-col h-full">
                                    <div className="flex items-center gap-6 mb-6">
                                        <div className="w-16 h-16 shrink-0 rounded-[1.2rem] bg-safari-gold/10 flex flex-col items-center justify-center text-safari-gold font-black text-2xl group-hover:scale-110 group-hover:bg-safari-gold group-hover:text-white transition-all shadow-lg shadow-safari-gold/10">{c.num}</div>
                                        <h4 className="text-2xl font-black uppercase tracking-tight text-foreground m-0 font-montserrat leading-tight">{c.title}</h4>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed text-lg flex-1">{c.desc}</p>
                                </div>
                            ))}
                        </div>
                    )
                }
                return null;
            })}
        </div>
    );
};

const TourismDetail = () => {
    const { slug } = useParams();
    const [page, setPage] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const res = await api.getTourism();
                const found = res.data.find((p: any) => p.slug === slug);
                setPage(found);
            } catch (err) {
                console.error("Error fetching tourism page:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPage();
    }, [slug]);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
        );
    }

    if (!page) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar />
                <div className="max-w-7xl mx-auto px-4 py-32 text-center">
                    <h1 className="text-4xl font-black mb-6 uppercase tracking-tight font-montserrat">Activity Not Found</h1>
                    <p className="text-muted-foreground mb-8">This tourism activity hasn't been mapped yet in our system.</p>
                    <Link to="/tourism" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-sm">
                        Back to Tourism
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[60vh] flex items-center justify-center overflow-hidden pt-20">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 group-hover:scale-105"
                    style={{ backgroundImage: `url(${page.image ? resolveImage(page.image) : '/images/front-page/hero-main.jpg'})` }}
                />
                <div className="absolute inset-0 bg-black/60" />
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-safari-gold/20 border border-safari-gold/30 text-safari-gold text-[10px] font-black uppercase tracking-widest mb-6 backdrop-blur-md">
                            <MapPin className="w-3 h-3" /> Explore Activities
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight font-montserrat leading-tight">
                            {page.title}
                        </h1>
                    </motion.div>
                </div>
            </div>

            {/* Content Area */}
            <div className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
                {['hunting', 'overview-2', 'hunting-tourism'].includes(slug || '') ? (
                    <HuntingTourismContent />
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        {/* Section Title Identifier */}
                        <div className="flex items-center gap-4 mb-12 max-w-4xl mx-auto">
                            <div className="h-px flex-1 bg-border" />
                            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-safari-gold/10 border border-safari-gold/20">
                                <Camera className="w-4 h-4 text-safari-gold" />
                                <span className="text-safari-gold font-black text-[11px] uppercase tracking-[0.3em]">{page.title}</span>
                            </div>
                            <div className="h-px flex-1 bg-border" />
                        </div>
                        <AutoLayoutContent html={page.content} />
                    </motion.div>
                )}

                <div className="mt-24 grid md:grid-cols-2 gap-12 items-center bg-card rounded-[3rem] p-12 border border-border shadow-2xl overflow-hidden relative group">
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-safari-gold/5 blur-[100px] rounded-full pointer-events-none" />
                    <div>
                        <h3 className="text-3xl font-black mb-6 uppercase tracking-tight font-montserrat">Ready for adventure?</h3>
                        <p className="text-muted-foreground mb-8 text-lg leading-relaxed">Book your experience today or inquire about permits and seasonal availability for this activity.</p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-safari-green text-white rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:scale-105 transition-all shadow-xl active:scale-95">
                                Book Experience <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link to="/plan-visit" className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-border text-foreground rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-white/10 transition-all">
                                Visitor Guide
                            </Link>
                        </div>
                    </div>
                    <div className="relative group/img rounded-3xl overflow-hidden shadow-2xl">
                         <img loading="lazy" decoding="async" src="/images/destinations/general/dest-1.jpg" alt="Adventure" className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default TourismDetail;
