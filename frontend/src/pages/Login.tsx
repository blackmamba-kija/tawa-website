import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowRight, Lock, Satellite, Server, Cpu, Mail, Key, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../api';
import { toast } from 'sonner';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    // Subtle parallax effect on mouse move
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsAuthenticating(true);

        try {
            const response = await api.login(email, password);
            const { token, user } = response.data;

            // Securely store authentication data
            localStorage.setItem('auth_token', token);
            localStorage.setItem('user', JSON.stringify(user));

            toast.success(`Access Granted: Welcome, ${user.name}`);

            // Brief pause for the user to see the success state
            setTimeout(() => {
                const cmsUrl = (import.meta.env.VITE_CMS_URL || 'https://press.tawa.go.tz').replace(/\/$/, '');
                window.location.href = `${cmsUrl}/magic-login?token=${encodeURIComponent(token)}`;
            }, 800);

        } catch (err: any) {
            console.error('Authentication Error:', err);
            const message = err.response?.data?.message || 'Handshake failed: Invalid credentials';
            setError(message);
            toast.error(message);
        } finally {
            setIsAuthenticating(false);
        }
    };

    return (
        <div className="h-[100dvh] w-full flex items-center justify-center relative overflow-hidden font-jakarta text-white bg-[#030704]">
            {/* Cinematic Background Layer */}
            <motion.div
                className="absolute inset-0 z-0 overflow-hidden scale-110"
                style={{
                    x: mousePos.x * 0.5,
                    y: mousePos.y * 0.5
                }}
            >
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 transition-opacity duration-1000 grayscale-[0.2] contrast-[1.1] saturate-[1.1]"
                    style={{ backgroundImage: "url('/images/auth-bg.png')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020D06] via-[#020D06]/90 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-80" />
            </motion.div>

            {/* Glowing Ambient Light Orbs */}
            <div className="absolute top-[10%] left-[15%] w-[600px] h-[600px] bg-[#4B772E] rounded-full blur-[150px] opacity-[0.08] animate-pulse" />
            <div className="absolute bottom-[5%] right-[10%] w-[700px] h-[700px] bg-[#C5A044] rounded-full blur-[180px] opacity-[0.05]" />

            <div className="relative z-10 w-full max-w-[440px] px-6">
                {/* Brand Identity / Command Center Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center mb-10"
                >
                    <div className="relative group cursor-default">
                        <div className="absolute inset-0 bg-[#C5A044]/20 blur-2xl rounded-full scale-150 group-hover:scale-[2] transition-transform duration-1000" />
                        <img
                            src="/tawa_logo_transparent.png"
                            alt="TAWA"
                            className="h-24 relative z-10 drop-shadow-[0_0_20px_rgba(197,160,68,0.3)] saturate-[1.2] hover:scale-105 transition-all duration-700"
                        />
                    </div>
                </motion.div>

                {/* Secure Entry Terminal Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                >
                    {/* Glassmorphism Background Container */}
                    <div className="w-full bg-[#05140A]/40 backdrop-blur-[40px] rounded-[2.5rem] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)] p-10 overflow-hidden">

                        {/* Status Bar / Visual Integrity */}
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-tawa-gold animate-pulse" />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Secure Terminal 01</span>
                            </div>
                            <div className="px-3 py-1 bg-white/5 rounded-full border border-white/5 flex items-center gap-2">
                                <Shield className="w-3 h-3 text-tawa-gold" />
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/60">AES-256</span>
                            </div>
                        </div>

                        <div className="mb-8">
                            <h1 className="text-3xl font-outfit font-black tracking-tighter text-white mb-2 leading-none">
                                SYSTEM <span className="text-tawa-gold">ENTRY</span>
                            </h1>
                            <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Authorized Personnel Authentication Required</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-4">
                                {/* Email Field */}
                                <div className="group relative">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-tawa-gold transition-colors">
                                        <Mail size={18} />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Identification Email"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-sm font-bold placeholder:text-white/10 focus:bg-white/[0.08] focus:border-tawa-gold/30 focus:ring-4 focus:ring-tawa-gold/5 outline-none transition-all"
                                    />
                                </div>

                                {/* Password Field */}
                                <div className="group relative">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-tawa-gold transition-colors">
                                        <Key size={18} />
                                    </div>
                                    <input
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Secret Access Code"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-sm font-bold placeholder:text-white/10 focus:bg-white/[0.08] focus:border-tawa-gold/30 focus:ring-4 focus:ring-tawa-gold/5 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="flex items-center gap-3 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-[11px] font-bold uppercase tracking-wider"
                                    >
                                        <AlertCircle size={14} className="shrink-0" />
                                        {error}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <motion.button
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                disabled={isAuthenticating}
                                type="submit"
                                className={`w-full h-14 relative overflow-hidden rounded-2xl font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 transition-all ${isAuthenticating
                                        ? 'bg-tawa-gold/20 text-tawa-gold cursor-wait'
                                        : 'bg-white text-black hover:bg-tawa-gold hover:text-black shadow-[0_10px_30px_rgba(255,255,255,0.1)]'
                                    }`}
                            >
                                {isAuthenticating ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Analyzing Handshake...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Establish Connection</span>
                                        <ArrowRight size={16} />
                                    </>
                                )}
                            </motion.button>
                        </form>

                        {/* System Specs Decoration */}
                        <div className="mt-10 pt-8 border-t border-white/5 grid grid-cols-3 gap-4">
                            {[
                                { icon: Server, label: 'Proxy', value: 'Live' },
                                { icon: Cpu, label: 'Engine', value: '3.0' },
                                { icon: Satellite, label: 'Uplink', value: '18ms' }
                            ].map((spec, i) => (
                                <div key={i} className="flex flex-col items-center gap-1.5 group">
                                    <spec.icon size={12} className="text-white/20 group-hover:text-tawa-gold transition-colors" />
                                    <span className="text-[8px] font-black uppercase text-white/20 tracking-[0.2em]">{spec.label}</span>
                                    <span className="text-[8px] font-black uppercase text-tawa-gold/50">{spec.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Edge Decorative Lines */}
                    <div className="absolute -top-[1px] left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-tawa-gold/40 to-transparent" />
                    <div className="absolute -bottom-[1px] left-20 right-20 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </motion.div>

                {/* Secure Footer Branding */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mt-10 flex flex-col items-center gap-4"
                >
                    <div className="flex items-center gap-6 w-full opacity-20 hover:opacity-40 transition-opacity duration-700">
                        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white" />
                        <span className="text-[9px] font-black uppercase tracking-[0.6em]">Authorized Access Only</span>
                        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white" />
                    </div>
                    <p className="text-[8px] font-bold text-white/10 uppercase tracking-widest text-center leading-loose">
                        Tanzania Wildlife Management Authority <br />
                        Digital Security Protocol &copy; {new Date().getFullYear()}
                    </p>
                </motion.div>
            </div>

            <style>{`
                .font-outfit { font-family: 'Outfit', sans-serif; }
                .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
                .text-tawa-gold { color: #C5A044; }
                .bg-tawa-gold { background-color: #C5A044; }
                .border-tawa-gold { border-color: #C5A044; }
            `}</style>
        </div>
    );
};

export default Login;
