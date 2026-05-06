import { useEffect, useState } from "react";
import { FileText, Mail, Loader2, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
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
                                    return <h3 key={k} className="text-2xl font-black uppercase tracking-tight text-blue-500 font-montserrat">{line}</h3>
                                }
                                return <p key={k} className="text-xl text-muted-foreground leading-relaxed">{line}</p>
                            })}
                        </div>
                    );
                }
                if (el.type === 'grid') {
                    return (
                        <div key={i} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-none">
                            {el.cards.map((c: any, j: number) => (
                                <div key={j} className="bg-card border border-border shadow-xl rounded-[2.5rem] p-8 hover:border-blue-500/50 transition-all hover:-translate-y-2 group flex flex-col h-full">
                                    <div className="flex items-center gap-6 mb-6">
                                        <div className="w-16 h-16 shrink-0 rounded-[1.2rem] bg-blue-500/10 flex flex-col items-center justify-center text-blue-500 font-black text-2xl group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all shadow-lg shadow-blue-500/10">{c.num}</div>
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

const Permits = () => {
    const [page, setPage] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const res = await api.getTourism();
                const found = res.data.find((p: any) => p.slug === 'permits-visas');
                setPage(found);
            } catch (err) {
                console.error("Error fetching permits page:", err);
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

    const defaultImage = "/images/destinations/general/media-min.jpeg";

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            {/* Hero Header */}
            <div className="relative h-[50vh] w-full overflow-hidden pt-20">
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
                    style={{ backgroundImage: `url(${page?.image ? resolveImage(page.image) : defaultImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/20" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 max-w-7xl mx-auto pb-16">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-500 text-[10px] font-black uppercase tracking-widest mb-6 backdrop-blur-md w-fit">
                            <MapPin className="w-3 h-3" /> Travel Logistics
                        </div>
                        <h1 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter font-montserrat drop-shadow-2xl mb-4">
                            {page?.title || "Permits & Visas"}
                        </h1>
                        <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl">
                            {page?.meta_description || "Check requirements for hunting permits, filming permits, and general tourism entry documentation."}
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
                        <FileText className="w-16 h-16 text-muted-foreground/20 mx-auto mb-6" />
                        <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Content Not Found</h3>
                        <p className="text-muted-foreground">The Permits & Visas content is currently being updated in the CMS.</p>
                    </div>
                )}

                <div className="mt-24 bg-blue-600 text-white rounded-[3rem] p-10 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
                    <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10 w-full md:w-2/3 text-center md:text-left">
                        <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4 drop-shadow-md">Need a specialized permit?</h3>
                        <p className="text-white/90 text-lg md:text-xl font-medium leading-relaxed">Contact our support center directly to initiate your application processing or verify your visa requirements for entry.</p>
                    </div>
                    <div className="relative z-10 w-full md:w-1/3 flex justify-center md:justify-end">
                        <Link to="/contact" className="w-full md:w-auto px-10 py-5 bg-white text-blue-600 font-black text-base uppercase tracking-widest rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all text-center flex justify-center items-center gap-3">
                            <Mail className="w-6 h-6" /> Contact Authority
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Permits;

export default Permits;
