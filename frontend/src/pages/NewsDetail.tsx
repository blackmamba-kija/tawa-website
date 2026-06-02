import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OptimizedImage from "../components/OptimizedImage";
import { api, getFileUrl as resolveImage } from "../api";

const NewsDetail = () => {
    const { id } = useParams<{ id: string }>();
    const [article, setArticle] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        
        api.getNewsArticle(id)
            .then(res => {
                setArticle(res.data);
            })
            .catch(err => {
                console.error("Error fetching news article:", err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px]">
                <Navbar />
                <div className="flex-grow flex flex-col items-center justify-center p-8 uppercase font-black tracking-widest text-muted-foreground">
                    Loading Article...
                </div>
                <Footer />
            </div>
        );
    }

    if (!article) {
        return (
            <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px]">
                <Navbar />
                <div className="flex-grow flex flex-col items-center justify-center p-8">
                    <h1 className="text-2xl font-bold mb-4 uppercase tracking-tighter">News Article Not Found</h1>
                    <Link to="/news" className="text-primary hover:underline flex items-center gap-2 font-bold uppercase tracking-widest text-xs">
                        <ArrowLeft className="w-4 h-4" /> Back to All News
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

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
                    <Link to="/news" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold uppercase tracking-widest text-xs">
                        <ArrowLeft className="w-5 h-5" /> Back to News & Updates
                    </Link>
                </motion.div>

                {/* Header Information */}
                <header className="mb-12">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="px-4 py-1.5 rounded-full bg-safari-gold/20 text-[#a37c00] text-xs font-black uppercase tracking-widest mb-6 inline-block"
                    >
                        {article.category || 'General'}
                    </motion.span>
                    
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat leading-tight mb-8"
                    >
                        {article.title}
                    </motion.h1>

                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap items-center gap-6 py-6 border-y border-border/50 text-muted-foreground font-semibold text-sm"
                    >
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-safari-gold" />
                            {formatDate(article.date || article.created_at)}
                        </div>
                        <div className="flex items-center gap-2">
                            <User className="w-5 h-5 text-safari-gold" />
                            TAWA Admin
                        </div>
                        <button className="flex items-center gap-2 ml-auto hover:text-primary transition-colors font-bold uppercase tracking-widest text-[10px]">
                            <Share2 className="w-5 h-5" />
                            Share
                        </button>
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
                        src={resolveImage(article.image || article.image_path)}
                        alt={article.title}
                        priority={true}
                        className="w-full h-full object-cover"
                        containerClassName="w-full h-full"
                    />
                </motion.div>

                {/* Article Content */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-montserrat prose-headings:font-black prose-headings:uppercase prose-p:text-foreground/90 prose-p:leading-relaxed prose-strong:text-safari-gold"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />

                {/* News Gallery */}
                {article.gallery && article.gallery.length > 0 && (
                    <div className="mt-16 space-y-8">
                        <div className="flex items-center gap-4">
                            <h3 className="text-2xl font-black font-montserrat uppercase tracking-tight text-foreground">Event Gallery</h3>
                            <div className="h-px flex-1 bg-border/50" />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {article.gallery.map((item: any, i: number) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`relative rounded-2xl overflow-hidden shadow-md cursor-pointer hover:shadow-xl transition-all aspect-square ${
                                        i === 0 ? "col-span-2 row-span-2 aspect-auto h-full" : ""
                                    }`}
                                >
                                    <OptimizedImage
                                        src={resolveImage(item.image_path)}
                                        alt={`Gallery image ${i + 1}`}
                                        className="w-full h-full object-cover"
                                        containerClassName="w-full h-full"
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Call to Action or Related News (Optional) */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-20 p-8 md:p-12 rounded-[2.5rem] bg-safari-green text-white shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-safari-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                    <div className="relative z-10 text-center md:text-left flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-1">
                            <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">Stay Informed</h3>
                            <p className="text-white/80 font-medium">Follow TAWA for the latest conservation and tourism news delivered to your inbox.</p>
                        </div>
                        <button className="px-8 py-4 bg-safari-gold text-white font-black uppercase tracking-widest text-xs rounded-full hover:bg-card transition-all">
                            Join our community
                        </button>
                    </div>
                </motion.div>
            </article>

            <Footer />
        </div>
    );
};

export default NewsDetail;
