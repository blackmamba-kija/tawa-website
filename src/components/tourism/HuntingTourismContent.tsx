import { motion } from "framer-motion";
import { Compass, CalendarDays, ScrollText, CheckCircle2, Map, ShieldCheck, MapPin } from "lucide-react";

const HuntingTourismContent = () => {
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    return (
        <div className="space-y-24">
            {/* Intro Section */}
            <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="relative bg-card rounded-[3rem] p-8 md:p-12 border border-border shadow-2xl overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-safari-gold/5 blur-[100px] rounded-full pointer-events-none" />
                <h2 className="text-3xl font-black mb-6 uppercase tracking-tight text-foreground font-montserrat flex items-center gap-4">
                    <span className="p-3 bg-safari-gold/10 text-safari-gold rounded-2xl"><Compass className="w-6 h-6" /></span>
                    Premier Trophy Hunting
                </h2>
                <div className="text-lg leading-relaxed text-muted-foreground space-y-6">
                    <p>
                        Hunting Tourism Tanzania is Africa’s premier trophy hunting safari destination. It has one of the largest populations of big game in Africa and a greater variety of wildlife than most other countries in the world. It is the place to see the spectacular and seemingly endless herds of wildebeest and zebra followed by large predators: lion, leopard and hyenas. 
                    </p>
                    <p>
                        It ranks first in terms of lion population and third with regard to elephant population in the world. Its bird life is unique with over 1,000 species. Its lakes and rivers bound with fish and its islands and costs offer some of the best game fishing sites in the world.
                    </p>
                    <p>
                        Hunting is part of Tanzania’s wildlife conservation strategy and a requirement for its long-term survival. Hunting safaris are being organized in hunting blocks located in game reserves, game controlled areas, wildlife open areas and wildlife management areas by licensed hunting companies. TAWA is regulating and controlling all activities related to hunting.
                    </p>
                </div>
            </motion.section>

            {/* Animals & Birds Grid */}
            <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid md:grid-cols-2 gap-8"
            >
                <motion.div variants={fadeIn} className="bg-card rounded-[3rem] p-8 md:p-10 border border-border shadow-xl hover:shadow-2xl transition-all group">
                    <h3 className="text-2xl font-black mb-6 uppercase tracking-tight text-foreground flex items-center gap-3">
                        <ShieldCheck className="w-6 h-6 text-safari-green" /> Huntable Game
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                        Tanzania offers variety of huntable games varying from small ungulates to the largest herbivores of the earth. Common species include:
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {['Buffalo', 'Bushpig', 'Bushbuck', 'Crocodile', 'Eland', 'Elephant', 'Greater Kudu', 'Hartebeest', 'Hippo', 'Hyena', 'Impala', 'Klipspringer', 'Leopard', 'Lion', 'Reedbuck', 'Roan', 'Sable antelope', 'Serval Cat', 'Steenbok', 'Suni', 'Vervet Monkey', 'Warthog', 'Wild Cat', 'Wildebeest', 'Zebra'].map(animal => (
                            <span key={animal} className="px-3 py-1.5 bg-safari-green/10 text-safari-green text-[10px] font-black uppercase tracking-widest rounded-lg border border-safari-green/20 group-hover:bg-safari-green group-hover:text-white transition-all">
                                {animal}
                            </span>
                        ))}
                    </div>
                </motion.div>

                <motion.div variants={fadeIn} className="bg-card rounded-[3rem] p-8 md:p-10 border border-border shadow-xl hover:shadow-2xl transition-all group">
                    <h3 className="text-2xl font-black mb-6 uppercase tracking-tight text-foreground flex items-center gap-3">
                        <Map className="w-6 h-6 text-blue-500" /> Bird Shooting
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                        Tanzania offers bird/wind shooting safari packages to provide tourists and resident hunters with unforgettable experiences.
                    </p>
                    <div className="flex flex-wrap gap-2 pb-6 border-b border-border mb-6">
                        {['Sand grouse', 'Quail', 'Francolin', 'Guinea fowl', 'Doves', 'Pigeons', 'Egyptian goose', 'Spur-winged goose'].map(bird => (
                            <span key={bird} className="px-3 py-1.5 bg-blue-500/10 text-blue-500 text-[10px] font-black uppercase tracking-widest rounded-lg border border-blue-500/20 group-hover:bg-blue-500 group-hover:text-white transition-all">
                                {bird}
                            </span>
                        ))}
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-safari-gold/10 flex items-center justify-center shrink-0">
                            <CalendarDays className="w-5 h-5 text-safari-gold" />
                        </div>
                        <div>
                            <h4 className="font-bold text-foreground mb-1 uppercase tracking-wider text-sm">When to hunt?</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                The hunting season in Tanzania begins from <strong>1st July to 31st December</strong>. These are mainly the dry months although some rain may be expected during November and December.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </motion.section>

            {/* Regulations & Logistics */}
            <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid md:grid-cols-3 gap-6"
            >
                {[
                    {
                        title: "Regulations",
                        icon: <ScrollText className="w-6 h-6" />,
                        desc: "Safari hunting is regulated by tourist hunting regulations, connected with TAWA’s conservation strategy. Quotas are allocated annually based on harvest theory and animal populations."
                    },
                    {
                        title: "Hunting Companies",
                        icon: <ShieldCheck className="w-6 h-6" />,
                        desc: "Hunting blocks are allocated for 10-15 years via transparent auction or tendering. Authorized associations allocate blocks in Wildlife Management Areas."
                    },
                    {
                        title: "Permits",
                        icon: <CheckCircle2 className="w-6 h-6" />,
                        desc: "Hunting companies apply for permits on behalf of the client at TAWA designated offices. Permits are issued upon satisfaction of all regulatory conditions."
                    }
                ].map((item, i) => (
                    <motion.div key={i} variants={fadeIn} className="bg-muted/30 rounded-3xl p-8 border border-border">
                        <div className="w-12 h-12 rounded-2xl bg-background shadow-md border border-border flex items-center justify-center text-primary mb-6">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-black mb-3 uppercase tracking-tight text-foreground">{item.title}</h3>
                        <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
                    </motion.div>
                ))}
            </motion.section>

            {/* Packages & Fees */}
            <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="flex flex-col md:flex-row items-center gap-12 bg-[#0A1A0F] rounded-[3rem] p-8 md:p-12 text-white overflow-hidden relative"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-safari-gold opacity-10 blur-[100px] rounded-full pointer-events-none" />
                
                <div className="flex-1 space-y-6 z-10 w-full">
                    <h2 className="text-3xl font-black uppercase tracking-tight text-white mb-6">Safari Packages & Fees</h2>
                    
                    <div className="grid sm:grid-cols-3 gap-4 mb-8">
                        {['Regular (10 Days)', 'Major (14 Days)', 'Premium (21 Days)'].map(pkg => (
                            <div key={pkg} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center hover:bg-safari-gold/10 hover:border-safari-gold/30 transition-all">
                                <span className="font-bold text-safari-gold tracking-widest text-sm uppercase">{pkg}</span>
                            </div>
                        ))}
                    </div>

                    <p className="text-white/70 leading-relaxed text-sm max-w-3xl">
                        In order to meet customer wishes, inter-company hunting permits allow hunters to move from one hunting block to another belonging to a different hunting company. Tanzania has reviewed the fees structure with a view of making them more affordable and competitive. Fees include block, permit, conservation, observer, inter-company and professional hunter licence fee.
                    </p>
                    <p className="text-white/50 text-xs italic">
                        Please see the Wildlife Conservation (Tourist hunting) Regulations 2015 and its amendments in the publications tab for detailed fees and restrictions.
                    </p>
                </div>
            </motion.section>

            {/* Resident Hunting Section */}
            <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="relative bg-card rounded-[3rem] p-8 md:p-12 border border-border shadow-2xl"
            >
                <h2 className="text-3xl font-black mb-6 uppercase tracking-tight text-foreground font-montserrat">
                    Resident Hunting
                </h2>
                <div className="text-lg leading-relaxed text-muted-foreground mb-10">
                    <p>
                        The revised 2007 Wildlife Policy of 1998, Wildlife Act of 2009 and Resident hunting regulation of 2010 provide an opportunity to minimize the impacts of illegal hunting by emphasizing sustainable utilization of natural resources including game meat through resident hunting for livelihood support.
                    </p>
                </div>
                
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-6">Currently Designated Areas</h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        "Kilwa Open Area North (Kilwa - Lindi)",
                        "Kisarawe Open Areas (Kisarawe - Pwani)",
                        "Ugalla Niensi Game Controlled Areas (Mlele - Katavi)",
                        "Simbanguru / Igwamadete Open Areas (Manyoni - Singida)",
                        "Simanjiro - Manyara",
                        "Ipemba Mpazi - Sikonge Tabora",
                        "Talamai Open Area - Kiteto Manyara",
                        "Matundu Forest Reserve - Iringa"
                    ].map((area, i) => (
                        <div key={i} className="flex items-start gap-3 p-4 bg-muted/50 rounded-2xl border border-border hover:border-safari-green/30 transition-colors">
                            <MapPin className="w-4 h-4 text-safari-gold shrink-0 mt-0.5" />
                            <span className="text-sm font-bold text-foreground">{area}</span>
                        </div>
                    ))}
                </div>
            </motion.section>
        </div>
    );
};

export default HuntingTourismContent;
