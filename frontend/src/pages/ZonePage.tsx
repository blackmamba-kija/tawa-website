import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Shield, TreePine, Compass, ShieldCheck, ArrowRight, ExternalLink, Phone } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { destinations } from "../data/destinations";
import { getMediaUrl } from "../utils/media";

// ─── Zone Data ────────────────────────────────────────────────────────────────
const zoneData: Record<string, {
    name: string;
    fullLocation: string;
    description: string;
    history: string;
    color: string;
    gradient: string;
    icon: React.ComponentType<{ className?: string }>;
    conservationAreas: { name: string; type: string; destinationId?: string }[];
    stats: { label: string; value: string }[];
    commander: {
        name: string;
        rank: string;
        bio: string;
        office: string;
        contact: string;
        image: string;
    };
}> = {
    northern: {
        name: "Northern Zone",
        fullLocation: "Arusha, Kilimanjaro & Manyara Regions",
        description: "Encompassing the majestic volcanic peaks and dramatic rift valley landscapes, the Northern Zone is home to some of Tanzania's most iconic wildlife dispersal areas. From the alkaline shores of Lake Natron—the world's only regular breeding ground for Lesser Flamingos—to the vast Maasai Steppe corridors, this zone is a critical gateway for wildlife from Tarangire and Kilimanjaro ecosystems.",
        history: "Established as a distinct management zone to protect the critical ecological corridors between the Ngorongoro Crater, Tarangire National Park, and the Kenyan border. The zone manages the seasonal migrations of over 3,000 elephants and protects the unique volcanic ecosystems around Ol Doinyo Lengai.",
        color: "text-amber-500",
        gradient: "from-amber-500/30 via-orange-400/10 to-transparent",
        icon: Compass,
        stats: [
            { label: "Protected Areas", value: "8+" },
            { label: "Key Species", value: "300+" },
            { label: "Annual Visitors", value: "45,000+" },
            { label: "Elephant Corridor", value: "Active" },
        ],
        commander: {
            name: "Comm. Josephat Msaki",
            rank: "Zone Commander",
            bio: "A veteran conservationist with over 20 years of experience in the Northern Circuit. He specializes in human-wildlife conflict resolution and elephant corridor management.",
            office: "TAWA Northern Zone HQ, Arusha",
            contact: "+255 27 254 4160",
            image: "/images/zones/commander-official.jpg"
        },
        conservationAreas: [
            { name: "Mkungunero Game Reserve", type: "Game Reserve" },
            { name: "Lake Natron GCA", type: "Game Controlled Area" },
            { name: "Longido GCA", type: "Game Controlled Area" },
            { name: "Kitwai GCA", type: "Game Controlled Area" },
            { name: "Lolkisale GCA", type: "Game Controlled Area" },
            { name: "Mto wa Mbu GCA", type: "Game Controlled Area" },
            { name: "Burunge GCA", type: "Game Controlled Area" },
            { name: "Simanjiro GCA", type: "Game Controlled Area" },
            { name: "Monduli GCA", type: "Game Controlled Area" },
            { name: "Makame WMA", type: "Wildlife Mgmt Area" },
            { name: "Enduimet WMA", type: "Wildlife Mgmt Area" },
            { name: "Pololet GCA", type: "Game Controlled Area" },
        ]
    },

    special: {
        name: "Dar es Salaam Special Zone",
        fullLocation: "Dar es Salaam Coastal Region",
        description: "A uniquely designated operational zone managing urban and peri-urban conservation assets within and surrounding Tanzania's largest city. It protects the vital Pande Game Reserve, critical coastal forest patches, and historical heritage sites.",
        history: "Established to address the acute conservation challenges of an encroaching metropolis. TAWA works closely with urban communities to protect the few remaining biodiversity hotspots and historical ruins along the immediate Dar es Salaam coast.",
        color: "text-teal-700",
        gradient: "from-teal-700/30 via-cyan-500/10 to-transparent",
        icon: ShieldCheck,
        stats: [
            { label: "Protected Areas", value: "4+" },
            { label: "Urban Reserves", value: "Pande GR" },
            { label: "Heritage Sites", value: "Protected" },
            { label: "Anti-Poaching", value: "Urban Unit" },
        ],
        commander: {
            name: "Comm. Dar Special",
            rank: "Zone Commander",
            bio: "Leading urban conservation and heritage protection amidst rapid metropolitan expansion along the Swahili coast.",
            office: "TAWA Dar Special Zone HQ, Dar es Salaam",
            contact: "+255 22 286 6418",
            image: "/images/zones/commander-official.jpg"
        },
        conservationAreas: [
            { name: "Wami-Mbiki Game Reserve", type: "Game Reserve", destinationId: "wami-mbiki" },
            { name: "Pande Game Reserve", type: "Game Reserve", destinationId: "pande" },
            { name: "Kunduchi Ruins", type: "Historical Site", destinationId: "kunduchi" },
            { name: "Ikulu Zoo", type: "Wildlife Park" },
            { name: "Mbwa Maji Ruins", type: "Historical Site" },
        ]
    },
    lake: {
        name: "Lake Zone",
        fullLocation: "Mwanza, Kagera, Geita & Mara Regions",
        description: "Bordering the shores of Lake Victoria—Africa's largest lake—the Lake Zone protects critical wetland habitats, wildlife corridors, and Game Reserves that form the western wall of the Serengeti ecosystem. It includes the Ikorongo and Grumeti reserves that see the dramatic Great Wildebeest Migration river crossings each June and July.",
        history: "The Lake Zone was carved out to manage the diverse ecosystems around Lake Victoria and the Serengeti western corridor. It faces unique pressures from fishing communities and agricultural expansion, requiring innovative community conservation partnerships to maintain ecological balance.",
        color: "text-blue-600",
        gradient: "from-blue-600/30 via-cyan-400/10 to-transparent",
        icon: MapPin,
        stats: [
            { label: "Protected Areas", value: "6+" },
            { label: "Lake Shoreline", value: "200+ km" },
            { label: "Migration Herds", value: "2M+" },
            { label: "Croc Crossings", value: "Jun–Jul" },
        ],
        commander: {
            name: "Comm. Happiness Kivele",
            rank: "Zone Commander",
            bio: "Specialist in Great Migration security and anti-poaching operations in the Serengeti western corridor. Dedicated to protecting migratory pathways.",
            office: "TAWA Lake Zone HQ, Bunda",
            contact: "+255 28 250 0627",
            image: "/images/zones/commander-official.jpg"
        },
        conservationAreas: [
            { name: "Biharamulo Game Reserve", type: "Game Reserve", destinationId: "biharamulo" },
            { name: "Burigi Game Reserve", type: "Game Reserve", destinationId: "burigi" },
            { name: "Ibanda Game Reserve", type: "Game Reserve", destinationId: "ibanda" },
            { name: "Kimisi Game Reserve", type: "Game Reserve" },
            { name: "Maswa Game Reserve", type: "Game Reserve", destinationId: "maswa" },
            { name: "Kijereshi Game Reserve", type: "Game Reserve", destinationId: "kijereshi" },
            { name: "Rumanyika Orugundu GR", type: "Game Reserve" },
            { name: "Ikorongo Game Reserve", type: "Game Reserve", destinationId: "ikorongo" },
            { name: "Grumeti Game Reserve", type: "Game Reserve", destinationId: "grumeti" },
            { name: "Makao WMA", type: "Wildlife Mgmt Area", destinationId: "makao" },
            { name: "Maswa-Kimali WMA", type: "Wildlife Mgmt Area" },
        ]
    },
    western: {
        name: "Western Zone",
        fullLocation: "Tabora, Kigoma & Katavi Regions",
        description: "Spanning the vast miombo woodland heartlands of western Tanzania, the Western Zone includes some of the country's most remote and pristine wilderness. From the shoebill-rich wetlands of Moyowosi to the massive floodplains and the seasonal rivers of Ugalla, this zone represents Africa's wild interior at its most authentic.",
        history: "The Western Zone manages one of Tanzania's most biologically diverse but least-visited regions. Its remoteness has been both a challenge and an advantage—keeping human pressure low while making anti-poaching operations difficult. TAWA has invested heavily in ranger infrastructure and community partnerships here.",
        color: "text-yellow-700",
        gradient: "from-yellow-700/30 via-amber-400/10 to-transparent",
        icon: ShieldCheck,
        stats: [
            { label: "Protected Areas", value: "8+" },
            { label: "Wetland Area", value: "15,000+ km²" },
            { label: "Shoebill Sites", value: "3 Active" },
            { label: "Wild Dogs", value: "Resident Packs" },
        ],
        commander: {
            name: "Comm. Ramadhani Bakari",
            rank: "Zone Commander",
            bio: "Veteran of the western miombo woodlands. Focuses on protecting the rare Shoebill Stork habitats and managing large-scale Game Reserves.",
            office: "TAWA West Zone HQ, Tabora",
            contact: "+255 26 260 4118",
            image: "/images/zones/commander-official.jpg"
        },
        conservationAreas: [
            { name: "Moyowosi Game Reserve", type: "Game Reserve", destinationId: "moyowosi" },
            { name: "Ugalla River Reserve", type: "Game Reserve", destinationId: "ugalla-river" },
            { name: "Lwafi Game Reserve", type: "Game Reserve", destinationId: "lwafi" },
            { name: "Ugunda GCA", type: "Game Controlled Area", destinationId: "ugunda" },
            { name: "Malagarasi-Moyovozi Wetlands", type: "Ramsar Site", destinationId: "malagarasi-muyovozi" },
        ]
    },
    central: {
        name: "Central Zone",
        fullLocation: "Dodoma & Singida Regions",
        description: "The Central Zone forms the ecological heart of Tanzania, connecting the country's northern and southern wildlife circuits through critical miombo woodland corridors. Home to the Rungwa-Kizigo-Muhesi complex—a vast network of Game Reserves—the zone supports significant populations of roan antelope, wild dogs, and large elephant herds.",
        history: "Central Tanzania's game reserves have historically been managed for both photographic and hunting tourism, generating important revenue for TAWA. The Rungwa complex connects the greater Ruaha ecosystem to the north, making central zone management critical for landscape-level conservation across the country.",
        color: "text-orange-700",
        gradient: "from-orange-700/30 via-red-400/10 to-transparent",
        icon: Compass,
        stats: [
            { label: "Protected Areas", value: "7+" },
            { label: "Game Reserve Area", value: "18,000+ km²" },
            { label: "Roan Antelope", value: "Key Population" },
            { label: "Wild Dog Packs", value: "Active" },
        ],
        commander: {
            name: "Comm. Emmanuel Mwakalebela",
            rank: "Zone Commander",
            bio: "Strategic leader for the Rungwa-Kizigo-Muhesi complex. Focused on revenue generation through sustainable tourism and protecting keystone species.",
            office: "TAWA Central Zone HQ, Manyoni",
            contact: "+255 26 232 1568",
            image: "/images/zones/commander-official.jpg"
        },
        conservationAreas: [
            { name: "Rungwa Game Reserve", type: "Game Reserve", destinationId: "rungwa" },
            { name: "Kizigo Game Reserve", type: "Game Reserve", destinationId: "kizigo" },
            { name: "Muhesi Game Reserve", type: "Game Reserve", destinationId: "muhesi" },
            { name: "Swagaswaga Game Reserve", type: "Game Reserve", destinationId: "swagaswaga" },
            { name: "Wembere Game Reserve", type: "Game Reserve", destinationId: "wembere" },
        ]
    },
    "southern-eastern": {
        name: "Southern Eastern Zone",
        fullLocation: "Pwani, Morogoro, Tanga, Lindi, Mtwara & Ruvuma Regions",
        description: "The massive Southern Eastern Zone encompasses critical terrestrial and coastal ecosystems, from the Indian Ocean coastline into the hinterland forests. Anchored by the immense Selous Game Reserve, it protects vital corridors connecting coastal forests to the transboundary wildlife corridors bordering Mozambique.",
        history: "Formed to comprehensively manage an expansive stretch of eastern and southern wilderness. This zone has been the engine of TAWA's revenue generation. It balances the protection of coastal marine patches, huge hunting blocks, and recovering elephant populations against agricultural pressures from nearby populations.",
        color: "text-red-700",
        gradient: "from-red-700/30 via-orange-500/10 to-transparent",
        icon: TreePine,
        stats: [
            { label: "Protected Areas", value: "18+" },
            { label: "Selous Reserve", value: "50,000 km²" },
            { label: "Coastal Corridors", value: "Active" },
            { label: "Elephant Count", value: "15,000+" },
        ],
        commander: {
            name: "Comm. Fortunatus Mnyali",
            rank: "Zone Commander",
            bio: "Oversees the largest conservation zone in Tanzania. Expert in transboundary wildlife movement and Selous ecosystem protection.",
            office: "TAWA Southern Eastern Zone HQ, Masasi",
            contact: "+255 23 233 3658",
            image: "/images/zones/commander-official.jpg"
        },
        conservationAreas: [
            { name: "Selous Game Reserve", type: "Game Reserve", destinationId: "selous" },
            { name: "Ruvu South Forest Reserve", type: "Forest Reserve" },
            { name: "Kilindoni / Mafia Island", type: "Marine Reserve" },
            { name: "Liparamba Game Reserve", type: "Game Reserve", destinationId: "liparamba" },
            { name: "Msima Game Reserve", type: "Game Reserve", destinationId: "msima" },
            { name: "Mwambesi Game Reserve", type: "Game Reserve", destinationId: "mwambesi" },
            { name: "Lukwika-Lumesule Game Reserve", type: "Game Reserve", destinationId: "lukwika-lumesule" },
            { name: "Msanjesi Game Reserve", type: "Game Reserve", destinationId: "msanjesi" },
            { name: "Lunda GCA", type: "Game Controlled Area", destinationId: "lunda" },
        ]
    },
    "southern-highlands": {
        name: "Southern Highland Zone",
        fullLocation: "Iringa, Mbeya, Njombe, Songwe & Rukwa Regions",
        description: "Rising from the floor of the Great Rift Valley to cool montane forests above 3,000m, the Southern Highland Zone offers some of Tanzania's most dramatic landscapes. It encompasses highland game reserves protecting endemic species, the shallow alkaline Lake Rukwa, and the globally significant Kilombero Valley Ramsar wetland—one of East Africa's most productive freshwater ecosystems.",
        history: "The Highland Zone has historically been managed for watershed protection as much as for wildlife. Its forests guard the headwaters that supply water to millions of Tanzanians. TAWA works in close partnership with the Tanzania Forest Services to manage the interface between highland forests and adjoining game reserves.",
        color: "text-purple-700",
        gradient: "from-purple-700/30 via-indigo-400/10 to-transparent",
        icon: MapPin,
        stats: [
            { label: "Protected Areas", value: "10+" },
            { label: "Altitude Range", value: "600–3,000m" },
            { label: "Puku Antelope", value: "Rare Population" },
            { label: "Ramsar Sites", value: "2 Designated" },
        ],
        commander: {
            name: "Comm. Jane Lyamuya",
            rank: "Zone Commander",
            bio: "Leading highland forest watershed protection and wetland conservation. Expert in managing high-altitude biodiversity and community partnerships.",
            office: "TAWA Southern Highland Zone HQ, Iringa",
            contact: "+255 26 270 2748",
            image: "/images/zones/commander-official.jpg"
        },
        conservationAreas: [
            { name: "Mpanga Kipengere Game Reserve", type: "Game Reserve", destinationId: "mpanga-kipengere" },
            { name: "Uwanda Game Reserve", type: "Game Reserve", destinationId: "uwanda" },
            { name: "Lukwati Game Reserve", type: "Game Reserve", destinationId: "lukwati" },
            { name: "Piti Game Reserve", type: "Game Reserve", destinationId: "piti" },
            { name: "Rukwa Game Reserve", type: "Game Reserve", destinationId: "rukwa" },
            { name: "Kilombero Game Reserve", type: "Game Reserve", destinationId: "kilombero" },
        ]
    }
};

