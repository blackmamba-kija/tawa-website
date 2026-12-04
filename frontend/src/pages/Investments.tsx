import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Briefcase, TrendingUp, Handshake, CheckCircle, ArrowRight, Loader2 } from "lucide-react";
import { api, resolveImage } from "../api";
import { Link } from "react-router-dom";

const Investments = () => {
    const [modules, setModules] = useState<any[]>([]);
    const [overview, setOverview] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.getInvestments();
                const allModules = res.data;
                const over = allModules.find((m: any) => m.slug === 'overview');
                setOverview(over);
                setModules(allModules.filter((m: any) => m.slug !== 'overview'));
            } catch (err) {
                console.error("Error fetching investments:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Investment Hero */}
            <div className="relative h-[65vh] flex items-center pt-20 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
                    style={{ backgroundImage: `url(${overview?.image ? resolveImage(overview.image) : '/images/front-page/hero-main.jpg'})` }}
                />
                <div className="absolute inset-0 bg-black/60" />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-l-8 border-safari-gold pl-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-8xl font-black text-white mb-6 uppercase tracking-tight font-montserrat">
                            {overview?.title || "Investment Overview"}
                        </h1>
                        <div 
                            className="text-xl md:text-2xl text-white/90 leading-relaxed font-semibold max-w-3xl prose-sm prose-invert"
                            dangerouslySetInnerHTML={{ __html: overview?.content || "Strategic opportunities within Tanzania's premier wildlife management reserves." }}
                        />
                    </motion.div>
                </div>
            </div>

            {/* Opportunities Grid Section */}
            <div className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
                
                {/* Dynamic Modules from CMS */}
                {modules.length > 0 && (
                    <div className="mb-24">
                        <div className="flex items-center gap-3 mb-12">
                            <div className="p-2 bg-safari-gold/20 rounded-lg text-safari-gold">
                                <Briefcase className="w-6 h-6" />
                            </div>
                            <h2 className="text-4xl font-black text-foreground font-montserrat uppercase tracking-tight">Active Portfolios</h2>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {modules.map((mod, idx) => (
                                <motion.div
                                    key={mod.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group bg-card rounded-[2rem] overflow-hidden border border-border hover:border-safari-gold/50 transition-all hover:shadow-2xl"
                                >
                                    <div className="h-48 overflow-hidden relative">
                                        <img loading="lazy" decoding="async" src={mod.image ? resolveImage(mod.image) : '/images/destinations/general/dest-1.jpg'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={mod.title} />
                                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-lg font-black uppercase tracking-tight mb-4 group-hover:text-safari-green transition-colors">{mod.title}</h3>
                                        <Link 
                                            to={`/investments/${mod.slug}`}
                                            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-safari-green group-hover:gap-3 transition-all"
                                        >
                                            View Details <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

            </div>

            <Footer />
        </div>
    );
};

export default Investments;
