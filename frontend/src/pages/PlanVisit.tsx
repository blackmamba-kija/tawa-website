import { ArrowRight, FileText, Banknote, ShieldCheck } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import OptimizedImage from "../components/OptimizedImage";
import { motion } from "framer-motion";

const PlanVisit = () => {
    return (
        <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px] lg:pt-[220px]">
            <Navbar />

            {/* Hero Header */}
            <div className="relative h-[50vh] w-full overflow-hidden">
                <OptimizedImage
                    src="/images/destinations/general/tourism-min.jpeg"
                    alt="Plan Your Visit"
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/20" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 max-w-7xl mx-auto pb-16">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <span className="bg-safari-green text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest w-fit mb-4 block shadow-lg">
                            Visitor Handbook
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter font-montserrat drop-shadow-2xl mb-4">
                            Plan Your Travel
                        </h1>
                        <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl">
                            Everything you need to know about tariffs, park rules, and travel logistics before visiting TAWA managed destinations.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
                
                {/* Information Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all group">
                        <div className="w-14 h-14 bg-safari-green/10 rounded-2xl flex items-center justify-center text-safari-green mb-6 group-hover:scale-110 transition-transform">
                            <Banknote className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-black uppercase tracking-tight mb-3">Tariffs & Fees</h3>
                        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                            Complete breakdown of conservation fees, camping fees, vehicle entry, and activity costs for residents and non-residents.
                        </p>
                        <Link to="/tariffs" className="text-safari-green font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all cursor-pointer">
                            View Rates <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all group">
                        <div className="w-14 h-14 bg-safari-gold/10 rounded-2xl flex items-center justify-center text-safari-gold mb-6 group-hover:scale-110 transition-transform">
                            <ShieldCheck className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-black uppercase tracking-tight mb-3">Park Rules</h3>
                        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                            Essential safety guidelines and conservation rules to master before entering any protected area.
                        </p>
                        <Link to="/rules" className="text-safari-green font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all cursor-pointer">
                            Read Guidelines <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all group">
                        <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                            <FileText className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-black uppercase tracking-tight mb-3">Permits & Visas</h3>
                        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                            Check requirements for hunting permits, filming permits, and general tourism entry documentation.
                        </p>
                        <Link to="/permits" className="text-safari-green font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all cursor-pointer">
                            View Requirements <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* Remove inline sections since they are now separate pages, keeping just the cards on the main hub */}

            </div>
            <Footer />
        </div>
    );
};

export default PlanVisit;
