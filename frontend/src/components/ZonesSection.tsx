import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight, TreePine, ShieldCheck, Compass } from "lucide-react";
import { api } from "../api";

// Fallback hardcoded zones just in case API fails
export const fallbackZones = [
    {
        id: "northern",
        name: "Northern Zone",
        location: "Arusha, Kilimanjaro & Manyara Regions",
        description: "Encompassing the majestic peaks and volcanic landscapes of the northern circuit.",
        conservationAreas: ["Natron GCA", "Mkungunero GR", "Longido GCA", "Kitwai GCA"],
        color: "from-safari-gold/20 to-safari-gold-light/20",
        icon: Compass
    },
    {
        id: "lake",
        name: "Lake Zone",
        location: "Mwanza, Geita, Kagera, Mara, Shinyanga & Simiyu Regions",
        description: "Rich wetlands and forests bordering Lake Victoria and the Serengeti ecosystem.",
        conservationAreas: ["Biharamulo GR", "Burigi GR", "Ikorongo GR", "Grumeti GR"],
        color: "from-blue-500/20 to-safari-green-light/20",
        icon: MapPin
    },
    {
        id: "central",
        name: "Central Zone",
        location: "Dodoma & Singida Regions",
        description: "The heart of Tanzania, featuring rugged terrain and critical wildlife corridors.",
        conservationAreas: ["Rungwa GR", "Kizigo GR", "Muhesi GR", "Swagaswaga GR"],
        color: "from-safari-earth/20 to-safari-dark/10",
        icon: Compass
    },
    {
        id: "southern-highlands",
        name: "Southern Highlands Zone",
        location: "Iringa, Mbeya, Njombe & Songwe Regions",
        description: "Cool highland forests, montane grasslands, and deep rift valley lakes.",
        conservationAreas: ["Mpanga-Kipengere GR", "Uwanda GR", "Lwafi GR", "Kilombero Valley"],
        color: "from-safari-green-light/20 to-secondary/20",
        icon: MapPin
    },
    {
        id: "eastern",
        name: "Eastern Zone",
        location: "Morogoro & Pwani Regions",
        description: "Encompassing critical coastal ecosystems and Africa's largest game reserves, including Selous.",
        conservationAreas: ["Selous GR", "Liparamba GR", "Ruvu South FR", "Msanjesi GR"],
        color: "from-safari-earth-light/20 to-safari-dark/10",
        icon: TreePine
    },
    {
        id: "western",
        name: "Western Zone",
        location: "Kigoma, Rukwa & Tabora Regions",
        description: "Vast miombo woodlands and remote wilderness areas in western Tanzania.",
        conservationAreas: ["Moyowosi GR", "Ugalla River GR", "Lwafi GR", "Ugunda GCA"],
        color: "from-safari-sand/20 to-safari-earth/20",
        icon: ShieldCheck
    },
    {
        id: "special",
        name: "Dar es Salaam Special Zone",
        location: "Dar es Salaam Region",
        description: "A uniquely designated zone managing urban and peri-urban conservation assets within Dar es Salaam.",
        conservationAreas: ["Wami-Mbiki GR", "Pande GR", "Kunduchi Ruins", "Ikulu Zoo"],
        color: "from-teal-700/20 to-cyan-500/20",
        icon: ShieldCheck
    }
];

const ZonesSection = () => {
    const [zones, setZones] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getZones()
            .then(res => {
                const fetchedZones = res.data.map((z: any) => {
                    const fallback = fallbackZones.find(fz => fz.id === z.slug) || fallbackZones[0];
                    return {
                        id: z.slug,
                        name: z.name || fallback.name,
                        location: z.full_location || fallback.location,
                        description: z.description || fallback.description,
                        conservationAreas: z.destinations?.length > 0 
                            ? z.destinations.slice(0, 4).map((d: any) => d.name) 
                            : fallback.conservationAreas,
                        color: fallback.color,
                        icon: fallback.icon
                    };
                });
                
                if (fetchedZones.length > 0) {
                    setZones(fetchedZones);
                } else {
                    setZones(fallbackZones);
                }
            })
            .catch(err => {
                console.error("Error fetching zones", err);
                setZones(fallbackZones);
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div id="zones" className="py-20 bg-background relative overflow-hidden flex justify-center items-center">
                <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div id="zones" className="py-20 bg-background relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-4">
                        <MapPin className="w-3 h-3" />
                        Operational Jurisdictions
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-foreground font-montserrat uppercase mb-6 tracking-tight">
                        Our <span className="text-primary italic">Seven Zones</span>
                    </h2>
                    <p className="text-lg text-muted-foreground mx-auto max-w-3xl">
                        TAWA's operations are strategically divided into distinct ecological zones, each dedicated to the conservation
                        and sustainable management of Tanzania's unique wildlife heritage.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {zones.map((zone, index) => (
                        <Link
                            key={zone.id}
                            to={`/about/zones/${zone.id}`}
                            className="block group"
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: Math.min(index * 0.1, 0.5), duration: 0.5 }}
                                whileHover={{ y: -5 }}
                                className={`relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br ${zone.color} p-8 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 h-full cursor-pointer flex flex-col`}
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
                                    <zone.icon className="w-16 h-16" />
                                </div>

                                <div className="relative z-10 flex-grow">
                                    <h3 className="text-2xl font-black text-foreground font-montserrat uppercase mb-2 group-hover:text-primary transition-colors">
                                        {zone.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase mb-4">
                                        <MapPin className="w-3 h-3" />
                                        {zone.location.split(',')[0]} & more
                                    </div>

                                    <p className="text-sm text-foreground/70 leading-relaxed mb-6 line-clamp-3">
                                        {zone.description}
                                    </p>

                                    <div className="space-y-3">
                                        <h4 className="text-xs font-black uppercase tracking-widest text-foreground/50">Conservation Areas:</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {zone.conservationAreas.map((area: string, i: number) => (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 bg-background/50 backdrop-blur-sm rounded-lg text-[10px] font-bold text-foreground/80 border border-border/50 group-hover:border-primary/30 transition-all"
                                                >
                                                    {area}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-8 flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group-hover:gap-3 transition-all pt-4 border-t border-black/5">
                                    Explore Zone <ArrowRight className="w-4 h-4" />
                                </div>

                                {/* Decorative light effect on hover */}
                                <div className="absolute -inset-[100%] group-hover:inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-1000 pointer-events-none" />
                            </motion.div>
                        </Link>
                    ))}

                    {/* Summary Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.7, duration: 0.5 }}
                        className="lg:col-span-1 xl:col-span-1 border-2 border-dashed border-primary/20 rounded-3xl p-8 flex flex-col items-center justify-center text-center bg-primary/5 group"
                    >
                        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <ShieldCheck className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-black text-foreground font-montserrat uppercase mb-2">Total Coverage</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Managing over 100,000 km² across all active ecological zones, securing Tanzania's wild future.
                        </p>
                        <div className="text-2xl font-black text-primary font-montserrat">
                            100% PROTECTED
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ZonesSection;
