import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { MoveLeft, Compass } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const NotFound = () => {
    const location = useLocation();

    useEffect(() => {
        console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    }, [location.pathname]);

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />
            
            <div className="flex-1 flex items-center justify-center relative overflow-hidden px-4 md:px-0">
                {/* Background Glare */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-safari-green/10 blur-[150px] rounded-full pointer-events-none" />
                
                <div className="relative z-10 text-center">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="mb-8 relative inline-block"
                    >
                        <div className="text-[12rem] md:text-[18rem] font-black text-safari-green/20 leading-none select-none">
                            404
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Compass className="w-24 h-24 md:w-32 md:h-32 text-safari-gold animate-spin-slow" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat mb-4">
                            Expedition Off-Course
                        </h2>
                        <p className="text-muted-foreground text-lg md:text-xl max-w-lg mx-auto mb-10 leading-relaxed font-medium">
                            It seems you've wandered into uncharted territory. The trail you're looking for doesn't exist or has been relocated.
                        </p>

                        <Link
                            to="/"
                            className="inline-flex items-center gap-3 px-10 py-5 bg-safari-green text-white rounded-2xl font-bold uppercase tracking-[0.2em] text-xs hover:scale-105 transition-all shadow-2xl shadow-safari-green/20 active:scale-95 group"
                        >
                            <MoveLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            Return to Base Camp
                        </Link>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default NotFound;
