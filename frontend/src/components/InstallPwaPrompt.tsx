import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X, Smartphone, CheckCircle2 } from "lucide-react";

const InstallPwaPrompt = () => {
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [isInstalled, setIsInstalled] = useState(false);

    useEffect(() => {
        // 1. Check if already installed
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches 
            || (window.navigator as any).standalone 
            || localStorage.getItem('pwa-installed') === 'true';
        
        if (isStandalone) {
            setIsInstalled(true);
            return;
        }

        // 2. Listen for install prompt
        const handler = (e: any) => {
            e.preventDefault();
            setDeferredPrompt(e);
            
            // 3. 2-Minute Delay before showing (120,000 ms)
            const timer = setTimeout(() => {
                // Only show if not already dismissed in this session
                if (!sessionStorage.getItem('pwa-prompt-dismissed')) {
                    setIsVisible(true);
                }
            }, 120000);

            return () => clearTimeout(timer);
        };

        window.addEventListener('beforeinstallprompt', handler);
        
        // Listen for internal installation completion
        window.addEventListener('appinstalled', () => {
            setDeferredPrompt(null);
            setIsVisible(false);
            setIsInstalled(true);
            localStorage.setItem('pwa-installed', 'true');
        });

        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, []);

    const handleInstall = async () => {
        if (!deferredPrompt) return;
        
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        
        if (outcome === 'accepted') {
            setIsInstalled(true);
            localStorage.setItem('pwa-installed', 'true');
        }
        
        setDeferredPrompt(null);
        setIsVisible(false);
    };

    const handleDismiss = () => {
        setIsVisible(false);
        sessionStorage.setItem('pwa-prompt-dismissed', 'true');
    };

    if (isInstalled || !isVisible) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:w-[410px] z-[9999]"
            >
                <div className="bg-gradient-to-br from-[#172E15]/98 via-[#0E1F0D]/98 to-[#071007]/96 backdrop-blur-xl border border-white/10 dark:border-white/5 rounded-[2rem] p-6 shadow-[0_32px_128px_rgba(0,0,0,0.6)] overflow-hidden relative group">
                    {/* Background decorations - dynamic shifting glow */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-safari-gold/10 rounded-full blur-3xl opacity-60 group-hover:bg-safari-green/20 transition-all duration-700" />
                    <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-safari-green/10 rounded-full blur-3xl opacity-60 group-hover:bg-safari-gold/20 transition-all duration-700" />

                    <button 
                        onClick={handleDismiss}
                        className="absolute top-4 right-4 p-2 text-white/40 hover:text-white/80 hover:bg-white/5 rounded-full transition-all duration-300 active:scale-90"
                        aria-label="Dismiss prompt"
                    >
                        <X className="w-4 h-4" />
                    </button>

                    <div className="flex gap-5 relative z-10">
                        {/* App Icon Container with dynamic animation */}
                        <motion.div 
                            whileHover={{ rotate: [0, -6, 6, -3, 3, 0] }}
                            transition={{ duration: 0.5 }}
                            className="w-16 h-16 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner overflow-hidden p-2.5 transform transition-transform duration-500"
                        >
                            <img src="/tawa_logo_transparent.png" alt="TAWA Logo" className="w-full h-full object-contain filter drop-shadow-md" />
                        </motion.div>
                        
                        <div className="flex-1 pt-0.5">
                            <div className="flex items-center gap-2 mb-1.5">
                                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-safari-gold">TAWA OFFICIAL APP</span>
                                <div className="h-[1px] flex-1 bg-white/10" />
                            </div>
                            <h4 className="text-lg font-extrabold text-white tracking-tight leading-snug mb-2">
                                TAWA & TOURISM EXPLORE
                            </h4>
                            <p className="text-[11.5px] text-white/70 font-medium leading-relaxed mb-4">
                                Experience Tanzania's premier game reserves, destination maps, and alerts directly on your device. Works offline.
                            </p>

                            <div className="flex gap-3">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleInstall}
                                    className="px-5 py-2.5 gold-gradient text-black text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-safari-gold/10 flex items-center gap-2 cursor-pointer hover:brightness-115 transition-all"
                                >
                                    <Download className="w-3.5 h-3.5 stroke-[3px]" /> Install App
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleDismiss}
                                    className="px-4 py-2.5 border border-white/10 bg-white/5 text-white/80 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all cursor-pointer"
                                >
                                    Maybe Later
                                </motion.button>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Features Line */}
                    <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[9px] text-white/50 font-bold uppercase tracking-wider">
                        <div className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-safari-gold" />
                            <span>No App Store Required</span>
                        </div>
                        <span className="text-white/20">•</span>
                        <div className="flex items-center gap-1.5">
                            <Smartphone className="w-3.5 h-3.5 text-safari-gold" />
                            <span>2.4MB Light Version</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default InstallPwaPrompt;