const typeColors: Record<string, string> = {
    "Game Reserve": "bg-primary/10 text-primary border-primary/20",
    "Game Controlled Area": "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    "Wildlife Mgmt Area": "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    "Ramsar Site": "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
    "Historical Site": "bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20",
    "Marine Reserve": "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/20",
    "Wildlife Park": "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20",
    "Infrastructure": "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20",
};

const zoneOrder = ["northern", "lake", "central", "southern-highlands", "southern-eastern", "western", "special"];

const ZonePage = () => {
    const { zoneId } = useParams<{ zoneId: string }>();
    const [zone, setZone] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!zoneId) return;
        setLoading(true);

        const fetchZoneData = async () => {
            try {
                // For this to work seamlessly with the frontend API structure, we assume an api object exists
                // But statically importing might cause issues if api isn't ready. 
                // We will fetch direct to respect `VITE_API_BASE_URL` or fallback to zoneData array.
                const baseUrl = import.meta.env.VITE_API_BASE_URL || '/api/';
                const response = await fetch(`${baseUrl}zones/${zoneId}`);
                
                if (!response.ok) throw new Error("API failed");
                
                const data = await response.json();
                
                const fallback = zoneData[zoneId];
                setZone({
                    name: data.name || fallback?.name,
                    fullLocation: data.full_location || fallback?.fullLocation,
                    description: data.description || fallback?.description,
                    history: data.history || fallback?.history,
                    color: fallback?.color || "text-green-600",
                    gradient: fallback?.gradient || "from-green-600/30 to-transparent",
                    icon: fallback?.icon || Shield,
                    stats: data.stats || fallback?.stats || [],
                    commander: {
                        name: data.commander_name || fallback?.commander?.name,
                        rank: data.commander_rank || fallback?.commander?.rank,
                        bio: data.commander_bio || fallback?.commander?.bio,
                        office: data.commander_office || fallback?.commander?.office,
                        contact: data.commander_contact || fallback?.commander?.contact,
                        image: getMediaUrl(data.commander_image) || fallback?.commander?.image
                    },
                    assistants: (data.assistants || []).map((acc: any) => ({
                        name: acc.name,
                        role: acc.role,
                        image: getMediaUrl(acc.image)
                    })),
                    conservationAreas: data.destinations?.length > 0 
                        ? data.destinations.map((d: any) => ({ name: d.name, type: d.category || 'Protected Area', destinationId: d.slug }))
                        : (fallback?.conservationAreas || [])
                });
            } catch (err) {
                console.warn("Using localized hardcoded zone data fallback.");
                const fallback = zoneId ? zoneData[zoneId] : null;
                setZone(fallback ? { ...fallback, assistants: [] } : null);
            } finally {
                setLoading(false);
            }
        };

        fetchZoneData();
    }, [zoneId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col pt-[120px] md:pt-[180px]">
                <Navbar />
                <div className="max-w-7xl mx-auto px-4 py-16 text-center flex-grow flex items-center justify-center">
                    <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                </div>
                <Footer />
            </div>
        );
    }

    if (!zone) {
        return (
            <div className="min-h-screen bg-background flex flex-col pt-[120px] md:pt-[180px]">
                <Navbar />
                <div className="max-w-7xl mx-auto px-4 py-16 text-center flex-grow">
                    <h1 className="text-4xl font-black text-foreground mb-4">Zone Not Found</h1>
                    <Link to="/about#zones" className="text-primary hover:underline">← Back to Zones Overview</Link>
                </div>
                <Footer />
            </div>
        );
    }

    const ZoneIcon = zone.icon;
    const currentIndex = zoneOrder.indexOf(zoneId!);
    const prevZone = currentIndex > 0 ? zoneOrder[currentIndex - 1] : null;
    const nextZone = currentIndex < zoneOrder.length - 1 ? zoneOrder[currentIndex + 1] : null;

    return (
        <div className="min-h-screen bg-background flex flex-col pt-[120px] md:pt-[180px]">
            <Navbar />

            {/* Hero Banner */}
            <div className={`relative bg-gradient-to-br ${zone.gradient} border-b border-border overflow-hidden`}>
                <div className="absolute inset-0 opacity-5">
                    <ZoneIcon className="w-full h-full" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Link
                            to="/about#zones"
                            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-bold text-sm mb-6 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back to Zones Overview
                        </Link>

                        <div className="flex items-start gap-6">
                            <div className={`w-16 h-16 rounded-2xl bg-background/50 backdrop-blur-sm border border-border flex items-center justify-center flex-shrink-0`}>
                                <ZoneIcon className={`w-8 h-8 ${zone.color}`} />
                            </div>
                            <div>
                                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background/50 text-xs font-bold uppercase tracking-widest mb-3 ${zone.color}`}>
                                    <MapPin className="w-3 h-3" />
                                    TAWA Management Zone
                                </div>
                                <h1 className="text-4xl md:text-6xl font-black text-foreground font-montserrat uppercase tracking-tight mb-2">
                                    {zone.name}
                                </h1>
                                <p className="text-muted-foreground font-medium">{zone.fullLocation}</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-grow w-full">
                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
                >
                    {zone.stats.map((stat, i) => (
                        <div key={i} className="bg-card rounded-2xl border border-border p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                            <div className={`text-2xl font-black font-montserrat mb-1 ${zone.color}`}>{stat.value}</div>
                            <div className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>

                {/* Description */}
                <div className="grid lg:grid-cols-2 gap-12 mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-card rounded-3xl border border-border p-8 shadow-sm"
                    >
                        <h2 className="text-2xl font-black text-foreground font-montserrat uppercase mb-4 text-primary">About This Zone</h2>
                        <p className="text-foreground/80 leading-relaxed text-base">{zone.description}</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-card rounded-3xl border border-border p-8 shadow-sm"
                    >
                        <h2 className="text-2xl font-black text-foreground font-montserrat uppercase mb-4 text-primary">Conservation History</h2>
                        <p className="text-foreground/80 leading-relaxed text-base">{zone.history}</p>
                    </motion.div>
                </div>

                {/* Zone Command Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mb-20"
                >
                    <div className="bg-gradient-to-br from-safari-green/90 to-[#2c2e2f]/95 rounded-[2.5rem] p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden group">
                        {/* Background Texture */}
                        <div className="absolute inset-0 opacity-10 pointer-events-none bg-repeat" />
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-safari-gold/20 rounded-full blur-3xl group-hover:bg-safari-gold/30 transition-colors" />

                        <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
                            {/* Commander Image */}
                            <div className="w-64 h-80 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl flex-shrink-0 relative">
                                <img
                                    src={zone.commander.image}
                                    alt={zone.commander.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <div className="text-[10px] font-black text-safari-gold uppercase tracking-[0.2em]">Certified Commander</div>
                                </div>
                            </div>

                            {/* Commander Details */}
                            <div className="flex-1 text-center lg:text-left">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card/40 text-safari-gold text-xs font-black uppercase tracking-widest mb-6">
                                    <ShieldCheck className="w-4 h-4" />
                                    Leadership Profile
                                </div>
                                <h3 className="text-3xl md:text-5xl font-black text-white font-montserrat uppercase mb-2 tracking-tight">
                                    {zone.commander.name}
                                </h3>
                                <p className="text-safari-gold font-bold text-lg mb-6 uppercase tracking-widest">{zone.commander.rank}</p>
                                <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl italic hidden">
                                    "{zone.commander.bio}"
                                </p>


                                {/* Office Details Grid */}
                                <div className="grid sm:grid-cols-2 gap-6 pt-8 border-t border-white/10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-card/40 flex items-center justify-center text-safari-gold border border-white/10">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Headquarters Office</div>
                                            <div className="text-white font-bold">{zone.commander.office}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-card/40 flex items-center justify-center text-safari-gold border border-white/10">
                                            <Phone className="w-6 h-6" />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Direct Line</div>
                                            <div className="text-white font-bold">{zone.commander.contact}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Assistants to ZCC Section */}
                        {zone.assistants && zone.assistants.length > 0 && (
                        <div className="relative z-10 mt-12 pt-8 border-t border-white/10">
                            <h4 className="text-safari-gold text-sm font-black uppercase tracking-widest mb-6 text-center">Assistant Conservation Commissioners (ACC)</h4>
                            <div className="grid md:grid-cols-2 gap-6">
                                {zone.assistants.map((acc: any, index: number) => (
                                <div key={index} className="flex items-center gap-4 bg-card/40 rounded-2xl p-6 border border-white/10 hover:bg-card/60 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-card/40 flex items-center justify-center shrink-0 border border-white/10 overflow-hidden relative">
                                        {!acc.image && <ShieldCheck className="w-6 h-6 text-safari-gold relative z-10" />}
                                        {acc.image && <img loading="lazy" decoding="async" src={acc.image} className="w-full h-full object-cover relative z-10" alt={`ACC ${acc.name}`} />}
                                    </div>
                                    <div>
                                        <div className="text-white font-bold text-base mb-1">{acc.name}</div>
                                        <div className="text-[10px] text-safari-green font-black uppercase tracking-widest leading-tight">{acc.role}</div>
                                    </div>
                                </div>
                                ))}
                            </div>
                        </div>
                        )}
                    </div>
                </motion.div>

                {/* Conservation Areas */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-black text-foreground font-montserrat uppercase text-primary">
                            Protected Areas
                        </h2>
                        <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold">
                            {zone.conservationAreas.length} Areas
                        </span>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {zone.conservationAreas.map((area, i) => {
                            const dest = area.destinationId
                                ? destinations.find(d => d.id === area.destinationId)
                                : null;

                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.1 * i }}
                                    whileHover={{ y: -3 }}
                                >
                                    {dest ? (
                                        <Link
                                            to={`/destinations/${dest.id}`}
                                            className="group flex flex-col justify-between h-full bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300"
                                        >
                                            <div>
                                                <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest border mb-3 ${typeColors[area.type] || typeColors["Game Reserve"]}`}>
                                                    {area.type}
                                                </span>
                                                <h3 className="font-black text-foreground text-base font-montserrat group-hover:text-primary transition-colors mb-2">
                                                    {area.name}
                                                </h3>
                                                {dest.area && (
                                                    <p className="text-xs text-muted-foreground">Area: {dest.area}</p>
                                                )}
                                                {dest.highlight && (
                                                    <p className="text-xs text-primary/80 font-bold mt-1">{dest.highlight}</p>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-1 mt-4 text-primary text-xs font-bold uppercase tracking-widest group-hover:gap-2 transition-all">
                                                View Details <ArrowRight className="w-3 h-3" />
                                            </div>
                                        </Link>
                                    ) : (
                                        (() => {
                                            const { icon, ...serializableZone } = zone;
                                            return (
                                                <Link 
                                                    to={`/destinations/${area.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                                                    state={{ areaInfo: area, zoneInfo: serializableZone }}
                                                    className="group flex flex-col justify-between h-full bg-card rounded-2xl border border-border p-6 shadow-sm opacity-90 hover:opacity-100 hover:shadow-xl hover:border-primary/40 transition-all duration-300"
                                                >
                                                    <div>
                                                        <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest border mb-3 ${typeColors[area.type] || typeColors["Game Reserve"]}`}>
                                                            {area.type}
                                                        </span>
                                                        <h3 className="font-black text-foreground text-base font-montserrat group-hover:text-primary transition-colors mb-2">
                                                            {area.name}
                                                        </h3>
                                                    </div>
                                                    <div className="flex items-center gap-1 mt-4 text-primary text-xs font-bold uppercase tracking-widest group-hover:gap-2 transition-all">
                                                        View Details <ArrowRight className="w-3 h-3" />
                                                    </div>
                                                </Link>
                                            )
                                        })()
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Zone Navigation */}
                <div className="flex items-center justify-between mt-16 pt-8 border-t border-border">
                    {prevZone ? (
                        <Link
                            to={`/about/zones/${prevZone}`}
                            className="flex items-center gap-3 group bg-card border border-border rounded-2xl px-6 py-4 hover:border-primary/40 hover:shadow-md transition-all"
                        >
                            <ArrowLeft className="w-5 h-5 text-primary group-hover:-translate-x-1 transition-transform" />
                            <div>
                                <div className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Previous</div>
                                <div className="font-black text-foreground font-montserrat uppercase text-sm">{zoneData[prevZone].name}</div>
                            </div>
                        </Link>
                    ) : <div />}

                    <Link
                        to="/about#zones"
                        className="px-6 py-3 bg-primary/10 text-primary font-bold text-sm rounded-xl hover:bg-primary/20 transition-colors uppercase tracking-widest"
                    >
                        All Zones
                    </Link>

                    {nextZone ? (
                        <Link
                            to={`/about/zones/${nextZone}`}
                            className="flex items-center gap-3 group bg-card border border-border rounded-2xl px-6 py-4 hover:border-primary/40 hover:shadow-md transition-all"
                        >
                            <div className="text-right">
                                <div className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Next</div>
                                <div className="font-black text-foreground font-montserrat uppercase text-sm">{zoneData[nextZone].name}</div>
                            </div>
                            <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                        </Link>
                    ) : <div />}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default ZonePage;
