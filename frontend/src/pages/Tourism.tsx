import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Compass, Camera, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { api, resolveImage } from "../api";

const Tourism = () => {
    const [modules, setModules] = useState<any[]>([]);
    const [overview, setOverview] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.getTourism();
                const all = res.data;
                const over = all.find((m: any) => m.slug === 'overview');
                const visitorSlugs = ['tariffs', 'park-rules', 'permits-visas', 'overview-2'];
                setOverview(over);
                setModules(all.filter((m: any) => m.slug !== 'overview' && !visitorSlugs.includes(m.slug)));
            } catch (err) {
                console.error("Error fetching tourism:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section — driven by CMS Overview */}
            <div className="relative h-[65vh] flex items-center justify-center overflow-hidden pt-20">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-1000"
                    style={{ backgroundImage: `url(${overview?.image ? resolveImage(overview.image) : '/images/front-page/hero-main.jpg'})` }}
                />
                <div className="absolute inset-0 bg-black/55" />
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-safari-gold/20 border border-safari-gold/30 text-safari-gold text-[10px] font-black uppercase tracking-widest mb-6 backdrop-blur-md">
                            Tourism Center
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight font-montserrat leading-tight">
                            {overview?.title || "Tourism Overview"}
                        </h1>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-white/90 leading-relaxed font-medium max-w-2xl mx-auto"
                        dangerouslySetInnerHTML={{
                            __html: overview?.content || "Explore the vast wilderness of the United Republic of Tanzania through specialized activities and products."
                        }}
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">

                {/* CMS Modules — Activities, Products, etc. */}
                {modules.length > 0 && (
                    <div className="mb-24">
                        <div className="flex items-center gap-3 mb-12">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Sparkles className="w-6 h-6" />
                            </div>
                            <h2 className="text-4xl font-black text-foreground font-montserrat uppercase tracking-tight">Explore Modules</h2>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {modules.map((mod, idx) => (
                                <motion.div
                                    key={mod.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group relative bg-card rounded-[2.5rem] overflow-hidden border border-border hover:shadow-2xl hover:border-safari-gold/30 transition-all duration-500"
                                >
                                    <div className="h-64 overflow-hidden relative">
                                        <img
                                            src={mod.image ? resolveImage(mod.image) : '/images/destinations/general/dest-1.jpg'}
                                            alt={mod.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    </div>
                                    <div className="p-8">
                                        <h3 className="text-xl font-black text-foreground font-montserrat uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">{mod.title}</h3>
                                        <Link
                                            to={`/tourism/${mod.slug}`}
                                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-bold uppercase tracking-widest text-[10px] hover:scale-105 transition-all active:scale-95 shadow-lg shadow-primary/20"
                                        >
                                            Explore <ArrowRight className="w-4 h-4" />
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

export default Tourism;
