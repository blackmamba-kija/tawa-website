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
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.95 }}
                transition={{ type: "spring", damping: 28, stiffness: 350 }}
                className="fixed bottom-6 left-4 right-4 md:left-auto md:right-8 md:w-[420px] z-[99999]"
            >
                {/* 100% Solid Opaque Card - No transparency or backdrop bleed */}
                <div className="bg-[#0B1E0D] border-2 border-safari-gold/30 rounded-3xl p-6 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.9)] relative overflow-hidden text-white">
                    {/* Top gold accent line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-safari-gold to-transparent" />

                    {/* Dismiss Close Button */}
                    <button 
                        onClick={handleDismiss}
                        className="absolute top-4 right-4 p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200 active:scale-90 z-20 cursor-pointer"
                        aria-label="Dismiss prompt"
                    >
                        <X className="w-4 h-4" />
                    </button>

                    <div className="flex gap-4 items-start relative z-10">
                        {/* App Icon Container - Solid */}
                        <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#051007] border border-safari-gold/30 flex items-center justify-center shadow-lg p-2">
                            <img loading="lazy" decoding="async" 
                                src="/tawa_logo_transparent.png" 
                                alt="TAWA Logo" 
                                className="w-full h-full object-contain filter drop-shadow" 
                            />
                        </div>
                        
                        <div className="flex-1 pr-6">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="inline-block px-2 py-0.5 rounded-full bg-safari-gold/15 text-safari-gold text-[9px] font-black uppercase tracking-wider border border-safari-gold/30">
                                    TAWA Official App
                                </span>
                            </div>
                            <h4 className="text-base font-extrabold text-white tracking-tight leading-snug mb-1">
                                TAWA & Tourism Explore
                            </h4>
                            <p className="text-[12px] text-gray-300 font-normal leading-relaxed mb-4">
                                Download the official TAWA app to access game reserve information, interactive maps, tariffs, and visit guides even when offline.
                            </p>

                            <div className="flex flex-wrap gap-2.5">
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={handleInstall}
                                    className="px-4 py-2.5 bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA771C] text-[#0A1A0C] text-[11px] font-black uppercase tracking-wider rounded-xl shadow-md flex items-center gap-2 cursor-pointer hover:brightness-110 transition-all"
                                >
                                    <Download className="w-3.5 h-3.5 stroke-[3px]" /> Install App
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={handleDismiss}
                                    className="px-3.5 py-2.5 border border-white/20 bg-[#142A17] text-white/90 text-[11px] font-bold uppercase tracking-wider rounded-xl hover:bg-[#1A381F] transition-all cursor-pointer"
                                >
                                    Maybe Later
                                </motion.button>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Features Line */}
                    <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                        <div className="flex items-center gap-1.5 text-gray-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-safari-gold shrink-0" />
                            <span>No Store Needed</span>
                        </div>
                        <span className="text-white/20">•</span>
                        <div className="flex items-center gap-1.5 text-gray-300">
                            <Smartphone className="w-3.5 h-3.5 text-safari-gold shrink-0" />
                            <span>Works Offline</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default InstallPwaPrompt;
