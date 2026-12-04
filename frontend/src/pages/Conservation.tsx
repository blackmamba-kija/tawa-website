import React, { useState, useMemo } from 'react';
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
    Landmark,
    Search,
    Sparkles,
    Filter,
    Compass,
    Globe,
    Layers,
    ChevronRight,
    ArrowUpRight,
    CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Distinct, themed Conservation Categories with unique visual identities
const conservationCategories = [
    {
        id: "gr",
        name: "Game Reserves",
        code: "GR",
        icon: <Trees className="w-7 h-7" />,
        image: "/images/destinations/pande/pande1.jpg",
        description: "Large-scale protected areas managed strictly for wildlife conservation and regulated high-end photographic or hunting tourism.",
        tagline: "Strict Preservation & Premier Wildlife Ecosystems",
        theme: {
            gradient: "from-emerald-950 via-emerald-900 to-green-950",
            accentBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
            accentBorder: "border-emerald-500/30 dark:border-emerald-500/40",
            accentText: "text-emerald-600 dark:text-emerald-400",
            badgeGradient: "from-emerald-500 to-teal-600",
            hoverGlow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]",
            pillBg: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
            heroBorder: "border-emerald-500/30"
        },
        stats: { count: "27 Reserves", area: "100,000+ km²", status: "Strictly Protected (IUCN Cat IV)", management: "TAWA Direct Management" },
        sites: [
            { name: "Pande Game Reserve", image: "/images/destinations/pande/pande1.jpg", id: "pande", highlight: "Coastal Forest Refuge", area: "15 km²" },
            { name: "Selous Game Reserve", image: "/images/destinations/selous/main.jpg", id: "selous", highlight: "UNESCO Heritage Ecosystem", area: "50,000 km²" },
            { name: "Wami Mbiki Game Reserve", image: "/images/destinations/wami/main.jpg", id: "wami-mbiki", highlight: "Elephant Corridor", area: "2,500 km²" },
            { name: "Maswa Game Reserve", image: "/images/destinations/maswa/main.jpg", id: "maswa", highlight: "Serengeti Buffer Zone", area: "2,200 km²" },
            { name: "Lukwati-Piti Game Reserve", image: "/images/destinations/lukwati/main.jpg", id: "lukwati", highlight: "Western Miombo Corridor", area: "3,100 km²" },
            { name: "Msanjesi Game Reserve", image: "/images/destinations/msanjesi/main.jpg", id: "msanjesi", highlight: "Southern Wildlife Sanctuary", area: "210 km²" },
            { name: "Liparamba Game Reserve", image: "/images/destinations/liparamba/liparamba1.jpg", id: "liparamba", highlight: "Ruvuma Transboundary Link", area: "570 km²" },
            { name: "Mkungunero Game Reserve", image: "/images/destinations/msanjesi/main.jpg", id: "mkungunero", highlight: "Tarangire Dispersal Zone", area: "700 km²" },
        ]
    },
    {
        id: "gca",
        name: "Game Controlled Areas",
        code: "GCA",
        icon: <Binoculars className="w-7 h-7" />,
        image: "/images/destinations/selous/main.jpg",
        description: "Multi-use landscapes where wildlife protection is balanced with regulated human activities and community-led conservation efforts.",
        tagline: "Harmonized Wildlife Protection & Sustainable Coexistence",
        theme: {
            gradient: "from-amber-950 via-yellow-900 to-orange-950",
            accentBg: "bg-amber-500/10 dark:bg-amber-500/20",
            accentBorder: "border-amber-500/30 dark:border-amber-500/40",
            accentText: "text-amber-600 dark:text-amber-400",
            badgeGradient: "from-amber-500 to-orange-600",
            hoverGlow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]",
            pillBg: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
            heroBorder: "border-amber-500/30"
        },
        stats: { count: "20+ Areas", area: "45,000+ km²", status: "Regulated Coexistence Zone", management: "TAWA & Community Co-mgmt" },
        sites: [
            { name: "Loliondo GCA", image: "/images/destinations/selous/main.jpg", id: "loliondo", highlight: "Serengeti Eastern Corridor", area: "1,500 km²" },
            { name: "Mto wa Mbu GCA", image: "/images/destinations/wami/main.jpg", id: "mto-wa-mbu", highlight: "Rift Valley Wetland Buffer", area: "650 km²" }
        ]
    },
    {
        id: "wma",
        name: "Wildlife Management Areas",
        code: "WMA",
        icon: <Bird className="w-7 h-7" />,
        image: "/images/destinations/wami/main.jpg",
        description: "Community-owned conservation areas that empower local villages to manage and benefit from wildlife resources on their land.",
        tagline: "Empowering Local Communities as Ecosystem Guardians",
        theme: {
            gradient: "from-teal-950 via-emerald-900 to-cyan-950",
            accentBg: "bg-teal-500/10 dark:bg-teal-500/20",
            accentBorder: "border-teal-500/30 dark:border-teal-500/40",
            accentText: "text-teal-600 dark:text-teal-400",
            badgeGradient: "from-teal-500 to-emerald-600",
            hoverGlow: "group-hover:shadow-[0_0_30px_rgba(20,184,166,0.3)]",
            pillBg: "bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30",
            heroBorder: "border-teal-500/30"
        },
        stats: { count: "38 WMAs", area: "35,000+ km²", status: "Community Managed Land", management: "CBO & TAWA Technical Support" },
        sites: [
            { name: "Burunge WMA", image: "/images/destinations/wami/main.jpg", id: "burunge", highlight: "Tarangire-Manyara Corridor", area: "280 km²" },
            { name: "Randilen WMA", image: "/images/destinations/maswa/main.jpg", id: "randilen", highlight: "Northern Circuit Migration", area: "310 km²" }
        ]
    },
    {
        id: "zoos",
        name: "Zoos & Sanctuaries",
        code: "ZOOS",
        icon: <ShieldCheck className="w-7 h-7" />,
        image: "/images/destinations/tabora-zoo/tabora1.jpg",
        description: "Sanctuaries and educational centers for the protection of endangered species such as Lions, Leopards, and specialized breeding programs.",
        tagline: "Species Protection, Wildlife Rescue & Conservation Education",
        theme: {
            gradient: "from-purple-950 via-indigo-900 to-violet-950",
            accentBg: "bg-purple-500/10 dark:bg-purple-500/20",
            accentBorder: "border-purple-500/30 dark:border-purple-500/40",
            accentText: "text-purple-600 dark:text-purple-400",
            badgeGradient: "from-purple-500 to-indigo-600",
            hoverGlow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]",
            pillBg: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30",
            heroBorder: "border-purple-500/30"
        },
        stats: { count: "8 Sites", area: "8 Specialized Parks", status: "Ex-Situ Conservation", management: "TAWA & Licensed Private Zoos" },
        sites: [
            { name: "Tabora Wildlife Park", image: "/images/destinations/tabora-zoo/tabora1.jpg", id: "tabora-zoo", highlight: "Government Wildlife Park", area: "Ex-situ Zoo" },
            { name: "Ruhila Wildlife Park", image: "/images/destinations/ruhila-zoo/ruhila1.jpg", id: "ruhila-zoo", highlight: "Southern Highlands Park", area: "Ex-situ Zoo" },
            { name: "Ikulu-DSM Sanctuary", image: "/images/destinations/pande/pande1.jpg", id: "ikulu-dsm", highlight: "State House Sanctuary", area: "Sanctuary" },
            { name: "Ikulu-Dodoma Sanctuary", image: "/images/destinations/selous/main.jpg", id: "ikulu-dodoma", highlight: "Capital City Sanctuary", area: "Sanctuary" },
            { name: "Ofisi ya Waziri Mkuu Dodoma", image: "/images/destinations/wami/main.jpg", id: "prime-minister-office", highlight: "Government Enclosure", area: "Sanctuary" },
            { name: "Dar es Salaam Zoo", image: "/images/destinations/maswa/main.jpg", id: "dar-zoo", highlight: "Licensed Private Zoo", area: "Educational Zoo" },
            { name: "Ruvu JKT Wildlife Park", image: "/images/destinations/lukwati/main.jpg", id: "ruvu-jkt", highlight: "National Service Sanctuary", area: "Ex-situ Park" },
            { name: "Mbweni JKT Wildlife Sanctuary", image: "/images/destinations/msanjesi/main.jpg", id: "mbweni-jkt", highlight: "Coastal Sanctuary", area: "Coastal Zoo" }
        ]
    },
    {
        id: "ramsar",
        name: "Ramsar Sites",
        code: "RAMSAR",
        icon: <Waves className="w-7 h-7" />,
        image: "/images/destinations/general/hero-bg.jpeg",
        description: "Wetlands of international importance specifically designated for their biodiversity and ecologically sensitive water systems.",
        tagline: "Globally Recognized Aquatic Biospheres & Wetland Systems",
        theme: {
            gradient: "from-blue-950 via-sky-900 to-teal-950",
            accentBg: "bg-blue-500/10 dark:bg-blue-500/20",
            accentBorder: "border-blue-500/30 dark:border-blue-500/40",
            accentText: "text-blue-600 dark:text-blue-400",
            badgeGradient: "from-blue-500 to-cyan-600",
            hoverGlow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]",
            pillBg: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
            heroBorder: "border-blue-500/30"
        },
        stats: { count: "1 Convention Site", area: "32,500 km² Wetland", status: "Ramsar Convention Protected", management: "TAWA & International Biosphere" },
        sites: [
            { name: "Malagarasi-Moyovozi Ramsar Site", image: "/images/destinations/general/hero-bg.jpeg", id: "ramsar", highlight: "Wetland of International Importance", area: "32,500 km²" }
        ]
    },
    {
        id: "historical",
        name: "Historical Sites",
        code: "HIST",
        icon: <Landmark className="w-7 h-7" />,
        image: "/images/front-page/hero-main.jpg",
        description: "Protecting significant cultural and historical landmarks preserved within natural wilderness areas.",
        tagline: "Swahili Coastal Heritage Enclosed in Pristine Wilderness",
        theme: {
            gradient: "from-amber-950 via-stone-900 to-rose-950",
            accentBg: "bg-amber-700/10 dark:bg-amber-700/20",
            accentBorder: "border-amber-700/30 dark:border-amber-700/40",
            accentText: "text-amber-700 dark:text-amber-300",
            badgeGradient: "from-amber-600 to-rose-700",
            hoverGlow: "group-hover:shadow-[0_0_30px_rgba(217,119,6,0.3)]",
            pillBg: "bg-amber-700/15 text-amber-800 dark:text-amber-200 border-amber-700/30",
            heroBorder: "border-amber-700/30"
        },
        stats: { count: "2 Key Heritage Ruins", area: "Cultural Biosphere", status: "UNESCO Antiquities & Natural Reserve", management: "TAWA Antiquities Wing" },
        sites: [
            { name: "Kilwa Kisiwani Ruins", image: "/images/destinations/kilwa/kilwa1.avif", id: "kilwa", highlight: "Ancient Swahili Sultanate Port", area: "Coastal Ruins" },
            { name: "Kunduchi Historical Ruins", image: "/images/destinations/kunduchi/kunduchi1.jpg", id: "kunduchi", highlight: "18th Century Swahili Tombs", area: "Heritage Site" }
        ]
    },
    {
        id: "open-areas",
        name: "Open Areas",
        code: "OPEN",
        icon: <Mountain className="w-7 h-7" />,
        image: "/images/destinations/maswa/main.jpg",
        description: "Explore wildlife habitats outside of protected reserves where wildlife coexists with other land uses. TAWA manages sustainable utilization in these zones.",
        tagline: "Open Migration Corridors & Regulated Wildlife Buffer Zones",
        theme: {
            gradient: "from-orange-950 via-amber-900 to-yellow-950",
            accentBg: "bg-orange-500/10 dark:bg-orange-500/20",
            accentBorder: "border-orange-500/30 dark:border-orange-500/40",
            accentText: "text-orange-600 dark:text-orange-400",
            badgeGradient: "from-orange-500 to-amber-600",
            hoverGlow: "group-hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]",
            pillBg: "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30",
            heroBorder: "border-orange-500/30"
        },
        stats: { count: "4 Major Zones", area: "Variable Buffer", status: "Regulated Open Zone", management: "TAWA Sustainable Harvest" },
        sites: [
            { name: "Kilwa Open Area North", image: "/images/destinations/maswa/main.jpg", id: "kilwa-open", highlight: "Lindi Coastal Migration Path", area: "Coastal Buffer" },
            { name: "Kisarawe Open Areas", image: "/images/destinations/pande/pande1.jpg", id: "kisarawe-open", highlight: "Pwani Forest Buffer", area: "Forest Corridor" },
            { name: "Simbanguru / Igwamadete Open Areas", image: "/images/destinations/selous/main.jpg", id: "simbanguru-open", highlight: "Singida Savanna Dispersal", area: "Savanna Dispersal" },
            { name: "Talamai Open Area", image: "/images/destinations/wami/main.jpg", id: "talamai-open", highlight: "Kiteto Manyara Steppe", area: "Steppe Buffer" }
        ]
    },
    {
        id: "island",
        name: "Others & Special Islands",
        code: "OTHERS",
        icon: <Waves className="w-7 h-7" />,
        image: "/images/destinations/selous/main.jpg",
        description: "Conservation efforts extending to island ecosystems, water management initiatives, and other unique protected areas.",
        tagline: "Unique Coastal, Island & Specialized Sanctuary Ecosystems",
        theme: {
            gradient: "from-rose-950 via-pink-900 to-purple-950",
            accentBg: "bg-rose-500/10 dark:bg-rose-500/20",
            accentBorder: "border-rose-500/30 dark:border-rose-500/40",
            accentText: "text-rose-600 dark:text-rose-400",
            badgeGradient: "from-rose-500 to-purple-600",
            hoverGlow: "group-hover:shadow-[0_0_30px_rgba(244,63,94,0.3)]",
            pillBg: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
            heroBorder: "border-rose-500/30"
        },
        stats: { count: "2 Specialized Projects", area: "Island Biosphere", status: "Special Marine & Inland Reserve", management: "TAWA Special Units" },
        sites: [
            { name: "Lundo Island Sanctuary", image: "/images/destinations/lundo/lundo1.png", id: "lundo", highlight: "Lake Nyasa Marine Island Reserve", area: "Island Reserve" },
            { name: "Makuyuni Wildlife Park", image: "/images/destinations/makuyuni/makuyuni1.jpg", id: "makuyuni", highlight: "Arusha Educational Sanctuary", area: "Wildlife Park" }
        ]
    }
];

