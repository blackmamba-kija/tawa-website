import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, MapPin, ArrowRight, Building2, Phone } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { destinations } from "../data/destinations";
import { privateZoosData } from "../data/privateZoos";

const ZoosCategory = () => {
    const { type } = useParams<{ type: string }>();
    const isGovernment = type === "government-zoos";
    const categoryName = isGovernment ? "Government Zoos" : "Private Zoos";

    // Since the User wanted to see the specific 5 zoos for Government Zoos
    const govZooIds = ["tabora-zoo", "ruhila-zoo", "ikulu-dsm", "ikulu-dodoma", "prime-minister-office"];
    const filteredZoos = isGovernment 
        ? destinations.filter(d => govZooIds.includes(d.id))
        : [];
        
    const totalPrivateZoos = privateZoosData.reduce((acc, zone) => acc + zone.zoos.length, 0);

    return (
        <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px] lg:pt-[220px]">
            <Navbar />

            {/* Hero Banner */}
            <div className={`relative bg-gradient-to-br ${isGovernment ? 'from-green-700/30' : 'from-blue-700/30'} via-transparent to-transparent border-b border-border overflow-hidden`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Link
                            to="/conservation"
                            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-bold text-sm mb-6 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back to Conservation
                        </Link>

                        <div className="flex items-start gap-6">
                            <div className={`w-16 h-16 rounded-2xl bg-background/50 backdrop-blur-sm border border-border flex items-center justify-center flex-shrink-0`}>
                                <ShieldCheck className={`w-8 h-8 ${isGovernment ? 'text-green-600' : 'text-blue-600'}`} />
                            </div>
                            <div>
                                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background/50 text-xs font-bold uppercase tracking-widest mb-3 ${isGovernment ? 'text-green-600' : 'text-blue-600'}`}>
                                    <MapPin className="w-3 h-3" />
                                    TAWA Conservation Portfolio
                                </div>
                                <h1 className="text-4xl md:text-6xl font-black text-foreground font-montserrat uppercase tracking-tight mb-2">
                                    {categoryName}
                                </h1>
                                <p className="text-muted-foreground font-medium max-w-2xl">
                                    {isGovernment 
                                        ? "Explore Tanzania's state-managed wildlife parks and sanctuaries dedicated to conservation, education, and public recreation."
                                        : "Discover the extensive network of privately managed zoological parks offering unique wildlife interactions across Tanzania."}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-grow w-full">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-black text-foreground font-montserrat uppercase text-primary">
                        {isGovernment ? "Our Government Zoos" : "Registered Private Zoos Directory"}
                    </h2>
                    <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold border border-primary/20">
                        {isGovernment ? filteredZoos.length : totalPrivateZoos} Sites
                    </span>
                </div>

                {isGovernment ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredZoos.map((zoo, i) => (
                            <motion.div
                                key={zoo.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 * i }}
                                whileHover={{ y: -5 }}
                            >
                                <Link
                                    to={`/destinations/${zoo.id}`}
                                    className="group flex flex-col justify-between h-full bg-card rounded-[2rem] border border-border p-6 shadow-sm hover:shadow-2xl hover:border-primary/40 transition-all duration-300 overflow-hidden relative"
                                >
                                    <div className="absolute inset-x-0 h-1/2 top-0">
                                        <img loading="lazy" decoding="async" src={zoo.image} alt={zoo.name} className="w-full h-full object-cover rounded-t-[1.5rem]" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                                    </div>
                                    
                                    <div className="relative z-10 pt-32">
                                        <span className="inline-block px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest border mb-3 bg-primary/10 text-primary border-primary/20 backdrop-blur-md">
                                            Protected Site
                                        </span>
                                        <h3 className="font-black text-foreground text-2xl font-montserrat group-hover:text-primary transition-colors mb-4 line-clamp-1">
                                            {zoo.name}
                                        </h3>
                                        <p className="text-sm text-foreground/80 font-medium line-clamp-3 mb-6">
                                            {zoo.description}
                                        </p>
                                    </div>

                                    <div className="relative z-10 flex items-center justify-between border-t border-border pt-4">
                                         <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-primary" />
                                            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{zoo.area}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-primary text-xs font-black uppercase tracking-widest group-hover:gap-2 transition-all">
                                            View Site <ArrowRight className="w-4 h-4" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-12">
                        {privateZoosData.map((zone, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.05 * idx }}
                                className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm"
                            >
                                <div className="bg-muted px-6 py-4 border-b border-border flex items-center gap-3">
                                    <MapPin className="w-5 h-5 text-primary" />
                                    <h3 className="font-black font-montserrat uppercase tracking-widest text-[hsl(var(--elephant-slate))]">{zone.zoneName}</h3>
                                </div>
                                <div className="divide-y divide-border">
                                    {zone.zoos.map((zoo) => (
                                        <div key={zoo.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-6 hover:bg-muted/50 transition-colors items-center">
                                            <div className="md:col-span-1 flex justify-center text-muted-foreground font-black text-lg opacity-50">
                                                #{zoo.id}
                                            </div>
                                            <div className="md:col-span-4 flex items-center gap-3">
                                                <div className="p-2 bg-primary/10 text-primary rounded-lg shrink-0">
                                                    <Building2 className="w-5 h-5" />
                                                </div>
                                                <span className="font-bold text-foreground text-sm uppercase tracking-wide">{zoo.name}</span>
                                            </div>
                                            <div className="md:col-span-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                                <MapPin className="w-4 h-4 text-primary shrink-0 opacity-70" /> {zoo.location}
                                            </div>
                                            <div className="md:col-span-3 flex items-center gap-2 text-sm font-bold text-foreground justify-end">
                                                <Phone className="w-4 h-4 text-primary shrink-0 opacity-70" /> {zoo.contact || "N/A"}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default ZoosCategory;
