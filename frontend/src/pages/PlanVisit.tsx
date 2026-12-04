import { useEffect, useState } from "react";
import { ArrowRight, FileText, Banknote, ShieldCheck, Calculator } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link, useLocation } from "react-router-dom";
import OptimizedImage from "../components/OptimizedImage";
import { motion } from "framer-motion";
import FeeCalculator from "../components/FeeCalculator";
import { api, resolveImage } from "../api";

const PlanVisit = () => {
    const { hash } = useLocation();
    const [tourismPages, setTourismPages] = useState<any[]>([]);

    useEffect(() => {
        const fetchTourism = async () => {
            try {
                const res = await api.getTourism();
                setTourismPages(res.data || []);
            } catch (err) {
                console.error("Error fetching tourism pages for plan visit:", err);
            }
        };
        fetchTourism();
    }, []);

    // Smooth-scroll to #calculator when navigated from navbar link
    useEffect(() => {
        if (hash === "#calculator") {
            const el = document.getElementById("calculator");
            if (el) {
                setTimeout(() => {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 300);
            }
        }
    }, [hash]);

    // Resolved CMS pages
    const planPage = tourismPages.find(p => p.slug === 'plan-visit');
    const tariffsPage = tourismPages.find(p => p.slug === 'tariffs');
    const rulesPage = tourismPages.find(p => p.slug === 'park-rules');
    const permitsPage = tourismPages.find(p => p.slug === 'permits-visas');
    const calcPage = tourismPages.find(p => p.slug === 'fee-calculator');

    const heroImage = planPage?.image ? resolveImage(planPage.image) : "/images/destinations/general/tourism-min.jpeg";
    const heroTitle = planPage?.title || "Plan Your Travel";
    const heroSubtitle = planPage?.meta_description || "Everything you need — tariffs, park rules, permits, and an interactive fee estimator.";

    const cards = [
        {
            Icon: Banknote,
            color: "bg-safari-green/10 text-safari-green",
            title: tariffsPage?.title || "Tariffs & Fees",
            desc: tariffsPage?.meta_description || "Complete breakdown of conservation fees, camping, vehicle entry, and activity costs.",
            link: "/tariffs",
            cta: "View Rates",
            delay: 0,
        },
        {
            Icon: ShieldCheck,
            color: "bg-safari-gold/10 text-safari-gold",
            title: rulesPage?.title || "Park Rules",
            desc: rulesPage?.meta_description || "Essential safety guidelines and conservation rules before entering any protected area.",
            link: "/rules",
            cta: "Read Guidelines",
            delay: 0.08,
        },
        {
            Icon: FileText,
            color: "bg-blue-500/10 text-blue-500",
            title: permitsPage?.title || "Permits & Visas",
            desc: permitsPage?.meta_description || "Hunting permits, filming permits, and general tourism entry documentation requirements.",
            link: "/permits",
            cta: "View Requirements",
            delay: 0.16,
        },
        {
            Icon: Calculator,
            color: "bg-purple-500/10 text-purple-500",
            title: calcPage?.title || "Fee Calculator",
            desc: calcPage?.meta_description || "Get an instant estimate for your trip cost — select activities, group size, and duration.",
            link: "#calculator",
            cta: "Calculate Now",
            delay: 0.24,
            isAnchor: true,
        },
    ];

    return (
        <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px] lg:pt-[220px]">
            <Navbar />

            {/* Hero Header */}
            <div className="relative h-[50vh] w-full overflow-hidden">
                <OptimizedImage
                    src={heroImage}
                    alt={heroTitle}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/20" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 max-w-7xl mx-auto pb-12 sm:pb-16">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <span className="bg-safari-green text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest w-fit mb-4 block shadow-lg">
                            Visitor Handbook
                        </span>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase tracking-tighter font-montserrat drop-shadow-2xl mb-4">
                            {heroTitle}
                        </h1>
                        <p className="text-white/90 text-base sm:text-lg md:text-xl font-medium max-w-2xl">
                            {heroSubtitle}
                        </p>
                        {/* Quick-jump to calculator */}
                        <a
                            href="#calculator"
                            onClick={e => {
                                e.preventDefault();
                                document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "start" });
                            }}
                            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-safari-gold text-white font-black text-xs uppercase tracking-widest shadow-lg hover:brightness-110 transition-all"
                        >
                            <Calculator className="w-4 h-4" /> Estimate Fees
                        </a>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">

                {/* Information Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 sm:mb-20">
                    {cards.map(({ Icon, color, title, desc, link, cta, delay, isAnchor }) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay }}
                            className="bg-card border border-border rounded-3xl p-7 sm:p-8 shadow-sm hover:shadow-xl transition-all group flex flex-col"
                        >
                            <div className={`w-12 h-12 sm:w-14 sm:h-14 ${color} rounded-2xl flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 transition-transform`}>
                                <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight mb-2 sm:mb-3">{title}</h3>
                            <p className="text-muted-foreground text-sm mb-5 sm:mb-6 leading-relaxed flex-grow">{desc}</p>
                            {isAnchor ? (
                                <a
                                    href={link}
                                    onClick={e => {
                                        e.preventDefault();
                                        document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "start" });
                                    }}
                                    className="text-safari-green font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all"
                                >
                                    {cta} <ArrowRight className="w-4 h-4" />
                                </a>
                            ) : (
                                <Link
                                    to={link}
                                    className="text-safari-green font-bold text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all"
                                >
                                    {cta} <ArrowRight className="w-4 h-4" />
                                </Link>
                            )}
                        </motion.div>
                    ))}
                </div>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent mb-12 sm:mb-16" />

                {/* Fee Calculator — anchored for navbar hash link */}
                <div id="calculator" className="scroll-mt-[220px]">
                    <FeeCalculator />
                </div>

            </div>
            <Footer />
        </div>
    );
};

export default PlanVisit;
