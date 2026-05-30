import { useEffect, useState } from "react";
import { api } from "@/api";
import { motion } from "framer-motion";
import { Megaphone, Newspaper } from "lucide-react";
import { Link } from "react-router-dom";

interface NewsMarqueeProps {
    announcements?: any[];
}

const NewsMarquee = ({ announcements: propAnnouncements }: NewsMarqueeProps) => {
    const [items, setItems] = useState<any[]>([]);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (propAnnouncements && propAnnouncements.length > 0) {
            const mappedItems = propAnnouncements.map((a: any) => ({
                title: a.title,
                type: a.type || (a.category === 'Upcoming' ? 'Upcoming' : 'Announcement'),
                link: `/news/ann-${a.id}`
            }));
            setItems(mappedItems);
            return;
        }

        const fetchData = async () => {
            try {
                const [newsRes, annRes] = await Promise.all([
                    api.getLatestNews(),
                    api.getAnnouncements()
                ]);

                const news = (newsRes.data || []).map((n: any) => ({
                    title: n.title,
                    type: n.category === 'Upcoming' ? 'Upcoming' : 'News',
                    link: `/news/${n.id}`
                }));

                const anns = (annRes.data || []).map((a: any) => ({
                    title: a.title,
                    type: 'Announcement',
                    link: `/news/ann-${a.id}`
                }));

                setItems([...news, ...anns]);
            } catch (err) {
                console.error("Error fetching marquee data:", err);
            }
        };
        fetchData();
    }, [propAnnouncements]);

    // Fallback sync message if no items yet
    const marqueeItems = items.length > 0 ? items : [
        { title: "Syncing latest updates from TAWA Field Operations...", type: "Broadcast", link: "#" }
    ];

    return (
        <div className={`border-y shadow-md overflow-hidden py-1 sticky top-[48px] md:top-[74px] z-[990] transition-all duration-700 ${
            isScrolled 
                ? "bg-[#5f7f2e] border-white/10 shadow-xl opacity-100" 
                : "bg-white/95 backdrop-blur-md border-safari-gold/30 opacity-100"
        }`}>
            <div className="flex items-center">
                {/* Fixed Label - Pill style as in picture */}
                <div className={`px-4 py-1 font-black uppercase text-[9px] tracking-[0.2em] flex items-center gap-2 z-10 shadow-lg ml-6 rounded-full border transition-all duration-700 ${
                    isScrolled 
                        ? "bg-white text-[#5f7f2e] border-white" 
                        : "bg-safari-green text-white border-safari-gold/50"
                }`}>
                    <Megaphone className={`w-3 h-3 ${isScrolled ? "text-[#5f7f2e]" : "text-white"}`} />
                    Latest Updates
                </div>

                {/* Marquee Container */}
                <div className="flex-1 overflow-hidden relative">
                    <motion.div
                        initial={{ x: "0%" }}
                        animate={{ x: "-50%" }}
                        transition={{
                            duration: Math.max(20, marqueeItems.length * 10),
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="flex whitespace-nowrap gap-10 items-center pl-10"
                    >
                        {/* Combine items and duplicates for seamless loop */}
                        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                            <Link
                                key={idx}
                                to={item.link}
                                className="flex items-center gap-2.5 group transition-colors"
                            >
                                <span className={`font-black uppercase tracking-[0.2em] text-[9px] flex items-center gap-2 transition-colors ${isScrolled ? "text-white/80 group-hover:text-white" : "text-safari-green group-hover:text-safari-gold"
                                    }`}>
                                    {item.type === 'News' || item.type === 'Upcoming' ? <Newspaper className="w-3 h-3" /> : <Megaphone className="w-3 h-3" />}
                                    {item.type}:
                                </span>
                                <span className={`text-base font-black uppercase tracking-tight font-montserrat transition-colors ${isScrolled ? "text-white group-hover:text-safari-gold" : "text-safari-gold group-hover:text-safari-green"
                                    }`}>
                                    {item.title}
                                </span>
                                <span className={`mx-6 text-xl font-light transition-colors ${isScrolled ? "text-white/10" : "text-safari-green/10"}`}>|</span>
                            </Link>
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default NewsMarquee;
