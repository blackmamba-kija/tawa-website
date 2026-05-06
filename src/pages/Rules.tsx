import { useEffect, useState } from "react";
import { ShieldCheck, AlertTriangle, Loader2, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { api, resolveImage } from "../api";

const AutoLayoutContent = ({ html }: { html: string }) => {
    if (!html) return null;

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

    if (currentTextLines.length > 0) elements.push({ type: 'textBlock', lines: currentTextLines });
    if (currentCards.length > 0) elements.push({ type: 'grid', cards: currentCards });

    return (
        <div className="w-full space-y-16">
            {elements.map((el, i) => {
                if (el.type === 'textBlock') {
                    return (
                        <div key={i} className="max-w-4xl mx-auto space-y-6">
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
                    );
                }
                if (el.type === 'grid') {
                    return (
                        <div key={i} className="grid md:grid-cols-2 gap-8 w-full max-w-none">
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

const Rules = () => {
    const [page, setPage] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const res = await api.getTourism();
                const found = res.data.find((p: any) => p.slug === 'park-rules');
                setPage(found);
            } catch (err) {
                console.error("Error fetching rules page:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPage();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
        );
    }

    const defaultImage = "/images/destinations/piti/main.jpg";

    return (
        <div className="min-h-screen bg-background flex flex-col pt-20">
            <Navbar />

            {/* Hero Header */}
            <div className="relative h-[50vh] w-full overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
                    style={{ backgroundImage: `url(${page?.image ? resolveImage(page.image) : defaultImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/20" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 max-w-7xl mx-auto pb-16">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-safari-gold/20 border border-safari-gold/30 text-safari-gold text-[10px] font-black uppercase tracking-widest mb-6 backdrop-blur-md w-fit">
                            <ShieldCheck className="w-4 h-4" /> Code of Conduct
                        </div>
                        <h1 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter font-montserrat drop-shadow-2xl mb-4">
                            {page?.title || "Rules & Regulations"}
                        </h1>
                        <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl">
                            {page?.meta_description || "Essential safety guidelines and conservation rules to master before entering any protected area."}
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full flex-grow">
                {page ? (
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
                        <AutoLayoutContent html={page.content} />
                    </motion.div>
                ) : (
                    <div className="text-center py-20 bg-muted/20 rounded-[3rem] border border-dashed border-border">
                        <AlertTriangle className="w-16 h-16 text-muted-foreground/20 mx-auto mb-6" />
                        <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Content Not Found</h3>
                        <p className="text-muted-foreground">The Park Rules are currently being updated in the CMS.</p>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default Rules;
