import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    ShieldCheck, 
    Mountain, 
    Trees, 
    Waves, 
    MapPin, 
    ArrowRight, 
    BookOpenText, 
    Bird,
    Binoculars,
    Landmark
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Use the local destination data to ensure sites match
const conservationCategories = [
    {
        id: "gr",
        name: "Game Reserves",
        icon: <Trees className="w-8 h-8" />,
        image: "/images/destinations/pande/pande1.jpg",
        description: "Large-scale protected areas managed strictly for wildlife conservation and regulated high-end photographic or hunting tourism.",
        stats: { count: "27 Reserves", area: "100,000+ km²" },
        sites: [
            { name: "Pande Game Reserve", image: "/images/destinations/pande/pande1.jpg", id: "pande" },
            { name: "Selous Game Reserve", image: "/images/destinations/selous/main.jpg", id: "selous" },
            { name: "Wami Mbiki", image: "/images/destinations/wami/main.jpg", id: "wami-mbiki" },
            { name: "Maswa Game Reserve", image: "/images/destinations/maswa/main.jpg", id: "maswa" },
            { name: "Lukwati-Piti", image: "/images/destinations/lukwati/main.jpg", id: "lukwati" },
            { name: "Msanjesi", image: "/images/destinations/msanjesi/main.jpg", id: "msanjesi" },
            { name: "Liparamba", image: "/images/destinations/liparamba/liparamba1.jpg", id: "liparamba" },
            { name: "Mkungunero", image: "/images/destinations/msanjesi/main.jpg", id: "mkungunero" },
        ]
    },
    {
        id: "gca",
        name: "Game Controlled Area",
        icon: <Binoculars className="w-8 h-8" />,
        image: "/images/destinations/selous/main.jpg",
        description: "Multi-use landscapes where wildlife protection is balanced with regulated human activities and community-led conservation efforts.",
        stats: { count: "20+ Areas", area: "N/A" },
        sites: [
            { name: "Loliondo GCA", image: "/images/destinations/selous/main.jpg", id: "loliondo" },
            { name: "Mto wa Mbu GCA", image: "/images/destinations/wami/main.jpg", id: "mto-wa-mbu" }
        ]
    },
    {
        id: "wma",
        name: "Wildlife Management Area",
        icon: <Bird className="w-8 h-8" />,
        image: "/images/destinations/wami/main.jpg",
        description: "Community-owned conservation areas that empower local villages to manage and benefit from wildlife resources on their land.",
        stats: { count: "38 WMAs", area: "N/A" },
        sites: [
            { name: "Burunge WMA", image: "/images/destinations/wami/main.jpg", id: "burunge" },
            { name: "Randilen WMA", image: "/images/destinations/maswa/main.jpg", id: "randilen" }
        ]
    },
    {
        id: "zoos",
        name: "Zoos",
        icon: <ShieldCheck className="w-8 h-8" />,
        image: "/images/destinations/tabora-zoo/tabora1.jpg",
        description: "Sanctuaries and educational centers for the protection of endangered species such as Lions, Leopards, and specialized breeding programs.",
        stats: { count: "8 Sites", area: "N/A" },
        sites: [
            // Government Zoos
            { name: "Tabora Wildlife Park", image: "/images/destinations/tabora-zoo/tabora1.jpg", id: "tabora-zoo" },
            { name: "Ruhila Wildlife Park", image: "/images/destinations/ruhila-zoo/ruhila1.jpg", id: "ruhila-zoo" },
            { name: "Ikulu-DSM", image: "/images/destinations/pande/pande1.jpg", id: "ikulu-dsm" },
            { name: "Ikulu-Dodoma", image: "/images/destinations/selous/main.jpg", id: "ikulu-dodoma" },
            { name: "Ofisi ya Waziri Mkuu Dodoma", image: "/images/destinations/wami/main.jpg", id: "prime-minister-office" },
            // Private Zoos
            { name: "Dar es Salaam Zoo", image: "/images/destinations/maswa/main.jpg", id: "dar-zoo" },
            { name: "Ruvu JKT", image: "/images/destinations/lukwati/main.jpg", id: "ruvu-jkt" },
            { name: "Mbweni JKT", image: "/images/destinations/msanjesi/main.jpg", id: "mbweni-jkt" }
        ]
    },
    {
        id: "ramsar",
        name: "Ramsar Site",
        icon: <Waves className="w-8 h-8" />,
        image: "/images/destinations/general/hero-bg.jpeg",
        description: "Wetlands of international importance specifically designated for their biodiversity and ecologically sensitive water systems.",
        stats: { count: "1 Site", area: "N/A" },
        sites: [
            { name: "Malagarasi-Moyovozi", image: "/images/destinations/general/hero-bg.jpeg", id: "ramsar" }
        ]
    },
    {
        id: "historical",
        name: "Historical Sites",
        icon: <Landmark className="w-8 h-8" />,
        image: "/images/front-page/hero-main.jpg",
        description: "Protecting significant cultural and historical landmarks preserved within natural wilderness areas.",
        stats: { count: "2 Sites", area: "N/A" },
        sites: [
            { name: "Kilwa Ruins", image: "/images/destinations/kilwa/kilwa1.avif", id: "kilwa" },
            { name: "Kunduchi Ruins", image: "/images/destinations/kunduchi/kunduchi1.jpg", id: "kunduchi" }
        ]
    },
    {
        id: "open-areas",
        name: "Open Areas",
        icon: <Mountain className="w-8 h-8" />,
        image: "/images/destinations/maswa/main.jpg",
        description: "Explore wildlife habitats outside of protected reserves where wildlife coexists with other land uses. TAWA manages sustainable utilization in these zones.",
        stats: { count: "Many Areas", area: "Variable" },
        sites: [
            { name: "Explore All Open Areas", image: "/images/destinations/maswa/main.jpg", id: "all" }
        ]
    },
    {
        id: "island",
        name: "Others",
        icon: <Waves className="w-8 h-8" />,
        image: "/images/destinations/selous/main.jpg",
        description: "Conservation efforts extending to island ecosystems, water management initiatives, and other unique protected areas.",
        stats: { count: "2 Projects", area: "N/A" },
        sites: [
            { name: "Lundo Island", image: "/images/destinations/lundo/lundo1.png", id: "lundo" },
            { name: "Makuyuni Wildlife Park", image: "/images/destinations/makuyuni/makuyuni1.jpg", id: "makuyuni" }
        ]
    }
];

