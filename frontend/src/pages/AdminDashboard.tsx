import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api';
import { 
    LayoutDashboard, 
    MapPin, 
    FileText, 
    Image as ImageIcon, 
    Users, 
    ArrowUpRight, 
    Bell, 
    Search, 
    Settings, 
    LogOut,
    Plus,
    Calendar,
    ChevronRight,
    TrendingUp,
    Shield,
    Activity,
    Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<any>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.getDashboardStats();
                setStats(response.data.stats);
                setUser(response.data.user);
                
                if (response.data.user) {
                    localStorage.setItem('user', JSON.stringify(response.data.user));
                }
            } catch (error) {
                console.error('Error fetching dashboard stats:', error);
                toast.error('Session expired or unauthorized access.');
                navigate('/admin-portal');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            await api.logout();
        } catch (error) {
            console.error('Logout API error:', error);
        } finally {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
            toast.success('System Logged Out Safely');
            navigate('/admin-portal');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#07130b] flex items-center justify-center">
                <div className="relative">
                    <div className="w-20 h-20 border-4 border-[#C5A044]/20 border-t-[#C5A044] rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <img loading="lazy" decoding="async" src="/tawa_logo_transparent.png" className="w-8 h-8 opacity-50" alt="" />
                    </div>
                </div>
            </div>
        );
    }

    const canAccess = (permission?: string) => {
        if (!user) return false;
        if (user.role === 'admin') return true;
        if (!permission) return true; // Items without permission requirement
        return user.permissions?.includes(permission);
    };

    const statCards = [
        { title: 'Destinations', value: stats?.destinations || 0, icon: MapPin, color: 'from-[#4B772E] to-[#6a9d45]', label: 'Active Sites', perm: 'manage_destinations' },
        { title: 'Publications', value: stats?.publications || 0, icon: FileText, color: 'from-[#C5A044] to-[#e6c16a]', label: 'Official Docs', perm: 'manage_publications', path: '/cms/publications' },
        { title: 'Media Assets', value: stats?.media || 0, icon: ImageIcon, color: 'from-[#2E4A30] to-[#4B772E]', label: 'Gallery Files', perm: 'manage_media' },
        { title: 'System Users', value: stats?.users || 0, icon: Users, color: 'from-[#1A2A1B] to-[#2E4A30]', label: 'Active Admins', perm: 'manage_users', path: '/cms/users' },
    ].filter(card => canAccess(card.perm));

    return (
        <div className="min-h-screen bg-[#FDFCF8] font-jakarta overflow-hidden flex flex-col md:flex-row">
            {/* Elegant Sidebar */}
            <aside className="w-full md:w-80 bg-[#0A1A0F] text-white flex flex-col relative z-20 shadow-2xl">
                <div className="p-8 border-b border-white/5 flex flex-col items-center">
                    <img loading="lazy" decoding="async" src="/tawa_logo_transparent.png" className="w-24 h-24 mb-6 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]" alt="TAWA" />
                    <h2 className="text-2xl font-black font-outfit tracking-tighter">TAWA <span className="text-[#C5A044]">CMS</span></h2>
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mt-1">Command Centre</p>
                </div>

                <nav className="flex-1 p-6 space-y-2 overflow-y-auto custom-scrollbar">
                    <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-4 ml-2">Main Navigation</div>
                    
                    {[
                        { name: 'Command Centre', icon: LayoutDashboard, path: '/cms/dashboard' },
                        { name: 'Zone Control', icon: Shield, path: '/admin/zones', perm: 'manage_zone', external: true },
                        { name: 'About TAWA', icon: Info, path: '/cms/about', perm: 'manage_about' },
                        { name: 'Sites Matrix', icon: MapPin, path: '/admin/destinations', perm: 'manage_destinations', external: true },
                        { name: 'News & Events', icon: FileText, path: '/admin/media-centre', perm: 'manage_news', external: true },
                        { name: 'Announcements', icon: Bell, path: '/admin/media-centre', perm: 'manage_announcements', external: true },
                        { name: 'Resources Hub', icon: FileText, path: '/cms/publications', perm: 'manage_publications' },
                        { name: 'Media Vault', icon: ImageIcon, path: '/admin/media-centre', perm: 'manage_media', external: true },
                    ].filter(item => !item.perm || canAccess(item.perm)).map((item) => (
                        item.external ? (
                            <a 
                                key={item.name}
                                href={item.path}
                                className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-white/50 hover:text-white hover:bg-white/5 transition-all group"
                            >
                                <item.icon size={20} className="group-hover:text-[#4B772E]" />
                                <span className="font-bold text-sm">{item.name}</span>
                                <ArrowUpRight size={14} className="ml-auto opacity-0 group-hover:opacity-100" />
                            </a>
                        ) : (
                            <Link 
                                key={item.name}
                                to={item.path}
                                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group ${
                                    window.location.pathname === item.path 
                                    ? 'bg-[#C5A044]/10 text-[#C5A044] border-l-4 border-[#C5A044]' 
                                    : 'text-white/50 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                <item.icon size={20} className="group-hover:text-[#4B772E]" />
                                <span className="font-bold text-sm">{item.name}</span>
                            </Link>
                        )
                    ))}

                    <div className="pt-8 text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-4 ml-2">Administration</div>
                    
                    {[
                        { name: 'User Control', icon: Users, path: '/cms/users', perm: 'manage_users' },
                        { name: 'Global Settings', icon: Settings, path: '#', perm: 'manage_admin' },
                    ].filter(item => !item.perm || canAccess(item.perm)).map((item) => (
                        item.path === '#' ? (
                            <button key={item.name} className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-white/50 hover:text-white hover:bg-white/5 transition-all group">
                                <item.icon size={20} className="group-hover:text-[#4B772E]" />
                                <span className="font-bold text-sm">{item.name}</span>
                            </button>
                        ) : (
                            <a 
                                key={item.name}
                                href={item.path}
                                className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-white/50 hover:text-white hover:bg-white/5 transition-all group"
                            >
                                <item.icon size={20} className="group-hover:text-[#4B772E]" />
                                <span className="font-bold text-sm">{item.name}</span>
                                <ArrowUpRight size={14} className="ml-auto opacity-0 group-hover:opacity-100" />
                            </a>
                        )
                    ))}
                </nav>

                <div className="p-6 border-t border-white/5 bg-black/40">
                    <div className="bg-white/5 rounded-3xl p-4 flex items-center gap-4 mb-4 border border-white/5">
                        <div className="w-12 h-12 rounded-2xl bg-[#4B772E] flex items-center justify-center font-black text-[#C5A044] text-xl border border-[#C5A044]/30 shadow-inner">
                            {user?.name?.charAt(0) || 'A'}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <h4 className="font-bold text-sm truncate">{user?.name || 'Administrator'}</h4>
                            <p className="text-[10px] font-black text-[#C5A044] uppercase tracking-wider">{user?.role || 'Super Admin'}</p>
                        </div>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-white/10 text-white/40 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 transition-all active:scale-95"
                    >
                        <LogOut size={16} />
                        Exit Secure Terminal
                    </button>
                </div>
            </aside>

            <main className="flex-1 flex flex-col min-w-0 bg-[#F8F9FA] relative">
                <header className="sticky top-0 z-10 bg-white/70 backdrop-blur-2xl border-b border-black/[0.03] px-10 py-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black font-outfit text-[#0A1A0F] tracking-tight flex items-center gap-3">
                            <Activity className="text-[#4B772E]" /> System Intelligence
                        </h1>
                        <p className="text-xs font-bold text-black/40 mt-1 uppercase tracking-widest">Real-time status monitor • TAWA CMS v3.0</p>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden lg:flex relative group">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-black/20 group-focus-within:text-[#4B772E] transition-colors" size={18} />
                            <input 
                                type="text" 
                                placeholder="Search system resources..." 
                                className="pl-14 pr-8 py-4 bg-white border border-black/[0.05] rounded-2xl text-sm font-medium focus:ring-4 focus:ring-[#4B772E]/10 focus:border-[#4B772E]/20 transition-all w-80 shadow-sm"
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="w-14 h-14 rounded-2xl bg-white border border-black/[0.05] flex items-center justify-center text-black/40 hover:text-[#4B772E] hover:border-[#4B772E]/30 transition-all shadow-sm relative group">
                                <Bell size={22} />
                                <span className="absolute top-4 right-4 w-3 h-3 bg-red-500 border-2 border-white rounded-full transition-transform group-hover:scale-125"></span>
                            </button>
                            <div className="w-px h-10 bg-black/[0.05] mx-2"></div>
                            <div className="text-right hidden sm:block">
                                <p className="text-[10px] font-black text-black/30 uppercase tracking-[0.2em]">Current Matrix</p>
                                <p className="text-sm font-black text-[#0A1A0F] font-outfit">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} <span className="text-[#C5A044] ml-1">• LIVE</span></p>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                        {statCards.map((card, idx) => {
                            const CardContent = (
                                <motion.div 
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group bg-white rounded-[2.5rem] p-8 relative overflow-hidden shadow-xl shadow-black/[0.02] border border-black/[0.03] hover:border-[#C5A044]/30 hover:shadow-2xl hover:shadow-[#C5A044]/10 transition-all duration-500 cursor-pointer h-full"
                                >
                                    <div className={`absolute -right-6 -top-6 w-32 h-32 bg-gradient-to-br ${card.color} opacity-[0.03] group-hover:opacity-[0.08] rounded-full transition-all duration-700 blur-2xl`}></div>
                                    
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="w-16 h-16 rounded-3xl bg-black/[0.02] group-hover:bg-gradient-to-br group-hover:from-[#C5A044] group-hover:to-[#b08b35] flex items-center justify-center text-black/20 group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-inner group-hover:shadow-lg">
                                            <card.icon size={28} strokeWidth={1.5} />
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center gap-1 text-emerald-600 font-bold text-xs bg-emerald-50 px-3 py-1 rounded-full group-hover:bg-emerald-100 transition-colors">
                                                <TrendingUp size={12} />
                                                <span>Active</span>
                                            </div>
                                        </div>
                                    </div>

                                    <h3 className="text-5xl font-black font-outfit text-[#0A1A0F] mb-2 group-hover:text-[#4B772E] transition-colors">{card.value}</h3>
                                    <p className="text-[10px] font-black text-black/30 uppercase tracking-[0.3em]">{card.label}</p>
                                    
                                    <div className="mt-8 pt-6 border-t border-black/[0.03] flex items-center justify-between group-hover:border-black/[0.08] transition-colors">
                                        <span className="text-xs font-bold text-black/50">{card.title}</span>
                                        <ArrowUpRight className="text-black/10 group-hover:text-[#C5A044] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" size={18} />
                                    </div>
                                </motion.div>
                            );

                            return card.path ? (
                                <Link key={card.title} to={card.path}>
                                    {CardContent}
                                </Link>
                            ) : (
                                <div key={card.title}>
                                    {CardContent}
                                </div>
                            );
                        })}
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="xl:col-span-2 bg-[#0A1A0F] rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl"
                        >
                            <div className="absolute top-0 right-0 w-96 h-96 bg-[#4B772E] opacity-[0.08] blur-[100px] -translate-y-1/2 translate-x-1/2 rounded-full"></div>
                            
                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.8)]"></div>
                                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Encryption Status: Grade A++</span>
                                        </div>
                                        <h2 className="text-4xl font-black font-outfit mb-4">Central Environment <br/><span className="text-[#C5A044]">Secured & Optimal</span></h2>
                                        <p className="text-white/40 max-w-sm text-sm font-medium leading-relaxed">System architecture is operating within standard parameters. Core synchronization latency at 12ms. All wildlife resource data points are verified.</p>
                                    </div>
                                    <Shield size={120} className="text-white/5 absolute -right-4 top-0" strokeWidth={0.5} />
                                </div>

                                <div className="flex flex-wrap gap-4 mt-12">
                                    <button className="flex items-center gap-3 px-8 py-5 bg-[#C5A044] hover:bg-white text-black rounded-[1.5rem] font-black uppercase text-[10px] tracking-[0.2em] transition-all active:scale-95 shadow-xl shadow-black/40">
                                        Manual System Audit
                                    </button>
                                    <button className="flex items-center gap-3 px-8 py-5 bg-white/5 hover:bg-white/10 text-white rounded-[1.5rem] border border-white/10 font-black uppercase text-[10px] tracking-[0.2em] transition-all">
                                        View Security Logs
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-[3rem] shadow-xl shadow-black/[0.02] border border-black/[0.03] overflow-hidden flex flex-col"
                        >
                            <div className="p-10 border-b border-black/[0.03] flex items-center justify-between">
                                <h3 className="text-xl font-black font-outfit text-[#0A1A0F]">Recent Intel</h3>
                                <button className="text-[10px] font-black text-[#C5A044] uppercase tracking-widest hover:text-[#4B772E] transition-colors">Clear All</button>
                            </div>
                            
                            <div className="flex-1 p-4 space-y-4">
                                {[
                                    { title: 'New Destination Added', time: '12 mins ago', type: 'resource', icon: MapPin },
                                    { title: 'Annual Report Published', time: '2 hours ago', type: 'document', icon: FileText },
                                    { title: 'Gallery Sync Complete', time: '4 hours ago', type: 'system', icon: ImageIcon },
                                    { title: 'User: Kassim Logged In', time: 'Yesterday', type: 'access', icon: Users },
                                ].map((activity, i) => (
                                    <div key={i} className="flex items-center gap-5 p-6 rounded-[2rem] hover:bg-black/[0.02] transition-colors group cursor-default">
                                        <div className="w-14 h-14 rounded-2xl bg-black/[0.03] flex items-center justify-center text-black/30 group-hover:bg-[#4B772E]/10 group-hover:text-[#4B772E] transition-all">
                                            <activity.icon size={20} />
                                        </div>
                                        <div className="flex-1">
                                            <h5 className="text-sm font-bold text-[#0A1A0F] mb-1 group-hover:translate-x-1 transition-transform">{activity.title}</h5>
                                            <div className="flex items-center gap-2">
                                                <Calendar size={10} className="text-black/20" />
                                                <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest">{activity.time}</span>
                                            </div>
                                        </div>
                                        <ChevronRight size={16} className="text-black/10 opacity-0 group-hover:opacity-100 transition-all" />
                                    </div>
                                ))}
                            </div>
                            
                            <button className="m-8 p-6 bg-[#4B772E]/5 hover:bg-[#4B772E]/10 text-[#4B772E] rounded-[2rem] font-black uppercase text-[10px] tracking-[0.3em] transition-all flex items-center justify-center gap-4">
                                Load Full Audit Trail <Plus size={16} />
                            </button>
                        </motion.div>
                    </div>

                    {/* Zone Distribution Matrix */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="mt-10"
                    >
                        <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-black/[0.03]">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="text-2xl font-black font-outfit text-[#0A1A0F]">Zone Distribution Matrix</h3>
                                    <p className="text-xs text-black/40 font-bold uppercase tracking-widest mt-1">Personnel and Resource Spread Across Regions</p>
                                </div>
                                <button className="px-6 py-2 bg-black/[0.03] hover:bg-[#C5A044]/10 text-black/60 hover:text-[#C5A044] rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Download Audit</button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {api.getDashboardStats && stats?.zone_distribution && (stats.zone_distribution as any[]).map((zone, i) => (
                                    <div key={i} className="p-6 rounded-[2rem] bg-[#F8F9FA] border border-black/[0.02] hover:border-[#4B772E]/20 transition-all group">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#4B772E] shadow-sm group-hover:bg-[#4B772E] group-hover:text-white transition-all">
                                                <Shield size={18} />
                                            </div>
                                            <span className="text-[10px] font-black text-[#C5A044] bg-[#C5A044]/5 px-2 py-1 rounded-md uppercase tracking-tighter">Live</span>
                                        </div>
                                        <h4 className="font-bold text-[#0A1A0F] mb-1 truncate">{zone.name}</h4>
                                        <div className="flex items-end justify-between">
                                            <p className="text-[10px] font-bold text-black/30 uppercase tracking-widest">Global Sites</p>
                                            <p className="text-2xl font-black text-[#4B772E]">{zone.count}</p>
                                        </div>
                                        <div className="mt-4 h-1.5 w-full bg-black/[0.05] rounded-full overflow-hidden">
                                            <div 
                                                className="h-full bg-gradient-to-r from-[#4B772E] to-[#C5A044]" 
                                                style={{ width: `${Math.min(100, (zone.count / (stats?.destinations || 1)) * 100)}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <footer className="mt-20 pt-10 border-t border-black/[0.03] flex flex-col sm:flex-row items-center justify-between gap-6 opacity-40">
                        <div className="flex items-center gap-4">
                            <img loading="lazy" decoding="async" src="/tawa_logo_transparent.png" className="w-10 h-10 grayscale hover:grayscale-0 transition-all duration-700" alt="" />
                            <div className="text-left">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black">Tanzania Wildlife Management Authority</p>
                                <p className="text-[9px] font-bold text-black/50 uppercase tracking-widest">Digital Ecosystem Division</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-10">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">CMS Engine v3.0.40</span>
                            <span className="text-[10px] font-black underline decoration-[#C5A044] decoration-2 underline-offset-4 uppercase tracking-[0.4em]">Terms of Access</span>
                        </div>
                    </footer>
                </div>
            </main>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(0, 0, 0, 0.05);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(75, 119, 46, 0.2);
                }
                .font-outfit { font-family: 'Outfit', sans-serif; }
                .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
            `}</style>
        </div>
    );
};

export default AdminDashboard;
