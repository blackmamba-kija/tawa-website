import { useEffect, useState, useCallback } from "react";
import { 
    Banknote, 
    Info, 
    Loader2, 
    MapPin, 
    ZoomIn, 
    ZoomOut, 
    RotateCcw, 
    Download, 
    ExternalLink, 
    ChevronLeft, 
    ChevronRight, 
    X, 
    Sparkles, 
    CreditCard, 
    ShieldCheck, 
    PhoneCall, 
    Calculator,
    Image as ImageIcon
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { api, resolveImage } from "../api";
import { Link } from "react-router-dom";

interface TariffPhoto {
    id?: string;
    url: string;
    title?: string;
    caption?: string;
    created_at?: string;
}

const DynamicContent = ({ html }: { html: string }) => {
    if (!html) return null;

    // Hybrid approach: if it contains a table, render styled HTML.
    if (html.includes('<table')) {
        return (
            <div 
                className="prose prose-invert max-w-none overflow-x-auto
                prose-table:w-full prose-table:border-collapse prose-table:border prose-table:border-border prose-table:rounded-2xl
                prose-th:p-4 prose-th:bg-muted/60 prose-th:font-black prose-th:uppercase prose-th:text-xs prose-th:tracking-wider prose-th:text-safari-green
                prose-td:p-4 prose-td:border-b prose-td:border-border/50 prose-td:text-foreground prose-td:font-medium prose-td:text-sm md:prose-td:text-base
                prose-tr:hover:bg-muted/30 prose-tr:transition-colors"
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
                                    return <h3 key={k} className="text-2xl md:text-3xl text-center font-black uppercase tracking-tight font-montserrat text-safari-green">{line}</h3>
                                }
                                return <p key={k} className="text-lg md:text-xl text-muted-foreground leading-relaxed">{line}</p>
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
                                        <h4 className="text-xl font-black uppercase tracking-tight text-foreground m-0 font-montserrat leading-tight">{c.title}</h4>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed text-base md:text-lg flex-1">{c.desc}</p>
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

    // Lightbox Zoom Modal State
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [zoomLevel, setZoomLevel] = useState<number>(1);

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

    // Photos list normalization
    const photos: TariffPhoto[] = Array.isArray(page?.photos) ? page.photos : [];

    // Lightbox Controls
    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setZoomLevel(1);
    };

    const closeLightbox = () => {
        setLightboxIndex(null);
        setZoomLevel(1);
    };

    const nextPhoto = useCallback(() => {
        if (lightboxIndex !== null && photos.length > 0) {
            setLightboxIndex((prev) => (prev! + 1) % photos.length);
            setZoomLevel(1);
        }
    }, [lightboxIndex, photos.length]);

    const prevPhoto = useCallback(() => {
        if (lightboxIndex !== null && photos.length > 0) {
            setLightboxIndex((prev) => (prev! - 1 + photos.length) % photos.length);
            setZoomLevel(1);
        }
    }, [lightboxIndex, photos.length]);

    const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.35, 3.5));
    const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.35, 0.7));
    const handleResetZoom = () => setZoomLevel(1);

    // Keyboard shortcuts for Lightbox
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (lightboxIndex === null) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextPhoto();
            if (e.key === 'ArrowLeft') prevPhoto();
            if (e.key === '+' || e.key === '=') handleZoomIn();
            if (e.key === '-') handleZoomOut();
            if (e.key === '0') handleResetZoom();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxIndex, nextPhoto, prevPhoto]);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
        );
    }

    const defaultHeroImage = "/images/destinations/general/tourism-min.jpeg";
    const heroImage = page?.image ? resolveImage(page.image) : defaultHeroImage;

    return (
        <div className="min-h-screen bg-background flex flex-col pt-20">
            <Navbar />

            {/* Hero Header */}
            <div className="relative min-h-[50vh] md:h-[55vh] w-full overflow-hidden flex items-end">
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
                    style={{ backgroundImage: `url(${heroImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-black/60 to-black/30 backdrop-blur-[1px]" />
                
                <div className="relative z-10 p-6 md:p-12 max-w-7xl mx-auto pb-16 w-full">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-safari-green/20 border border-safari-green/30 text-safari-green text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                                <MapPin className="w-3.5 h-3.5" /> Official Fee Structure
                            </span>
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tawa-gold/20 border border-tawa-gold/30 text-tawa-gold text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5" /> TAWA Protected Areas
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase tracking-tighter font-montserrat drop-shadow-2xl mb-4 leading-tight">
                            {page?.title || "Conservation Tariffs & Fees"}
                        </h1>

                        <p className="text-white/90 text-lg md:text-xl font-medium max-w-3xl leading-relaxed mb-8">
                            {page?.meta_description || "Comprehensive official conservation fees, camping charges, vehicle permits, and safari activity rates across Tanzania Wildlife Management Authority reserves."}
                        </p>

                        {/* Quick Action Buttons */}
                        <div className="flex flex-wrap items-center gap-4">
                            {photos.length > 0 && (
                                <a 
                                    href="#tariff-photos"
                                    className="px-6 py-3.5 rounded-2xl bg-safari-green text-white font-black text-xs uppercase tracking-widest hover:bg-safari-green/90 transition-all shadow-xl shadow-safari-green/20 flex items-center gap-2.5"
                                >
                                    <ImageIcon className="w-4 h-4" />
                                    View Official Tariff Photos ({photos.length})
                                </a>
                            )}
                            <Link 
                                to="/plan-visit#calculator"
                                className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-widest border border-white/20 transition-all backdrop-blur-md flex items-center gap-2.5"
                            >
                                <Calculator className="w-4 h-4 text-tawa-gold" />
                                Fee Estimator
                            </Link>
                            <a 
                                href="tel:0800750440"
                                className="px-6 py-3.5 rounded-2xl bg-black/40 hover:bg-black/60 text-white/90 font-black text-xs uppercase tracking-widest border border-white/10 transition-all backdrop-blur-md flex items-center gap-2.5"
                            >
                                <PhoneCall className="w-4 h-4 text-emerald-400" />
                                Toll-Free: 0800 750 440
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Main Page Body */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full flex-grow space-y-20">

                {/* 1. TARIFF PHOTOS & OFFICIAL SCHEDULES SECTION */}
                {photos.length > 0 && (
                    <section id="tariff-photos" className="scroll-mt-28">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-safari-green/10 border border-safari-green/20 text-safari-green text-[10px] font-black uppercase tracking-widest mb-3">
                                    <ImageIcon className="w-3.5 h-3.5" /> Scanned Gazetted Documents & Infographics
                                </div>
                                <h2 className="text-3xl md:text-5xl font-black font-montserrat uppercase tracking-tight text-foreground flex items-center gap-3">
                                    Official Tariff Photo Schedules
                                </h2>
                                <p className="text-muted-foreground font-medium text-base md:text-lg mt-1">
                                    High-resolution fee charts, gazetted notices, and flyers published by TAWA. Click any photo to zoom in or download.
                                </p>
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-muted-foreground bg-muted/40 px-4 py-2 rounded-xl border border-border">
                                {photos.length} {photos.length === 1 ? 'Document' : 'Documents'} Available
                            </span>
                        </div>

                        {/* Photo Cards Grid */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {photos.map((photo, index) => {
                                const resolvedUrl = resolveImage(photo.url);
                                return (
                                    <motion.div
                                        key={photo.id || index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: index * 0.08 }}
                                        className="group bg-card rounded-[2.5rem] border border-border hover:border-safari-green/50 shadow-xl overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1.5"
                                    >
                                        {/* Image Thumbnail with Zoom Overlay */}
                                        <div 
                                            className="relative h-64 overflow-hidden bg-black/40 cursor-pointer"
                                            onClick={() => openLightbox(index)}
                                        >
                                            <img 
                                                src={resolvedUrl} 
                                                alt={photo.title || `Tariff Photo ${index + 1}`}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                            
                                            {/* Zoom Badge Overlay */}
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <div className="px-5 py-2.5 rounded-full bg-safari-green text-white font-black text-xs uppercase tracking-widest shadow-2xl flex items-center gap-2 transform group-hover:scale-105 transition-transform">
                                                    <ZoomIn className="w-4 h-4" /> Click to Zoom
                                                </div>
                                            </div>

                                            {/* Top Corner Badges */}
                                            <div className="absolute top-4 left-4">
                                                <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-black/70 text-white backdrop-blur-md border border-white/10">
                                                    Official Document #{index + 1}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Details and Action Buttons */}
                                        <div className="p-6 md:p-8 flex flex-col justify-between flex-1">
                                            <div className="mb-6">
                                                <h3 className="text-xl font-black uppercase tracking-tight text-foreground font-montserrat group-hover:text-safari-green transition-colors leading-snug mb-2">
                                                    {photo.title || `Tariff Schedule Page ${index + 1}`}
                                                </h3>
                                                {photo.caption && (
                                                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                                                        {photo.caption}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                                                <button
                                                    type="button"
                                                    onClick={() => openLightbox(index)}
                                                    className="flex-1 py-3 px-4 rounded-xl bg-safari-green/10 hover:bg-safari-green text-safari-green hover:text-white font-black text-xs uppercase tracking-widest transition-all text-center flex items-center justify-center gap-2"
                                                >
                                                    <ZoomIn className="w-3.5 h-3.5" /> Inspect
                                                </button>
                                                <a
                                                    href={resolvedUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    download
                                                    className="w-11 h-11 rounded-xl bg-muted/60 hover:bg-muted text-foreground flex items-center justify-center border border-border transition-all"
                                                    title="Open Full Resolution"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                </a>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* 2. DETAILED TARIFF SCHEDULE & CONTENT */}
                <section>
                    <div className="flex flex-col md:flex-row items-end justify-between mb-8 gap-4">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-safari-green/10 border border-safari-green/20 text-safari-green text-[10px] font-black uppercase tracking-widest mb-3">
                                <Banknote className="w-3.5 h-3.5" /> Rate Schedules & Regulations
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black font-montserrat uppercase tracking-tight text-foreground flex items-center gap-3">
                                Comprehensive Tariff Schedule
                            </h2>
                            <p className="text-muted-foreground font-medium text-base md:text-lg mt-1">
                                Full conservation rates per person, vehicle category, camping, and specialized activities
                            </p>
                        </div>
                    </div>

                    {page && page.content ? (
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            className="bg-card rounded-[3rem] border border-border p-6 md:p-14 shadow-2xl overflow-hidden"
                        >
                            <DynamicContent html={page.content} />
                        </motion.div>
                    ) : (
                        <div className="text-center py-20 bg-muted/20 rounded-[3rem] border border-dashed border-border p-8">
                            <Info className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
                            <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Schedule Being Updated</h3>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                The official tariff schedule is currently being synchronized by the administration. For immediate inquiries, please call the official hotline.
                            </p>
                        </div>
                    )}
                </section>

                {/* 3. STATUTORY TAXES, PAYMENT & ESTIMATOR BANNER */}
                <section className="grid md:grid-cols-3 gap-8">
                    {/* 18% VAT Card */}
                    <div className="bg-gradient-to-br from-card to-card/60 rounded-[2.5rem] border border-border p-8 flex flex-col justify-between shadow-xl">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center text-xl mb-6">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-black uppercase tracking-tight text-foreground mb-3 font-montserrat">
                                18% Statutory VAT
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                Under Tanzanian fiscal law, all conservation entry, camping, special concession, and commercial filming tariffs are subject to 18% statutory Value Added Tax (VAT) where applicable.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-border/50 text-xs font-mono font-bold text-amber-500">
                            Statutory Compliance • TRA Regulated
                        </div>
                    </div>

                    {/* GePG Payment Card */}
                    <div className="bg-gradient-to-br from-card to-card/60 rounded-[2.5rem] border border-border p-8 flex flex-col justify-between shadow-xl">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center justify-center text-xl mb-6">
                                <CreditCard className="w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-black uppercase tracking-tight text-foreground mb-3 font-montserrat">
                                GePG Control Numbers
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                Cash is strictly prohibited at park entry gates. All payments are remitted electronically via Government Electronic Payment Gateway (GePG) control numbers through Mobile Money, Bank, or Card.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-border/50 text-xs font-mono font-bold text-emerald-500">
                            100% Cashless • Secure Electronic Gateway
                        </div>
                    </div>

                    {/* Fee Estimator Card */}
                    <div className="bg-gradient-to-br from-card to-card/60 rounded-[2.5rem] border border-border p-8 flex flex-col justify-between shadow-xl">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-safari-green/10 text-safari-green border border-safari-green/20 flex items-center justify-center text-xl mb-6">
                                <Calculator className="w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-black uppercase tracking-tight text-foreground mb-3 font-montserrat">
                                Instant Fee Estimator
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                                Need to calculate the total fee for your group, camping nights, vehicle size, and guided safaris? Use our interactive cost calculator.
                            </p>
                        </div>
                        <Link 
                            to="/plan-visit#calculator"
                            className="w-full py-3 px-4 rounded-xl bg-safari-green text-white font-black text-xs uppercase tracking-widest text-center shadow-lg shadow-safari-green/20 hover:bg-safari-green/90 transition-all"
                        >
                            Open Calculator ↗
                        </Link>
                    </div>
                </section>
            </div>

            {/* FULLSCREEN INTERACTIVE LIGHTBOX MODAL */}
            <AnimatePresence>
                {lightboxIndex !== null && photos[lightboxIndex] && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between select-none"
                    >
                        {/* Top Header Toolbar */}
                        <div className="flex items-center justify-between p-4 md:p-6 bg-gradient-to-b from-black/80 to-transparent border-b border-white/10 z-20">
                            <div className="flex items-center gap-4">
                                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-safari-green text-white">
                                    Photo {lightboxIndex + 1} of {photos.length}
                                </span>
                                <div>
                                    <h4 className="text-white font-black text-sm md:text-base uppercase tracking-tight font-montserrat">
                                        {photos[lightboxIndex].title || `Tariff Schedule ${lightboxIndex + 1}`}
                                    </h4>
                                    {photos[lightboxIndex].caption && (
                                        <p className="text-white/60 text-xs hidden sm:block">
                                            {photos[lightboxIndex].caption}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Zoom Controls and Action Buttons */}
                            <div className="flex items-center gap-2">
                                <div className="hidden sm:flex items-center bg-white/10 rounded-xl p-1 border border-white/10">
                                    <button 
                                        type="button" 
                                        onClick={handleZoomOut} 
                                        className="p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                                        title="Zoom Out (-)"
                                    >
                                        <ZoomOut className="w-4 h-4" />
                                    </button>
                                    <span className="px-2 text-xs font-mono font-bold text-white/70 min-w-[3.5rem] text-center">
                                        {Math.round(zoomLevel * 100)}%
                                    </span>
                                    <button 
                                        type="button" 
                                        onClick={handleZoomIn} 
                                        className="p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                                        title="Zoom In (+)"
                                    >
                                        <ZoomIn className="w-4 h-4" />
                                    </button>
                                    <button 
                                        type="button" 
                                        onClick={handleResetZoom} 
                                        className="p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors ml-1"
                                        title="Reset Zoom (100%)"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>

                                <a
                                    href={resolveImage(photos[lightboxIndex].url)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download
                                    className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-all flex items-center gap-1.5 text-xs font-bold"
                                    title="Download Photo"
                                >
                                    <Download className="w-4 h-4" />
                                    <span className="hidden md:inline">Download</span>
                                </a>

                                <button 
                                    type="button" 
                                    onClick={closeLightbox}
                                    className="p-2.5 rounded-xl bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white border border-red-500/30 transition-all"
                                    title="Close Viewer (Esc)"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Central Image Viewer Area */}
                        <div className="relative flex-1 flex items-center justify-center overflow-auto p-4 md:p-8 cursor-grab active:cursor-grabbing">
                            <motion.img
                                key={lightboxIndex}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: zoomLevel }}
                                transition={{ duration: 0.2 }}
                                src={resolveImage(photos[lightboxIndex].url)}
                                alt={photos[lightboxIndex].title || 'Tariff Schedule'}
                                className="max-h-[75vh] max-w-[90vw] object-contain shadow-2xl rounded-xl transition-transform duration-200"
                                style={{ transformOrigin: 'center center' }}
                            />

                            {/* Navigation Chevrons */}
                            {photos.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={prevPhoto}
                                        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-2xl bg-black/60 hover:bg-safari-green text-white flex items-center justify-center border border-white/20 backdrop-blur-md shadow-2xl transition-all"
                                        title="Previous Photo (Left Arrow)"
                                    >
                                        <ChevronLeft className="w-6 h-6" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={nextPhoto}
                                        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-2xl bg-black/60 hover:bg-safari-green text-white flex items-center justify-center border border-white/20 backdrop-blur-md shadow-2xl transition-all"
                                        title="Next Photo (Right Arrow)"
                                    >
                                        <ChevronRight className="w-6 h-6" />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Bottom Thumbnails Carousel */}
                        {photos.length > 1 && (
                            <div className="p-4 bg-gradient-to-t from-black/80 to-transparent border-t border-white/10 z-20 overflow-x-auto flex items-center justify-center gap-3">
                                {photos.map((p, idx) => (
                                    <button
                                        key={p.id || idx}
                                        type="button"
                                        onClick={() => {
                                            setLightboxIndex(idx);
                                            setZoomLevel(1);
                                        }}
                                        className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                                            idx === lightboxIndex 
                                                ? 'border-safari-green scale-105 shadow-lg shadow-safari-green/20' 
                                                : 'border-white/20 opacity-50 hover:opacity-100'
                                        }`}
                                    >
                                        <img 
                                            src={resolveImage(p.url)} 
                                            alt={p.title || `Thumb ${idx + 1}`} 
                                            className="w-full h-full object-cover" 
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
};

export default Tariffs;