const Conservation = () => {
    const [activeTab, setActiveTab] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

    const activeData = conservationCategories.find(c => c.id === activeTab);

    // Filter sites across all categories if search is active
    const filteredSearchResults = useMemo(() => {
        if (!searchQuery.trim()) return [];
        const query = searchQuery.toLowerCase();
        const results: { site: any; category: any; index: number }[] = [];

        conservationCategories.forEach(cat => {
            cat.sites.forEach((site, idx) => {
                if (site.name.toLowerCase().includes(query) || cat.name.toLowerCase().includes(query) || (site.highlight && site.highlight.toLowerCase().includes(query))) {
                    results.push({ site, category: cat, index: idx + 1 });
                }
            });
        });

        return results;
    }, [searchQuery]);

    return (
        <div className="min-h-screen bg-background font-body text-foreground transition-colors duration-500 selection:bg-primary selection:text-white">
            <Navbar />

            {/* Premium Hero Section */}
            <div className="relative min-h-[70vh] flex items-center pt-28 pb-16 overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 filter brightness-75"
                    style={{ backgroundImage: "url('/images/destinations/maswa/main.jpg')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/40" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.6)_100%)]" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6"
                    >
                        <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-montserrat font-black uppercase tracking-[0.25em] shadow-2xl">
                            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                            TAWA Conservation Portfolio
                        </span>

                        <h1 className="text-5xl md:text-8xl font-montserrat font-black text-white uppercase tracking-tighter leading-none drop-shadow-2xl">
                            Guardians of <br className="hidden md:block" />
                            <span className="bg-gradient-to-r from-emerald-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent">
                                Tanzania's Wild
                            </span>
                        </h1>

                        <p className="text-lg md:text-2xl text-white/90 font-outfit font-medium leading-relaxed max-w-4xl mx-auto drop-shadow-md">
                            Exploring 8 unique conservation categories encompassing game reserves, wildlife management areas, sanctuaries, and cultural heritage across Tanzania.
                        </p>

                        {/* Interactive Search Bar */}
                        <div className="pt-4 max-w-2xl mx-auto relative z-20">
                            <div className="relative flex items-center bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl p-2 shadow-2xl focus-within:border-amber-400 transition-all">
                                <Search className="w-6 h-6 text-white/70 ml-3 shrink-0" />
                                <input
                                    type="text"
                                    placeholder="Search any protected area (e.g. Selous, Pande, Kilwa)..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-transparent px-4 py-3 text-white placeholder-white/60 font-outfit font-medium text-sm md:text-base focus:outline-none"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery("")}
                                        className="px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-lg hover:bg-white/30 transition-all mr-2"
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Main Interactive Workspace */}
            <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">

                {/* Instant Search Results Mode */}
                {searchQuery.trim() !== "" ? (
                    <div className="space-y-8">
                        <div className="flex items-center justify-between border-b border-border pb-6">
                            <div>
                                <h2 className="text-3xl font-montserrat font-black uppercase text-foreground">
                                    Search Results ({filteredSearchResults.length})
                                </h2>
                                <p className="text-muted-foreground font-outfit text-sm">Matching "{searchQuery}"</p>
                            </div>
                            <button
                                onClick={() => setSearchQuery("")}
                                className="text-xs font-montserrat font-black uppercase tracking-widest text-primary hover:underline"
                            >
                                Clear Search
                            </button>
                        </div>

                        {filteredSearchResults.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredSearchResults.map(({ site, category, index }) => (
                                    <motion.div
                                        key={site.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="group"
                                    >
                                        <Link
                                            to={`/destinations/${site.id}`}
                                            className={`block p-6 rounded-[32px] bg-card border border-border hover:border-primary/40 ${category.theme.hoverGlow} transition-all duration-500 relative overflow-hidden h-full flex flex-col justify-between`}
                                        >
                                            <div>
                                                <div className="flex items-center justify-between mb-4">
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-montserrat font-black uppercase tracking-widest bg-gradient-to-r ${category.theme.badgeGradient} text-white shadow-md`}>
                                                        #{index} • {category.code}
                                                    </span>
                                                    <span className="text-[10px] font-montserrat font-bold text-muted-foreground uppercase">
                                                        {category.name}
                                                    </span>
                                                </div>

                                                <div className="h-40 rounded-2xl overflow-hidden mb-4 relative">
                                                    <img loading="lazy" decoding="async" src={site.image} alt={site.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                                    <span className="absolute bottom-3 left-3 text-[10px] font-montserrat font-bold text-white bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                                                        {site.highlight || category.name}
                                                    </span>
                                                </div>

                                                <h3 className="font-montserrat font-black text-xl text-foreground group-hover:text-primary transition-colors leading-tight mb-2">
                                                    {site.name}
                                                </h3>
                                            </div>

                                            <div className="pt-4 flex items-center justify-between text-xs font-montserrat font-bold text-primary group-hover:gap-2 transition-all border-t border-border/50 mt-4">
                                                <span>View Protected Area Profile</span>
                                                <ArrowUpRight className="w-4 h-4" />
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 bg-card rounded-3xl border border-border space-y-4">
                                <Search className="w-12 h-12 text-muted-foreground mx-auto opacity-40" />
                                <h3 className="text-2xl font-montserrat font-black">No protected areas found</h3>
                                <p className="text-muted-foreground font-outfit text-sm">Try searching for another reserve name like "Selous", "Pande", or "Kilwa".</p>
                            </div>
                        )}
                    </div>
                ) : !activeTab ? (
                    
                    /* Overall Overview Grid View */
                    <div className="space-y-16">
                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                            <div className="space-y-3 max-w-3xl">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-primary/10 text-primary rounded-2xl">
                                        <Layers className="w-7 h-7" />
                                    </div>
                                    <h2 className="text-3xl md:text-5xl font-montserrat font-black uppercase tracking-tight">
                                        Conservation Categories
                                    </h2>
                                </div>
                                <p className="text-muted-foreground font-outfit text-base md:text-lg font-medium">
                                    Select a category below to explore its designated protected areas, unique conservation mandates, and live site directory.
                                </p>
                            </div>

                            <div className="flex items-center gap-2 bg-card p-2 rounded-2xl border border-border self-start lg:self-auto">
                                <span className="px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-montserrat font-black uppercase tracking-widest shadow-md">
                                    8 Distinct Categories
                                </span>
                            </div>
                        </div>

                        {/* Distinct Category Cards Grid */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {conservationCategories.map((cat, idx) => (
                                <motion.div
                                    key={cat.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.08 }}
                                    onClick={() => setActiveTab(cat.id)}
                                    className={`group cursor-pointer bg-card rounded-[36px] border border-border hover:border-transparent ${cat.theme.hoverGlow} transition-all duration-500 flex flex-col justify-between h-full overflow-hidden relative shadow-lg hover:-translate-y-2.5`}
                                >
                                    {/* Top Image Banner with Custom Gradient Overlay */}
                                    <div className="h-56 relative overflow-hidden">
                                        <img loading="lazy" decoding="async" 
                                            src={cat.image} 
                                            alt={cat.name} 
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-90 group-hover:brightness-100" 
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-t ${cat.theme.gradient} opacity-85 group-hover:opacity-75 transition-opacity`} />
                                        
                                        {/* Category Number Badge */}
                                        <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-montserrat font-black text-xs tracking-wider shadow-lg flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                                            CATEGORY 0{idx + 1}
                                        </div>

                                        {/* Code Badge */}
                                        <div className="absolute top-6 right-6 px-3.5 py-1 rounded-xl bg-black/40 backdrop-blur-md border border-white/20 text-white font-montserrat font-black text-xs uppercase tracking-widest">
                                            {cat.code}
                                        </div>

                                        {/* Tagline Overlay */}
                                        <div className="absolute bottom-4 left-6 right-6">
                                            <p className="text-white/90 font-outfit text-xs font-semibold italic drop-shadow-md">
                                                "{cat.tagline}"
                                            </p>
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-8 flex-grow flex flex-col justify-between space-y-6">
                                        <div>
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className={`p-3 rounded-2xl ${cat.theme.accentBg} ${cat.theme.accentText} border ${cat.theme.accentBorder} group-hover:scale-110 transition-transform`}>
                                                    {cat.icon}
                                                </div>
                                                <div>
                                                    <span className={`text-[10px] font-montserrat font-black uppercase tracking-widest ${cat.theme.accentText}`}>
                                                        {cat.stats.count}
                                                    </span>
                                                    <h3 className="text-2xl font-montserrat font-black uppercase tracking-tight text-foreground group-hover:text-primary transition-colors leading-tight">
                                                        {cat.name}
                                                    </h3>
                                                </div>
                                            </div>

                                            <p className="text-muted-foreground font-outfit text-sm leading-relaxed font-medium line-clamp-3">
                                                {cat.description}
                                            </p>
                                        </div>

                                        <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                                            <span className={`text-xs font-montserrat font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full border ${cat.theme.pillBg}`}>
                                                {cat.sites.length} Listed Site{cat.sites.length > 1 ? 's' : ''}
                                            </span>

                                            <span className={`flex items-center gap-1 text-xs font-montserrat font-black uppercase tracking-widest ${cat.theme.accentText} group-hover:gap-3 transition-all`}>
                                                Explore Sites <ChevronRight className="w-4 h-4" />
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                ) : (

                    /* Specific Category Sites Drawer View */
                    activeData && (
                        <div className="space-y-12">
                            {/* Navigation Back Button */}
                            <button 
                                onClick={() => setActiveTab(null)}
                                className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-card border border-border text-foreground hover:text-primary hover:border-primary/40 transition-all font-montserrat font-black uppercase tracking-widest text-xs shadow-sm hover:shadow-md group"
                            >
                                <ArrowRight className="w-4 h-4 rotate-180 transition-transform group-hover:-translate-x-1" />
                                Back to All Conservation Categories
                            </button>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -30 }}
                                    transition={{ duration: 0.5 }}
                                    className="space-y-16"
                                >
                                    {/* Unique Themed Category Header Banner */}
                                    <div className={`relative rounded-[48px] overflow-hidden p-8 lg:p-14 border ${activeData.theme.heroBorder} shadow-2xl`}>
                                        <div 
                                            className="absolute inset-0 bg-cover bg-center filter brightness-50 scale-105"
                                            style={{ backgroundImage: `url('${activeData.image}')` }}
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-r ${activeData.theme.gradient} opacity-90 backdrop-blur-sm`} />
                                        
                                        <div className="relative z-10 grid lg:grid-cols-3 gap-12 items-center">
                                            <div className="lg:col-span-2 space-y-6 text-white">
                                                <div className="flex items-center gap-4">
                                                    <div className="p-4 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl">
                                                        {activeData.icon}
                                                    </div>
                                                    <div>
                                                        <span className="px-3.5 py-1 rounded-full bg-white/20 text-amber-300 font-montserrat font-black uppercase tracking-widest text-[10px]">
                                                            Category Portfolio • {activeData.code}
                                                        </span>
                                                        <h2 className="text-4xl md:text-6xl font-montserrat font-black uppercase tracking-tight leading-none mt-2">
                                                            {activeData.name}
                                                        </h2>
                                                    </div>
                                                </div>

                                                <p className="text-white/90 font-outfit text-lg md:text-xl font-medium leading-relaxed max-w-3xl">
                                                    {activeData.description}
                                                </p>

                                                <div className="flex flex-wrap gap-4 pt-2">
                                                    <div className="px-6 py-3.5 bg-black/40 backdrop-blur-md rounded-2xl border border-white/15">
                                                        <p className="text-[10px] font-montserrat font-black uppercase tracking-widest text-white/60 mb-1">Designated Sites</p>
                                                        <p className="text-xl font-montserrat font-black text-amber-300">{activeData.stats.count}</p>
                                                    </div>
                                                    <div className="px-6 py-3.5 bg-black/40 backdrop-blur-md rounded-2xl border border-white/15">
                                                        <p className="text-[10px] font-montserrat font-black uppercase tracking-widest text-white/60 mb-1">Total Coverage</p>
                                                        <p className="text-xl font-montserrat font-black text-emerald-300">{activeData.stats.area}</p>
                                                    </div>
                                                    <div className="px-6 py-3.5 bg-black/40 backdrop-blur-md rounded-2xl border border-white/15">
                                                        <p className="text-[10px] font-montserrat font-black uppercase tracking-widest text-white/60 mb-1">Status</p>
                                                        <p className="text-sm font-montserrat font-black text-cyan-300">{activeData.stats.status}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Side Quick Information Box */}
                                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 text-white space-y-6 shadow-2xl">
                                                <div className="flex items-center gap-3">
                                                    <ShieldCheck className="w-6 h-6 text-amber-300" />
                                                    <h4 className="font-montserrat font-black uppercase text-sm tracking-wider">Management Mandate</h4>
                                                </div>
                                                <p className="text-white/80 font-outfit text-xs leading-relaxed font-medium">
                                                    Managed directly under TAWA regulations to uphold conservation standards, biodiversity protection, and sustainable eco-tourism.
                                                </p>
                                                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-montserrat font-black uppercase">
                                                    <span className="text-white/60">Authority</span>
                                                    <span className="text-amber-300">{activeData.stats.management}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Sites Grid Section */}
                                    <div className="space-y-8">
                                        <div className="flex items-center justify-between border-b border-border pb-6">
                                            <div className="flex items-center gap-3">
                                                <MapPin className="w-6 h-6 text-primary" />
                                                <h3 className="text-2xl md:text-3xl font-montserrat font-black uppercase tracking-tight">
                                                    Included Protected Areas ({activeData.sites.length})
                                                </h3>
                                            </div>
                                            <div className="text-xs font-montserrat font-black uppercase tracking-widest text-primary bg-primary/10 px-5 py-2.5 rounded-full border border-primary/20">
                                                Official TAWA Inventory
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                            {activeData.sites.map((site, idx) => (
                                                <motion.div
                                                    key={site.id}
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: idx * 0.04 }}
                                                    className="group"
                                                >
                                                    <Link
                                                        to={`/destinations/${site.id}`}
                                                        className={`block p-6 bg-card rounded-[36px] border border-border hover:border-transparent ${activeData.theme.hoverGlow} transition-all duration-500 overflow-hidden relative shadow-lg hover:-translate-y-2 h-full flex flex-col justify-between`}
                                                    >
                                                        {/* Numbered Badge matching Category Theme */}
                                                        <div className={`absolute top-5 left-5 z-10 px-3.5 py-1 rounded-full bg-gradient-to-r ${activeData.theme.badgeGradient} text-white text-[11px] font-montserrat font-black flex items-center gap-1 shadow-lg border border-white/30 backdrop-blur-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                                                            <span className="text-white/80">#</span>{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                                                        </div>

                                                        <div className="flex flex-col items-center text-center space-y-4 pt-2">
                                                            <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary group-hover:shadow-[0_0_25px_rgba(95,127,46,0.5)] transition-all duration-500">
                                                                <img
                                                                    src={site.image}
                                                                    alt={site.name}
                                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                                />
                                                            </div>
                                                            <div>
                                                                <div className="flex items-center justify-center gap-1.5 mb-1.5">
                                                                    <ShieldCheck className="w-3.5 h-3.5 text-primary animate-pulse" />
                                                                    <span className="text-[9px] font-montserrat font-black uppercase tracking-widest text-primary/80">
                                                                        {site.highlight || `Protected Area #${idx + 1}`}
                                                                    </span>
                                                                </div>
                                                                <h4 className="font-montserrat font-black text-xl text-foreground group-hover:text-primary transition-colors leading-tight mb-1">
                                                                    {site.name}
                                                                </h4>
                                                                {site.area && (
                                                                    <p className="text-[10px] font-outfit font-bold uppercase tracking-wider text-muted-foreground">
                                                                        Area: {site.area}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="pt-6 border-t border-border/50 mt-4 flex items-center justify-between text-xs font-montserrat font-black uppercase tracking-widest text-primary group-hover:gap-2 transition-all">
                                                            <span>Explore Profile</span>
                                                            <ArrowUpRight className="w-4 h-4" />
                                                        </div>
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    )
                )}
            </div>
            
            <Footer />
        </div>
    );
};

export default Conservation;
