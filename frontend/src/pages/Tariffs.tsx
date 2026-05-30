import { useEffect, useState } from "react";
import { Banknote, FileText, Info, Loader2, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { api, resolveImage } from "../api";

const DynamicContent = ({ html }: { html: string }) => {
    if (!html) return null;

    // We use a hybrid approach: if it looks like a numbered list, use cards. 
    // If it contains a table, render the HTML but style it.
    
    if (html.includes('<table')) {
        return (
            <div 
                className="prose prose-invert max-w-none 
                prose-table:w-full prose-table:border-collapse prose-table:border prose-table:border-border
                prose-th:p-4 prose-th:bg-muted/50 prose-th:font-black prose-th:uppercase prose-th:text-xs prose-th:tracking-wider prose-th:text-muted-foreground
                prose-td:p-4 prose-td:border-b prose-td:border-border/50 prose-td:text-foreground prose-td:font-medium
                prose-tr:hover:bg-muted/20 prose-tr:transition-colors"
                dangerouslySetInnerHTML={{ __html: html }} 
            />
        );
    }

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
        <div className="w-full space-y-12">
            {elements.map((el, i) => {
                if (el.type === 'textBlock') {
                    return (
                        <div key={i} className="max-w-4xl mx-auto space-y-6">
                            {el.lines.map((line: string, k: number) => {
                                if (line.length > 0 && line.length < 70 && !line.includes('.') && line === line.toUpperCase()) {
                                    return <h2 key={k} className="text-3xl md:text-4xl text-center font-black uppercase tracking-tight font-montserrat">{line}</h2>
                                }
                                return <p key={k} className="text-xl text-muted-foreground leading-relaxed">{line}</p>
                            })}
                        </div>
                    );
                }
                if (el.type === 'grid') {
                    return (
                        <div key={i} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {el.cards.map((c: any, j: number) => (
                                <div key={j} className="bg-card border border-border shadow-xl rounded-[2.5rem] p-8 hover:border-safari-green/50 transition-all hover:-translate-y-2 group flex flex-col h-full">
                                    <div className="flex items-center gap-6 mb-6">
                                        <div className="w-16 h-16 shrink-0 rounded-[1.2rem] bg-safari-green/10 flex flex-col items-center justify-center text-safari-green font-black text-2xl group-hover:scale-110 group-hover:bg-safari-green group-hover:text-white transition-all shadow-lg shadow-safari-green/10">{c.num}</div>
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

const Tariffs = () => {
    const [page, setPage] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const res = await api.getTourism();
                const found = res.data.find((p: any) => p.slug === 'tariffs');
                setPage(found);
            } catch (err) {
                console.error("Error fetching tariffs page:", err);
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

    const defaultImage = "/images/destinations/general/tourism-min.jpeg";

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
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-safari-green/20 border border-safari-green/30 text-safari-green text-[10px] font-black uppercase tracking-widest mb-6 backdrop-blur-md w-fit">
                            <MapPin className="w-3 h-3" /> Fees & Charges
                        </div>
                        <h1 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter font-montserrat drop-shadow-2xl mb-4">
                            {page?.title || "Standard Tariffs"}
                        </h1>
                        <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl">
                            {page?.meta_description || "Conservation fees per person per day across TAWA protected areas."}
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full flex-grow">
                <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-black font-montserrat uppercase tracking-tighter text-foreground mb-2 flex items-center gap-4">
                            <Banknote className="w-10 h-10 text-safari-green" /> Schedule of Fees
                        </h2>
                        <p className="text-muted-foreground font-medium text-lg">Official conservation and activity rates</p>
                    </div>
                </div>

                {page ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card rounded-[3rem] border border-border p-8 md:p-12 shadow-2xl overflow-hidden">
                        <DynamicContent html={page.content} />
                    </motion.div>
                ) : (
                    <div className="text-center py-20 bg-muted/20 rounded-[3rem] border border-dashed border-border">
                        <Info className="w-16 h-16 text-muted-foreground/20 mx-auto mb-6" />
                        <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Content Not Found</h3>
                        <p className="text-muted-foreground">The Tariffs schedule is currently being updated in the CMS.</p>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default Tariffs;
