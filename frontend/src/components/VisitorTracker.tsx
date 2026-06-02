import { useEffect, useState } from "react";
import { Users, Calendar, TrendingUp, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { api } from "../api";

const VisitorTracker = () => {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // In a real environment, this fetches from the backend we just created
                const res = await api.getTourism(); // Placeholder for now or use the new endpoint
                let baseUrl = import.meta.env.VITE_API_BASE_URL || '/api';
                if (baseUrl.endsWith('/')) baseUrl = baseUrl.slice(0, -1);
                const response = await fetch(`${baseUrl}/visitor-stats`);
                const data = await response.json();
                setStats(data);
            } catch (err) {
                console.error("Error fetching visitor stats:", err);
                // Fallback dummy data if backend is not migrated yet
                setStats({ today: 124, week: 856, month: 3421, total: 12450 });
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        { label: "Today's Visitors", value: stats?.today || 0, icon: Users, color: "text-safari-green", bg: "bg-safari-green/10" },
        { label: "This Week", value: stats?.week || 0, icon: Calendar, color: "text-safari-gold", bg: "bg-safari-gold/10" },
        { label: "This Month", value: stats?.month || 0, icon: TrendingUp, color: "text-blue-500", bg: "bg-blue-500/10" },
        { label: "Total Visitors", value: stats?.total || 0, icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
    ];

    if (loading && !stats) return null;

    return (
        <section className="py-12 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-card border border-border rounded-[2rem] p-8 flex items-center gap-6 shadow-sm hover:shadow-xl transition-all group"
                        >
                            <div className={`w-16 h-16 rounded-2xl ${card.bg} flex items-center justify-center ${card.color} group-hover:scale-110 transition-transform shadow-inner`}>
                                <card.icon className="w-8 h-8" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">{card.label}</p>
                                <div className="text-3xl font-black text-foreground font-montserrat tracking-tight">
                                    {card.value.toLocaleString()}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default VisitorTracker;
