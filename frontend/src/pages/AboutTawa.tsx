import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, ShieldCheck, Compass, Coins, TrendingUp, Leaf, Users, HeartHandshake, Calendar, MapPin, Building2, Scale, Target, Lightbulb, Zap, Shield, Globe, FileText, Gavel, BookOpen, Briefcase, Handshake, ShieldAlert, Sparkles, Eye, User } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OptimizedImage from "../components/OptimizedImage";

import { useState, useEffect } from "react";
import { OrgChartModal } from "../components/OrgChart";
import { useLocation } from "react-router-dom";
import ZonesSection from "../components/ZonesSection";
import { api, getFileUrl } from "../api";
import { getMediaUrl } from "../utils/media";

const AboutTawa = () => {
    const [isOrgModalOpen, setIsOrgModalOpen] = useState(false);
    const [aboutData, setAboutData] = useState<any>(null);
    const { hash } = useLocation();

    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop";
    };

    useEffect(() => {
        api.getAboutPage().then(res => setAboutData(res.data)).catch(err => console.error(err));
    }, []);

    useEffect(() => {
        if (hash) {
            const targetId = hash.substring(1);
            const element = document.getElementById(targetId);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: "smooth" });

                    // Specific logic for organization structure
                    if (targetId === "structure") {
                        setIsOrgModalOpen(true);
                    }
                }, 100);
            }
        }
    }, [hash]);

    return (
        <div className="min-h-screen bg-background flex flex-col pt-[120px] md:pt-[180px]">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-grow w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <Link to="/" className="text-primary hover:text-[#5F7F2E] font-medium flex items-center justify-center gap-2 mb-6 transition-colors w-fit mx-auto">
                        <ArrowLeft className="w-5 h-5" /> Back to Home
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat mb-4">
                        About TAWA
                    </h1>
                    <p className="text-lg text-muted-foreground mx-auto max-w-2xl">
                        {aboutData?.content?.intro_text ?? "Learn about our history, mission, vision, and the diverse conservation efforts across the United Republic of Tanzania."}
                    </p>
                    <div className="mt-8 text-foreground/80 leading-relaxed max-w-4xl mx-auto italic text-lg opacity-70">
                        {aboutData?.content?.intro_text ?? "Discover the journey and institutional framework of the Tanzania Wildlife Management Authority."}
                    </div>

                </motion.div>

                <div className="flex flex-col gap-16">
                    {/* Mission & Vision Section */}
                    <div id="vision" className="grid lg:grid-cols-2 gap-8 items-stretch pt-8">
                        {/* Vision Card */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-gradient-to-br from-[#ffffff] to-[#FAF8F5] rounded-[32px] p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-safari-gold/30 relative overflow-hidden group flex flex-col justify-between h-full"
                        >
                            <div className="absolute -top-10 -right-10 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Sparkles className="w-56 h-56 text-safari-gold" />
                            </div>
                            <div className="relative z-10 flex-grow flex flex-col">
                                <div className="p-4 bg-safari-gold/10 text-safari-gold w-fit rounded-2xl mb-8 group-hover:bg-safari-gold group-hover:text-white transition-all duration-500">
                                    <Eye className="w-8 h-8" />
                                </div>
                                <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-montserrat uppercase mb-6 tracking-tight">Our <span className="text-safari-gold italic">Vision</span></h2>
                                <div className="text-slate-700 leading-relaxed text-base md:text-lg font-medium break-words max-w-[95%]">
                                    <span className="text-3xl lg:text-5xl font-serif text-safari-gold/20 absolute -z-10 -translate-x-4 -translate-y-2">"</span>
                                    {aboutData?.content?.vision_text ?? "To become a leading institution in the sustainable management of wildlife resources for the benefit of present and future generations of Tanzanians and the global community."}
                                    <span className="text-3xl lg:text-5xl font-serif text-safari-gold/20 absolute -z-10 translate-x-1 translate-y-2">"</span>
                                </div>
                            </div>
                            <div className="mt-10 h-1 w-16 bg-safari-gold/30 rounded-full group-hover:w-full transition-all duration-700" />
                        </motion.div>

                        {/* Mission Card */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-gradient-to-br from-safari-green to-[#041F10] rounded-[32px] p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.2)] border border-white/10 relative overflow-hidden group flex flex-col justify-between h-full"
                        >
                            <div className="absolute -top-10 -right-10 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Target className="w-56 h-56 text-white" />
                            </div>
                            <div className="relative z-10 flex-grow flex flex-col">
                                <div className="p-4 bg-white/10 text-white w-fit rounded-2xl mb-8 group-hover:bg-white group-hover:text-safari-green transition-all duration-500">
                                    <Target className="w-8 h-8" />
                                </div>
                                <h2 className="text-3xl md:text-4xl font-black text-white font-montserrat uppercase mb-6 tracking-tight">Our <span className="text-safari-gold italic">Mission</span></h2>
                                <div className="text-white/80 leading-relaxed text-base md:text-lg font-medium break-words max-w-[95%]">
                                    <span className="text-3xl lg:text-5xl font-serif text-white/10 absolute -z-10 -translate-x-4 -translate-y-2">"</span>
                                    {aboutData?.content?.mission_text ?? "To conserve and sustainably manage wildlife resources in Game Reserves, Game Controlled Areas, and wildlife corridors through effective partnerships, anti-poaching operations, and community engagement."}
                                    <span className="text-3xl lg:text-5xl font-serif text-white/10 absolute -z-10 translate-x-1 translate-y-2">"</span>
                                </div>
                            </div>
                            <div className="mt-10 h-1 w-16 bg-white/20 rounded-full group-hover:w-full transition-all duration-700" />
                        </motion.div>
                    </div>

                    {/* History & Establishment Section */}
                    <div id="history" className="bg-primary/5 rounded-[40px] p-8 md:p-16 border border-primary/10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                            <Building2 className="w-64 h-64 text-primary" />
                        </div>

                        <div className="relative z-10">
                            <div className="max-w-4xl mx-auto text-center mb-16">
                                <h2 className="text-3xl md:text-5xl font-black text-foreground font-montserrat uppercase mb-8 text-primary">Establishment & Background</h2>
                                <p className="text-xl text-foreground/80 leading-relaxed font-medium mb-12">
                                    The Tanzania Wildlife Management Authority (TAWA) is an autonomous public institution under the Ministry of Natural Resources and Tourism, established to ensure the sustainable management of Tanzania's immense wildlife heritage.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                                    {[
                                        { icon: <Calendar className="w-6 h-6" />, label: "Established", value: aboutData?.content?.established_year ?? "May 2014", sub: "Operational July 2016" },
                                        { icon: <Scale className="w-6 h-6" />, label: "Legal Status", value: aboutData?.content?.legal_status ?? "Body Corporate", sub: "Wildlife Conservation Act 2009" },
                                        { icon: <MapPin className="w-6 h-6" />, label: "Managed Area", value: aboutData?.content?.managed_area ?? "163,056.96 km²", sub: "Game Reserves, GCAs & Ramsar" },
                                    ].map((stat, id) => (
                                        <div key={id} className="bg-card/50 backdrop-blur-sm p-8 rounded-3xl border border-primary/10 hover:shadow-xl transition-all shadow-sm">
                                            <div className="text-primary mb-4 p-3 bg-primary/10 w-fit rounded-2xl">{stat.icon}</div>
                                            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</p>
                                            <p className="text-2xl font-black text-foreground mb-1 leading-tight">{stat.value}</p>
                                            <p className="text-sm text-foreground/60 font-medium">{stat.sub}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="max-w-4xl mx-auto space-y-12">
                                <div className="bg-card/40 backdrop-blur-sm p-8 md:p-12 rounded-[40px] border border-primary/10 shadow-sm space-y-8">
                                    <div className="space-y-6 text-left">
                                        <h3 className="text-2xl font-black text-primary uppercase font-montserrat tracking-tight">History & Mandate</h3>
                                        <div className="text-foreground/80 leading-relaxed text-lg space-y-6 whitespace-pre-wrap">
                                            {aboutData?.content?.history_text ?? (
                                                <p>
                                                    Tanzania Wildlife Management Authority (TAWA) was established as a body corporate with perpetual succession and a common seal, in line with <strong>Section 8 of the Wildlife Conservation Act 2009 (Cap 283)</strong>, through a Government Notice No. 135 published on 9th May 2014. It became operational on the 1st July of 2016 with core responsibilities of biodiversity conservation and sustainable management of wildlife resources outside National Parks and Ngorongoro Conservation Area.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8 }}
                                    viewport={{ once: true }}
                                    className="rounded-[48px] overflow-hidden shadow-2xl border-4 border-white/10 aspect-[21/9] sm:aspect-video md:aspect-[21/9]"
                                >
                                <OptimizedImage
                                    src="/images/about/tawa_parade.jpg"
                                    alt="TAWA Field Parade"
                                    className="w-full h-full object-cover"
                                    containerClassName="w-full h-full"
                                />
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    {/* Core Values & Mandate Section */}
                    <div className="space-y-16 mt-24">
                        <div id="values">
                            <h2 className="text-3xl md:text-5xl font-black text-foreground font-montserrat uppercase mb-8 text-center text-primary">Core Values</h2>
                            <p className="text-center text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
                                TAWA is governed by core values that shape our institutional culture and drive our commitment to conservation.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {aboutData?.content?.core_values !== null && aboutData?.content?.core_values !== undefined ? (
                                    aboutData.content.core_values.split('\n').filter((v: string) => v.trim()).map((value: string, id: number) => {
                                        const [title, ...descParts] = value.split(':');
                                        const desc = descParts.join(':').trim();
                                        const icons = [<Shield className="w-8 h-8" />, <Target className="w-8 h-8" />, <Lightbulb className="w-8 h-8" />, <Zap className="w-8 h-8" />, <HeartHandshake className="w-8 h-8" />];
                                        return (
                                            <div key={id} className="bg-card p-10 rounded-[32px] border border-border/50 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all group">
                                                <div className="p-4 bg-primary/10 text-primary w-fit rounded-2xl mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                                                    {icons[id % icons.length]}
                                                </div>
                                                <h3 className="text-2xl font-black font-montserrat uppercase mb-4 text-foreground group-hover:text-primary transition-colors">{title.trim()}</h3>
                                                <p className="text-foreground/70 leading-relaxed font-medium">
                                                    {desc || "Dedicated to excellence in wildlife conservation and resource management."}
                                                </p>
                                            </div>
                                        );
                                    })
                                ) : (
                                    [
                                        { title: "Integrity", icon: <Shield className="w-8 h-8" />, desc: "We deliver our services with professionalism, transparency and honesty while upholding highest ethical standards." },
                                        { title: "Accountability", icon: <Target className="w-8 h-8" />, desc: "We are result-oriented, honor our commitments and take responsibility for our actions." },
                                        { title: "Innovation", icon: <Lightbulb className="w-8 h-8" />, desc: "We embrace forward-thinking solutions in addressing challenges facing the wildlife sector." },
                                        { title: "Diligence", icon: <Zap className="w-8 h-8" />, desc: "We are result-oriented and set high performance expectations for quality service delivery." },
                                        { title: "Collaboration", icon: <HeartHandshake className="w-8 h-8" />, desc: "We partner with communities and relevant stakeholders in undertaking our duties and delivering our services." },
                                    ].map((value, id) => (
                                        <div key={id} className={`bg-card p-10 rounded-[32px] border border-border/50 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all group ${id === 3 ? "lg:col-start-1" : ""}`}>
                                            <div className="p-4 bg-primary/10 text-primary w-fit rounded-2xl mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                                                {value.icon}
                                            </div>
                                            <h3 className="text-2xl font-black font-montserrat uppercase mb-4 text-foreground group-hover:text-primary transition-colors">{value.title}</h3>
                                            <p className="text-foreground/70 leading-relaxed font-medium">
                                                {value.desc}
                                            </p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        <div id="mandate" className="bg-card p-8 md:p-12 rounded-[40px] shadow-xl border border-border/50">
                            <h2 className="text-2xl font-black text-foreground font-montserrat uppercase mb-6 text-primary">Our Function</h2>
                            <p className="text-foreground/80 leading-relaxed mb-10 text-lg">
                                The Tanzania Wildlife Management Authority is mandated to undertake key functions as the primary guardian of wildlife resources outside protected national parks:
                            </p>

                            <div className="grid md:grid-cols-1 gap-12">
                                <div className="space-y-4">
                                    {aboutData?.content?.mandate !== null && aboutData?.content?.mandate !== undefined ? (
                                        aboutData.content.mandate.split('\n').filter((m: string) => m.trim()).map((item: string, id: number) => (
                                            <div key={id} className="flex gap-4 p-4 bg-primary/5 rounded-2xl border border-primary/10 hover:border-primary/30 transition-colors group">
                                                <div className="text-primary mt-1 group-hover:scale-110 transition-transform">
                                                    <ShieldCheck className="w-5 h-5" />
                                                </div>
                                                <p className="text-foreground/80 font-medium leading-relaxed">
                                                    {item.trim()}
                                                </p>
                                            </div>
                                        ))
                                    ) : (
                                        [
                                            "Improve the management and administration of Game Reserves and Game Controlled Areas.",
                                            "Collect revenue from various sources for the improvement of wildlife management.",
                                            "Realize optimal wildlife economic potential through sustainable utilization.",
                                            "Conserve wildlife populations more efficiently and effectively.",
                                            "Improve human, physical, financial, and information resources required for managing natural resources.",
                                            "Improve conditions for field staff with competitive benefits and living standards."
                                        ].map((text, id) => (
                                            <div key={id} className="flex gap-4 p-4 bg-primary/5 rounded-2xl border border-primary/10 hover:border-primary/30 transition-colors group">
                                                <div className="text-primary mt-1 group-hover:scale-110 transition-transform">
                                                    <ShieldCheck className="w-5 h-5" />
                                                </div>
                                                <p className="text-foreground/80 font-medium leading-relaxed">
                                                    {text}
                                                </p>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Conservation Efforts */}
                    <div id="conservation">
                        <h2 className="text-3xl font-black text-foreground font-montserrat uppercase mb-8 text-center text-primary">Core Conservation Efforts</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-card p-8 rounded-2xl shadow-lg border border-border/50 hover:shadow-xl transition-all">
                                <h3 className="text-xl font-bold font-montserrat mb-4 text-primary">Anti-Poaching</h3>
                                <p className="text-foreground/70 text-sm leading-relaxed">
                                    Deploying paramilitary ranger patrols, advanced aerial surveillance, and intelligence-led operations to secure Tanzania's extensive game reserves from illegal hunting and logging activities.
                                </p>
                            </div>
                            <div className="bg-card p-8 rounded-2xl shadow-lg border border-border/50 hover:shadow-xl transition-all">
                                <h3 className="text-xl font-bold font-montserrat mb-4 text-primary">Community Outreach</h3>
                                <p className="text-foreground/70 text-sm leading-relaxed">
                                    Working hand-in-hand with villages bordering reserves. By returning generated revenue to local communities, we foster a shared responsibility for conservation and mitigate human-wildlife conflict.
                                </p>
                            </div>
                            <div className="bg-card p-8 rounded-2xl shadow-lg border border-border/50 hover:shadow-xl transition-all">
                                <h3 className="text-xl font-bold font-montserrat mb-4 text-primary">Ecological Monitoring</h3>
                                <p className="text-foreground/70 text-sm leading-relaxed">
                                    Conducting regular aerial wildlife censuses, habitant assessments, and GIS mapping to make data-driven decisions on animal populations, migration routes, and carrying capacities.
                                </p>
                            </div>
                        </div>
                    </div>


                    {/* Board of Directors Section */}
                    <div id="board" className="bg-background rounded-[40px] p-8 md:p-16 border border-safari-gold/30 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                            <Users className="w-64 h-64 text-safari-green" />
                        </div>

                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-black text-foreground font-montserrat uppercase mb-6 text-center tracking-tight">Board of <span className="text-safari-green italic">Directors</span></h2>
                            <p className="text-lg text-muted-foreground leading-relaxed text-center mb-16 max-w-3xl mx-auto font-medium">
                                The TAWA Board of Directors provides institutional oversight and strategic governance, ensuring that the authority operates with integrity and fulfills its national conservation mandate.
                            </p>

                            {/* Chairperson - Prominent */}
                            {(() => {
                                const chair = aboutData?.board?.find((m: any) => m.is_chairperson) || { 
                                    name: "Maj. Gen. (Rtd) Hamis Semfuko", 
                                    role: "Board Chairperson", 
                                    image_path: "/images/member/semfuko.jfif" 
                                };
                                return (
                                    <div className="flex justify-center mb-16">
                                        <motion.div
                                            whileHover={{ y: -5 }}
                                            className="w-full max-w-md bg-card rounded-[40px] p-8 md:p-12 shadow-2xl border-t-8 border-safari-green text-center group relative pt-20"
                                        >
                                            <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-slate-200 flex items-center justify-center transition-transform group-hover:scale-105 duration-500">
                                                <OptimizedImage
                                                    src={getMediaUrl(chair.image_path) || "/images/member/semfuko.jfif"}
                                                    alt={chair.name}
                                                    className="w-full h-full object-cover"
                                                    containerClassName="w-full h-full"
                                                />
                                            </div>

                                            <h3 className="text-2xl font-black text-slate-800 uppercase font-montserrat mb-2 leading-tight">{chair.name}</h3>
                                            <p className="text-safari-green font-black uppercase tracking-widest text-sm italic">{chair.role}</p>

                                            <div className="mt-8 pt-8 border-t border-slate-50 flex items-center justify-center gap-4 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                                                <div className="w-1.5 h-1.5 rounded-full bg-safari-gold" />
                                                <div className="w-1.5 h-1.5 rounded-full bg-safari-green" />
                                                <div className="w-1.5 h-1.5 rounded-full bg-safari-gold" />
                                            </div>
                                        </motion.div>
                                    </div>
                                );
                            })()}

                            {/* Board Members Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                                {(() => {
                                    const otherMembers = aboutData?.board?.filter((m: any) => !m.is_chairperson && !m.is_secretary);
                                    if (!otherMembers || otherMembers.length === 0) {
                                        return [
                                            { name: "Prof. Wineaster Anderson", role: "Board Member", image: "/images/member/fallback_member.png" },
                                            { name: "Ms. Neema Mgalula", role: "Board Member", image: "/images/member/fallback_member.png" },
                                            { name: "Mr. Hamis S. Mwinjimbi", role: "Board Member", image: "/images/member/fallback_member.png" },
                                        ].map((member, id) => (
                                            <motion.div key={id} whileHover={{ y: -5 }} className="bg-card p-8 rounded-[32px] border border-white/10 shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center group opacity-80">
                                                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-105 transition-all duration-500 overflow-hidden relative grayscale">
                                                    <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop" alt={member.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-800 text-base leading-snug mb-1">{member.name}</h4>
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-safari-green/80">{member.role}</p>
                                                </div>
                                            </motion.div>
                                        ));
                                    }
                                    return otherMembers.map((member: any, id: number) => (
                                        <motion.div key={id} whileHover={{ y: -5 }} className="bg-card p-8 rounded-[32px] border border-white/10 shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center group">
                                            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-105 transition-all duration-500 overflow-hidden relative">
                                                <OptimizedImage 
                                                    src={getMediaUrl(member.image_path) || "/images/member/fallback_member.png"} 
                                                    alt={member.name} 
                                                    className="w-full h-full object-cover" 
                                                    containerClassName="w-full h-full"
                                                />
                                                <div className="absolute inset-0 border-2 border-white/50 rounded-full" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-800 text-base leading-snug mb-1">{member.name}</h4>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-safari-green/80">{member.role}</p>
                                            </div>
                                        </motion.div>
                                    ));
                                })()}
                            </div>

                            {/* Board Secretary */}
                            {(() => {
                                const secretary = aboutData?.board?.find((m: any) => m.is_secretary);
                                if (!secretary) return (
                                    <div className="flex justify-center">
                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            className="bg-slate-900 pr-10 pl-4 py-2 rounded-full border border-white/10 flex items-center gap-8 shadow-2xl group"
                                        >
                                            <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden border-2 border-white/20">
                                                <img
                                                    src="/images/member/kabange.jpg"
                                                    alt="Secretary Placeholder"
                                                    className="w-full h-full object-cover"
                                                    onError={handleImageError}
                                                />
                                            </div>
                                            <div className="flex flex-col">
                                                <h4 className="text-white font-black uppercase text-sm tracking-tight leading-none mb-1">Ag. CC Mlage Kabange</h4>
                                                <p className="text-safari-gold text-[10px] font-black uppercase tracking-widest leading-none">Board Secretary</p>
                                            </div>
                                        </motion.div>
                                    </div>
                                );
                                return (
                                    <div className="flex justify-center">
                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            className="bg-slate-900 pr-10 pl-4 py-2 rounded-full border border-white/10 flex items-center gap-8 shadow-2xl group"
                                        >
                                            <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden border-2 border-white/20">
                                                <OptimizedImage
                                                    src={getMediaUrl(secretary.image_path) || "/images/member/kabange.jpg"}
                                                    alt={secretary.name}
                                                    className="w-full h-full object-cover"
                                                    containerClassName="w-full h-full"
                                                />
                                            </div>
                                            <div className="flex flex-col">
                                                <h4 className="text-white font-black uppercase text-sm tracking-tight leading-none mb-1">{secretary.name}</h4>
                                                <p className="text-safari-gold text-[10px] font-black uppercase tracking-widest leading-none">{secretary.role}</p>
                                            </div>
                                        </motion.div>
                                    </div>
                                );
                            })()}
                        </div>
                    </div>

                    {/* Management & Leadership Section */}
                    <div id="management" className="space-y-16 py-12">
                        <div className="text-center">
                            <h2 className="text-3xl md:text-5xl font-black text-foreground font-montserrat uppercase mb-6 tracking-tight">Executive <span className="text-safari-green italic">Management</span></h2>
                            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto font-medium">
                                Driven by expertise and a passion for wildlife conservation, our executive team leads the day-to-day operations of the Authority across the nation.
                            </p>
                        </div>

                        {/* Conservation Commissioner - Level 1 */}
                        {(() => {
                            const commissioner = aboutData?.management?.find((m: any) => m.category === 'commissioner');
                            if (!commissioner) return (
                                <div className="flex justify-center">
                                    <motion.div
                                        whileHover={{ y: -5 }}
                                        className="w-full max-w-xl bg-card rounded-[40px] p-10 md:p-14 shadow-2xl border-t-8 border-safari-green text-center group relative pt-24"
                                    >
                                        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-slate-200 flex items-center justify-center transition-transform group-hover:scale-105 duration-500">
                                            <img
                                                src="/images/member/kabange.jpg"
                                                alt="Conservation Commissioner"
                                                className="w-full h-full object-cover"
                                                onError={handleImageError}
                                            />
                                        </div>
                                        <h3 className="text-3xl font-black text-slate-900 uppercase font-montserrat mb-2 leading-tight">Mlage Yussuf Kabange</h3>
                                        <p className="text-safari-green font-black uppercase tracking-widest text-base italic mb-4">Ag. Conservation Commissioner</p>
                                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-100 text-slate-500 text-sm font-medium">
                                            <Globe className="w-4 h-4" /> cc@tawa.go.tz
                                        </div>
                                    </motion.div>
                                </div>
                            );
                            return (
                                <div className="flex justify-center">
                                    <motion.div
                                        whileHover={{ y: -5 }}
                                        className="w-full max-w-xl bg-card rounded-[40px] p-10 md:p-14 shadow-2xl border-t-8 border-safari-green text-center group relative pt-24"
                                    >
                                        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-slate-200 flex items-center justify-center transition-transform group-hover:scale-105 duration-500">
                                            <OptimizedImage
                                                src={getMediaUrl(commissioner.image_path) || "/images/member/kabange.jpg"}
                                                alt={commissioner.name}
                                                className="w-full h-full object-cover"
                                                containerClassName="w-full h-full"
                                            />
                                        </div>
                                        <h3 className="text-3xl font-black text-slate-900 uppercase font-montserrat mb-2 leading-tight">{commissioner.name}</h3>
                                        <p className="text-safari-green font-black uppercase tracking-widest text-base italic mb-4">{commissioner.role}</p>
                                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-100 text-slate-500 text-sm font-medium">
                                            <Globe className="w-4 h-4" /> {commissioner.email || 'cc@tawa.go.tz'}
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        })()}

                        {/* Deputy Commissioners - Level 2 */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {(() => {
                                const deputies = aboutData?.management?.filter((m: any) => m.category === 'deputy');
                                if (!deputies || deputies.length === 0) {
                                    return [
                                        { name: "Maarufu Thabit", role: "Deputy Conservation Commissioner, Corporate Services", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop" },
                                        { name: "Leonard Mayeta", role: "Ag. Deputy Conservation Commissioner, Conservation", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=256&auto=format&fit=crop" },
                                        { name: "Emmanuel Musamba", role: "Deputy Conservation Commissioner, Tourism & Business Services", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop" },
                                    ].map((deputy, id) => (
                                        <motion.div key={id} whileHover={{ y: -5 }} className="bg-card p-10 rounded-[40px] border border-white/10 shadow-lg hover:shadow-2xl transition-all flex flex-col items-center text-center group">
                                            <div className="w-24 h-24 bg-card rounded-full flex items-center justify-center mb-8 group-hover:scale-105 transition-all duration-500 overflow-hidden relative border-2 border-white/10 shadow-md">
                                                <img loading="lazy" decoding="async" src={deputy.image} alt={deputy.name} className="w-full h-full object-cover" onError={handleImageError} />
                                            </div>
                                            <h4 className="font-black text-slate-800 text-lg leading-tight mb-3 uppercase font-montserrat">{deputy.name}</h4>
                                            <p className="text-xs font-black uppercase tracking-widest text-safari-green leading-relaxed">{deputy.role}</p>
                                        </motion.div>
                                    ));
                                }
                                return deputies.map((deputy: any, id: number) => (
                                    <motion.div key={id} whileHover={{ y: -5 }} className="bg-card p-10 rounded-[40px] border border-white/10 shadow-lg hover:shadow-2xl transition-all flex flex-col items-center text-center group">
                                        <div className="w-24 h-24 bg-card rounded-full flex items-center justify-center mb-8 group-hover:scale-105 transition-all duration-500 overflow-hidden relative border-2 border-white/10 shadow-md">
                                            <OptimizedImage 
                                                src={getMediaUrl(deputy.image_path) || "/images/member/fallback_member.png"} 
                                                alt={deputy.name} 
                                                className="w-full h-full object-cover" 
                                                containerClassName="w-full h-full"
                                            />
                                        </div>
                                        <h4 className="font-black text-slate-800 text-lg leading-tight mb-3 uppercase font-montserrat">{deputy.name}</h4>
                                        <p className="text-xs font-black uppercase tracking-widest text-safari-green leading-relaxed">{deputy.role}</p>
                                    </motion.div>
                                ));
                            })()}
                        </div>

                        {/* Assistant Conservation Commissioners - Level 3 */}
                        <div className="flex flex-col items-center mt-6">
                            <h3 className="text-xl font-bold text-slate-400 uppercase font-montserrat tracking-widest mb-8">Assistant Conservation Commissioners</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-5xl mx-auto">
                                {(() => {
                                    const assistants = aboutData?.management?.filter((m: any) => m.category === 'assistant');
                                    // Only show fallbacks if NO assistants are provided
                                    if (!assistants || assistants.length === 0) {
                                        return (
                                            <>
                                                <motion.div whileHover={{ y: -5 }} className="bg-card p-6 rounded-[32px] border border-white/10 shadow-sm hover:shadow-xl transition-all flex items-center gap-6 group">
                                                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center overflow-hidden relative border-2 border-slate-100 shrink-0 group-hover:scale-105 transition-all duration-500">
                                                        <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop" alt="ACC Protection" className="w-full h-full object-cover relative z-10" onError={handleImageError} />
                                                    </div>
                                                    <div className="text-left">
                                                        <h4 className="font-black text-slate-800 text-base leading-tight mb-1 uppercase font-montserrat">Abdallah Kassim</h4>
                                                        <p className="text-[10px] font-black uppercase tracking-widest text-safari-green leading-snug">Assistant Conservation Commissioner<br /><span className="text-slate-500">Protection</span></p>
                                                    </div>
                                                </motion.div>
                                                <motion.div whileHover={{ y: -5 }} className="bg-card p-6 rounded-[32px] border border-white/10 shadow-sm hover:shadow-xl transition-all flex items-center gap-6 group">
                                                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center overflow-hidden relative border-2 border-slate-100 shrink-0 group-hover:scale-105 transition-all duration-500">
                                                        <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop" alt="ACC Tourism" className="w-full h-full object-cover relative z-10" onError={handleImageError} />
                                                    </div>
                                                    <div className="text-left">
                                                        <h4 className="font-black text-slate-800 text-base leading-tight mb-1 uppercase font-montserrat">Grace Msuya</h4>
                                                        <p className="text-[10px] font-black uppercase tracking-widest text-safari-green leading-snug">Assistant Conservation Commissioner<br /><span className="text-slate-500">Tourism</span></p>
                                                    </div>
                                                </motion.div>
                                            </>
                                        );
                                    }
                                    return assistants.map((acc: any, id: number) => (
                                        <motion.div key={id} whileHover={{ y: -5 }} className="bg-card p-6 rounded-[32px] border border-white/10 shadow-sm hover:shadow-xl transition-all flex items-center gap-6 group">
                                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center overflow-hidden relative border-2 border-slate-100 shrink-0 group-hover:scale-105 transition-all duration-500">
                                                <img loading="lazy" decoding="async" src={getFileUrl(acc.image_path) || "https://images.unsplash.com/photo-1544005313-94ddf0286df2"} alt={acc.name} className="w-full h-full object-cover relative z-10" onError={handleImageError} />
                                            </div>
                                            <div className="text-left">
                                                <h4 className="font-black text-slate-800 text-base leading-tight mb-1 uppercase font-montserrat">{acc.name}</h4>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-safari-green leading-snug">{acc.role}</p>
                                            </div>
                                        </motion.div>
                                    ));
                                })()}
                            </div>
                        </div>

                        {/* Directors & Managers - Level 4 */}
                        {(() => {
                            const directors = aboutData?.management?.filter((m: any) => m.category === 'director');
                            if (directors && directors.length > 0) {
                                return (
                                    <div className="flex flex-col items-center mt-12 pb-8">
                                        <h3 className="text-xl font-bold text-slate-400 uppercase font-montserrat tracking-widest mb-8">Directors & Senior Managers</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                                            {directors.map((dir: any, id: number) => (
                                                <motion.div key={id} whileHover={{ y: -5 }} className="bg-card p-6 rounded-3xl border border-white/10 shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center group">
                                                    <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center overflow-hidden mb-4 border border-slate-100 group-hover:scale-105 transition-all">
                                                        <img loading="lazy" decoding="async" src={getFileUrl(dir.image_path) || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"} alt={dir.name} className="w-full h-full object-cover" onError={handleImageError} />
                                                    </div>
                                                    <h4 className="font-bold text-slate-800 text-sm leading-tight mb-1 uppercase font-montserrat">{dir.name}</h4>
                                                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">{dir.role}</p>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            }
                            return null;
                        })()}

                        {/* Organizational Chart Section */}
                        <div id="structure" className="space-y-12 mt-12 overflow-hidden">
                            <div className="text-center">
                                <h2 className="text-3xl md:text-5xl font-black text-foreground font-montserrat uppercase mb-6 tracking-tight">Organization <span className="text-safari-green italic">Structure</span></h2>
                                <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto font-medium mb-10">
                                    Our hierarchical framework ensures efficient management across all conservation and administrative directorates.
                                </p>
                            </div>
                            
                            {aboutData?.content?.org_structure_image ? (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    className="relative rounded-[40px] overflow-hidden border border-primary/10 shadow-2xl bg-white p-4 md:p-8 mb-12 group cursor-pointer"
                                    onClick={() => setIsOrgModalOpen(true)}
                                >
                                    <img loading="lazy" decoding="async" 
                                        src={getFileUrl(aboutData.content.org_structure_image)}
                                        alt="TAWA Organizational Chart" 
                                        className="w-full h-auto rounded-2xl group-hover:scale-[1.01] transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                                       <div className="bg-safari-gold text-black px-6 py-3 rounded-full font-black uppercase tracking-widest text-[10px] opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">Click to Open Dynamic Chart</div>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="relative rounded-[40px] border-2 border-dashed border-safari-green/20 bg-safari-green/5 p-12 text-center mb-12">
                                     <div className="max-w-xl mx-auto">
                                         <div className="w-16 h-16 bg-safari-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                             <Globe className="w-8 h-8 text-safari-green" />
                                         </div>
                                         <h4 className="text-2xl font-black text-slate-800 uppercase font-montserrat mb-3 leading-tight">Organization Structure</h4>
                                         <p className="text-slate-500 font-medium mb-8 leading-relaxed">
                                             Our hierarchical framework ensures efficient management across all conservation and administrative directorates.
                                         </p>
                                         <button
                                             onClick={() => setIsOrgModalOpen(true)}
                                             className="px-8 py-4 bg-safari-green text-white font-black rounded-2xl shadow-xl hover:bg-safari-green/90 transition-all uppercase tracking-widest text-xs"
                                         >
                                             Open Interactive Chart
                                         </button>
                                     </div>
                                </div>
                            )}

                             {!aboutData?.content?.org_structure_image && (
                                <div className="flex flex-col items-center gap-6 pt-8">
                                    <div className="h-px w-24 bg-slate-200" />
                                    <button
                                        onClick={() => setIsOrgModalOpen(true)}
                                        className="group relative px-10 py-4 bg-safari-green text-white font-black rounded-2xl shadow-xl hover:bg-safari-green/90 transition-all hover:scale-105 active:scale-95 uppercase tracking-widest text-xs flex items-center gap-3"
                                    >
                                        <Briefcase className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                        Interactive Org Structure
                                    </button>
                                </div>
                             )}
                        </div>
                    </div>


                    {/* Operational Zones Map & Info */}
                    <div id="zones" className="py-20 border-t border-slate-100">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 font-montserrat uppercase mb-6 tracking-tight">Operational <span className="text-safari-green italic">Zones</span></h2>
                            <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto font-medium">
                                Explore TAWA's seven operational zones, each managing unique ecosystems and wildlife resources across the United Republic of Tanzania.
                            </p>
                        </div>
                        <ZonesSection />
                    </div>
                </div>
            </div>

            <OrgChartModal 
                isOpen={isOrgModalOpen} 
                onClose={() => setIsOrgModalOpen(false)} 
                imageUrl={getFileUrl(aboutData?.content?.org_structure_image)}
                board={aboutData?.board}
                management={aboutData?.management}
            />

            <Footer />
        </div>
    );
};

export default AboutTawa;
