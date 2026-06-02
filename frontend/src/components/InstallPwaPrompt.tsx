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
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:w-[400px] z-[9999]"
            >
                <div className="bg-background/95 backdrop-blur-xl border border-safari-gold/30 rounded-[2.5rem] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] ring-1 ring-white/10 overflow-hidden relative group">
                    {/* Background decoration */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-safari-green/20 rounded-full blur-3xl opacity-50 group-hover:bg-safari-gold/20 transition-colors duration-500" />
                    
                    <button 
                        onClick={handleDismiss}
                        className="absolute top-4 right-4 p-2 hover:bg-white/5 rounded-full text-muted-foreground transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>

                    <div className="flex gap-5 relative z-10">
                        <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-safari-green to-primary flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-500">
                            <Smartphone className="w-8 h-8 text-white" />
                        </div>
                        
                        <div className="flex-1 pt-1">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-safari-gold">Safari Explorer App</span>
                                <div className="h-px flex-1 bg-safari-gold/20" />
                            </div>
                            <h4 className="text-lg font-black text-foreground uppercase tracking-tight leading-none mb-2">
                                Install Official App
                            </h4>
                            <p className="text-xs text-muted-foreground font-medium leading-relaxed mb-4">
                                Experience Tanzania's wilderness offline with fast access and real-time alerts.
                            </p>

                            <div className="flex gap-3">
                                <button
                                    onClick={handleInstall}
                                    className="px-6 py-2.5 bg-safari-green text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-safari-green/90 transition-all shadow-lg shadow-safari-green/20 flex items-center gap-2"
                                >
                                    <Download className="w-3 h-3" /> Install Now
                                </button>
                                <button
                                    onClick={handleDismiss}
                                    className="px-4 py-2.5 border border-border bg-transparent text-muted-foreground text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-muted/30 transition-all"
                                >
                                    Maybe Later
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2 text-[9px] text-muted-foreground font-bold uppercase tracking-wider px-1">
                        <CheckCircle2 className="w-3 h-3 text-safari-gold" />
                        No App Store Needed • 2.4MB Light Version
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default InstallPwaPrompt;
