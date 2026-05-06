import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { api, resolveImage } from "../api";
import { TrendingUp, ArrowRight, Loader2 } from "lucide-react";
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

const InvestmentDetail = () => {
    const { slug } = useParams();
    const [page, setPage] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const res = await api.getInvestments();
                const found = res.data.find((p: any) => p.slug === slug);
                setPage(found);
            } catch (err) {
                console.error("Error fetching investment page:", err);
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
                    <h1 className="text-4xl font-black mb-6 uppercase tracking-tight font-montserrat">Module Not Found</h1>
                    <p className="text-muted-foreground mb-8">The requested investment module hasn't been deployed yet.</p>
                    <Link to="/investments" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-sm">
                        Back to Investments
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
            <div className="relative h-[50vh] flex items-center pt-20 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
                    style={{ backgroundImage: `url(${page.image ? resolveImage(page.image) : '/images/front-page/hero-main.jpg'})` }}
                />
                <div className="absolute inset-0 bg-[#3d5219]/80 backdrop-blur-sm" />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-l-8 border-safari-gold pl-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="text-safari-gold font-black uppercase tracking-[0.3em] text-xs mb-4">Investment Portal</p>
                        <h1 className="text-4xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight font-montserrat leading-tight">
                            {page.title}
                        </h1>
                    </motion.div>
                </div>
            </div>

            {/* Content Area */}
            <div className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <AutoLayoutContent html={page.content} />
                </motion.div>

                <div className="mt-20 p-12 bg-card rounded-[2.5rem] border border-border shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full -mr-32 -mt-32 group-hover:bg-primary/10 transition-colors" />
                    <div className="relative z-10">
                        <h3 className="text-2xl font-black mb-4 uppercase tracking-tight font-montserrat">Take the next step</h3>
                        <p className="text-muted-foreground mb-8 text-lg">Interested in this opportunity? Our strategic team is ready to provide you with all technical details and concession maps.</p>
                        <Link to="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-safari-green text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-xl shadow-green-500/20 active:scale-95">
                            Connect with Investment Team <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default InvestmentDetail;