const Conservation = () => {
    const [activeTab, setActiveTab] = useState<string | null>(null);
    const activeData = conservationCategories.find(c => c.id === activeTab);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Conservation Hero */}
            <div className="relative h-[65vh] flex items-center pt-24 overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
                    style={{ backgroundImage: "url('/images/destinations/maswa/main.jpg')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="bg-primary/20 text-primary border border-primary/30 px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest mb-8 inline-block backdrop-blur-md">
                            Guardians of the Wild
                        </span>
                        <h1 className="text-6xl md:text-9xl font-black text-foreground mb-8 uppercase tracking-tighter font-montserrat leading-none">
                            Our Conservation <br className="hidden md:block" /> Portfolio
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-bold max-w-4xl mx-auto">
                            Beyond game reserves, TAWA manages a diverse portfolio of protected lands to ensure Tanzania's biodiversity remains undisturbed for future generations.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Interactive Section */}
            <div className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
                {!activeTab ? (
                    <div className="space-y-12">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <BookOpenText className="w-8 h-8 text-primary" />
                                    <h2 className="text-4xl font-black uppercase tracking-tight font-montserrat">Conservation Categories</h2>
                                </div>
                                <p className="text-muted-foreground text-lg max-w-2xl font-medium">
                                    Explore the different types of conservation areas under TAWA management. Select a category to see the complete list of sites.
                                </p>
                            </div>
                            <div className="flex gap-4 p-2 bg-muted rounded-2xl border border-border">
                                <div className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-black uppercase tracking-widest text-xs shadow-lg">
                                    Grid View
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {conservationCategories.map((cat, idx) => (
                                <motion.div
                                    key={cat.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    onClick={() => {
                                        if (cat.id === 'open-areas') {
                                            window.location.href = '/destinations';
                                        } else {
                                            setActiveTab(cat.id);
                                        }
                                    }}
                                    className="group cursor-pointer bg-card rounded-[32px] border border-border overflow-hidden hover:border-primary/50 transition-all hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full"
                                >
                                    <div className="h-48 relative overflow-hidden">
                                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                        <div className="absolute top-6 right-6 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white leading-none text-center">
                                            <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">Status</p>
                                            <p className="text-sm font-black whitespace-nowrap">{cat.id === 'open-areas' ? 'Active' : 'Protected'}</p>
                                        </div>
                                    </div>
                                    <div className="p-8 flex-grow flex flex-col">
                                        <div className="p-3 bg-primary/10 text-primary rounded-2xl w-fit mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                            {cat.icon}
                                        </div>
                                        <h3 className="text-2xl font-black uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">{cat.name}</h3>
                                        <p className="text-muted-foreground font-medium text-sm line-clamp-3 mb-8 flex-grow leading-relaxed">
                                            {cat.description}
                                        </p>
                                        <button className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs group-hover:gap-4 transition-all">
                                            {cat.id === 'open-areas' ? 'Explore Open Areas' : 'Explore Sites'} <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="space-y-12">
                        <button 
                            onClick={() => setActiveTab(null)}
                            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-black uppercase tracking-widest text-xs group"
                        >
                            <ArrowRight className="w-4 h-4 rotate-180 transition-transform group-hover:-translate-x-1" /> Back to All Categories
                        </button>

                        <AnimatePresence mode="wait">
                            {activeData && (
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -30 }}
                                    transition={{ duration: 0.5 }}
                                    className="space-y-16"
                                >
                                    {/* Header Section */}
                                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                                        <div className="order-2 lg:order-1 space-y-8">
                                            <div className="flex items-center gap-4">
                                                <div className="p-4 bg-primary/10 text-primary rounded-2xl">
                                                    {activeData.icon}
                                                </div>
                                                <div>
                                                    <p className="text-primary font-black uppercase tracking-widest text-xs mb-1">Protection Status</p>
                                                    <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tight font-montserrat">{activeData.name}</h2>
                                                </div>
                                            </div>
                                            <p className="text-foreground/80 font-medium text-xl leading-relaxed">
                                                {activeData.description}
                                            </p>
                                            <div className="flex flex-wrap gap-4">
                                                <div className="px-8 py-4 bg-muted rounded-2xl border border-border">
                                                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Designated Sites</p>
                                                    <p className="text-2xl font-black text-primary">{activeData.stats.count}</p>
                                                </div>
                                                <div className="px-8 py-4 bg-muted rounded-2xl border border-border">
                                                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Total Coverage</p>
                                                    <p className="text-2xl font-black text-primary">{activeData.stats.area}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="order-1 lg:order-2 h-[400px] rounded-[48px] overflow-hidden shadow-2xl border-4 border-white/10">
                                            <img src={activeData.image} alt={activeData.name} className="w-full h-full object-cover" />
                                        </div>
                                    </div>

                                    {/* Sites Grid Section */}
                                    <div className="space-y-8">
                                        <div className="flex items-center justify-between border-b border-border pb-6">
                                            <div className="flex items-center gap-3">
                                                <MapPin className="w-6 h-6 text-primary" />
                                                <h3 className="text-2xl font-black uppercase tracking-tight">Included Sites ({activeData.sites.length})</h3>
                                            </div>
                                            <div className="text-xs font-black uppercase tracking-widest text-muted-foreground bg-muted px-4 py-2 rounded-full border border-border">
                                                Live Inventory
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                            {activeData.sites.map((site, idx) => (
                                                <motion.div
                                                    key={site.id}
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: idx * 0.02 }}
                                                >
                                                    <Link
                                                        to={`/destinations/${site.id}`}
                                                        className="block p-6 bg-card rounded-[32px] border border-border hover:border-primary/40 hover:shadow-2xl transition-all group overflow-hidden relative active:scale-95"
                                                    >
                                                        <div className="flex flex-col items-center text-center space-y-4">
                                                            <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary transition-colors">
                                                                <img
                                                                    src={site.image}
                                                                    alt={site.name}
                                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                                />
                                                            </div>
                                                            <div>
                                                                <div className="flex items-center justify-center gap-1 mb-1">
                                                                    <ShieldCheck className="w-3 h-3 text-primary" />
                                                                    <span className="text-[9px] font-black uppercase tracking-widest text-primary/60">Protected Site</span>
                                                                </div>
                                                                <h4 className="font-black text-lg text-foreground group-hover:text-primary transition-colors leading-tight">{site.name}</h4>
                                                            </div>
                                                            <div className="pt-2">
                                                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground bg-muted px-3 py-1.5 rounded-full border border-border group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-all">
                                                                    View Profile
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </div>
            
            <Footer />
        </div>
    );
};

export default Conservation;
