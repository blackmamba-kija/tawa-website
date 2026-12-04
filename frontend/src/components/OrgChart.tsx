import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const Node = ({ title, role, width = "w-64" }: { title: string, role?: string, width?: string }) => (
    <motion.div 
        whileHover={{ scale: 1.02 }}
        className={`flex flex-col border border-white/10 shadow-sm shrink-0 bg-card z-10 ${width}`}
    >
        <div className="bg-[#4a7231] text-white px-2 py-1.5 flex items-center justify-center text-center font-bold text-[10px] md:text-xs leading-none min-h-[44px]">
            {title}
        </div>
        {role && (
            <div className="bg-[#cba861] text-black px-2 py-1 flex items-center justify-center text-center font-bold text-[9px] md:text-[10px] leading-tight min-h-[32px] border-t border-white/10">
                {role}
            </div>
        )}
    </motion.div>
);

export const OrgChartModal = ({ 
    isOpen, 
    onClose, 
    imageUrl, 
    board = [], 
    management = [] 
}: { 
    isOpen: boolean; 
    onClose: () => void; 
    imageUrl?: string;
    board?: any[];
    management?: any[];
}) => {
    const [viewType, setViewType] = useState<'image' | 'interactive'>('interactive');

    // Default to interactive view even if image is present
    useEffect(() => {
        setViewType('interactive');
    }, [isOpen]);

    const chairperson = board?.find(m => m.is_chairperson)?.name || "BOARD OF DIRECTORS";
    const commissioner = management?.find(m => m.category === 'commissioner')?.name || "CONSERVATION COMMISSIONER";
    
    // Find Deputies
    const deputyConservation = management?.find(m => m.role?.toLowerCase().includes('conservation') && m.category === 'deputy')?.name || "DEPUTY COMMISSIONER";
    const deputyTourism = management?.find(m => m.role?.toLowerCase().includes('tourism') && m.category === 'deputy')?.name || "DEPUTY COMMISSIONER";
    const deputyCorporate = management?.find(m => m.role?.toLowerCase().includes('corporate') && m.category === 'deputy')?.name || "DEPUTY COMMISSIONER";

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/90 backdrop-blur-md p-4"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-[1400px] bg-background rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[95vh] border border-white/20"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-card shrink-0 shadow-lg z-50">
                            <div>
                                <h2 className="text-xl md:text-2xl font-black text-foreground font-montserrat uppercase tracking-tight">Organization Structure</h2>
                                <p className="text-xs font-bold text-foreground/40 mt-1 uppercase tracking-widest hidden md:block">Our hierarchical framework ensures efficient management across all conservation and administrative directorates.</p>
                            </div>
                             <button
                                onClick={onClose}
                                className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-full transition-all shadow-xl scale-125 flex items-center justify-center border-2 border-white/40 group active:scale-110"
                                aria-label="Close"
                            >
                                <X className="w-6 h-6 stroke-[4px] group-hover:rotate-90 transition-transform" />
                            </button>
                        </div>

                        {/* Chart Body */}
                        <div className="flex-grow overflow-auto bg-[#f1f5f9] custom-scrollbar">
                            {viewType === 'image' && imageUrl ? (
                                <div className="p-8 flex items-center justify-center min-h-[400px]">
                                    <img loading="lazy" decoding="async" 
                                        src={imageUrl} 
                                        alt="TAWA Official Organization Chart" 
                                        className="max-w-full h-auto rounded-xl shadow-lg border bg-white"
                                    />
                                </div>
                            ) : (
                                <div className="w-max mx-auto p-12 relative flex flex-col items-center select-none pb-32 mt-4 origin-top transition-transform duration-500 scale-[0.85] md:scale-[0.8]">
                                    {/* Top Tier */}
                                    <Node title="BOARD OF DIRECTORS" role={chairperson} width="w-[420px]" />
                                    <div className="w-px h-8 bg-slate-300"></div>
                                    <Node title="CONSERVATION COMMISSIONER" role={commissioner} width="w-[480px]" />
                                    
                                    <div className="w-px h-12 bg-slate-300"></div>
                                    
                                    {/* Middle Units */}
                                    <div className="relative flex justify-center w-[1100px]">
                                        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-slate-300 -translate-x-1/2 z-0"></div>
                                        
                                        <div className="flex justify-between w-full relative mt-4 mb-8 z-10">
                                            {/* Left Column Units */}
                                            <div className="flex flex-col space-y-8 items-end pr-14 pl-4 w-1/2">
                                                {[
                                                    { title: "PROCUREMENT MANAGEMENT UNIT", role: "SENIOR ASSISTANT COMMISSIONER" },
                                                    { title: "LEGAL SERVICES UNIT", role: "SENIOR ASSISTANT COMMISSIONER" },
                                                    { title: "ICT AND STATISTICS UNIT", role: "SENIOR ASSISTANT COMMISSIONER" },
                                                ].map(u => (
                                                    <div key={u.title} className="relative flex w-max">
                                                        <Node title={u.title} role={u.role} width="w-[300px]" />
                                                        <div className="w-14 h-px bg-slate-300 absolute top-[44px] -right-14"></div>
                                                    </div>
                                                ))}
                                            </div>
                                            {/* Right Column Units */}
                                            <div className="flex flex-col space-y-8 items-start pl-14 pr-4 w-1/2">
                                                {[
                                                    { title: "PUBLIC RELATIONS UNIT", role: "SENIOR ASSISTANT COMMISSIONER" },
                                                    { title: "INTERNAL AUDIT UNIT", role: "SENIOR ASSISTANT COMMISSIONER" },
                                                    { title: "INTELLIGENCE UNIT", role: "SENIOR ASSISTANT COMMISSIONER" },
                                                ].map(u => (
                                                    <div key={u.title} className="relative flex w-max">
                                                        <div className="w-14 h-px bg-slate-300 absolute top-[44px] -left-14"></div>
                                                        <Node title={u.title} role={u.role} width="w-[300px]" />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Gap connecting to horizontal line */}
                                    <div className="w-px h-12 bg-slate-300 relative"></div>

                                    {/* Branches Container Using Flex to prevent overlaps */}
                                    <div className="flex relative pt-12 w-max justify-center">
                                        {/* The horizontal connecting line */}
                                        <div className="absolute top-0 left-[200px] right-[200px] h-px bg-slate-300 z-0"></div>

                                        {/* Left Group (Conservation & Tourism) */}
                                        <div className="flex gap-12 w-[750px] justify-end pr-10 shrink-0 relative z-10">
                                            {/* Conservation Branch */}
                                            <div className="relative flex flex-col w-[340px] items-center">
                                                <div className="absolute -top-12 left-1/2 w-px h-12 bg-slate-300 -translate-x-1/2"></div>
                                                <div className="w-full flex-col flex pl-0 relative">
                                                    <div className="relative z-10 w-full flex justify-center">
                                                        <Node title="CONSERVATION SERVICES DIRECTORATE" role={deputyConservation} width="w-[340px]" />
                                                    </div>
                                                    <div className="ml-10 border-l border-slate-300 pt-8 flex flex-col space-y-[24px] relative z-0">
                                                        {[
                                                            "ANTI-POACHING OPERATIONS AND PROBLEMATIC ANIMAL CONTROL SECTION",
                                                            "INVESTIGATION SECTION",
                                                            "RESERVE AREAS MANAGEMENT & INFRASTRUCTURE SECTION",
                                                            "CONSERVATION, RESEARCH AND COMMUNITY OUTREACH SECTION"
                                                        ].map(t => (
                                                            <div key={t} className="flex items-center relative -left-px">
                                                                <div className="w-8 h-px bg-slate-200 relative -top-[16px]"></div>
                                                                <div className="relative -top-[16px]">
                                                                    <Node title={t} role="SENIOR ASSISTANT COMMISSIONER" width="w-[280px]" />
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Tourism Branch */}
                                            <div className="relative flex flex-col w-[300px] items-center">
                                                <div className="absolute -top-12 left-1/2 w-px h-12 bg-slate-300 -translate-x-1/2"></div>
                                                <div className="w-full flex-col flex pl-0 relative">
                                                    <div className="relative z-10 w-full flex justify-center">
                                                        <Node title="TOURISM AND BUSINESS SERVICES DIRECTORATE" role={deputyTourism} width="w-full" />
                                                    </div>
                                                    <div className="ml-10 border-l border-slate-300 pt-8 flex flex-col space-y-[24px] relative z-0">
                                                        {[
                                                            "TOURISM SERVICES SECTION",
                                                            "BUSINESS SERVICES SECTION"
                                                        ].map(t => (
                                                            <div key={t} className="flex items-center relative -left-px">
                                                                <div className="w-8 h-px bg-slate-200 relative -top-[16px]"></div>
                                                                <div className="relative -top-[16px]">
                                                                    <Node title={t} role="SENIOR ASSISTANT COMMISSIONER" width="w-[240px]" />
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Center (Zone Offices) */}
                                        <div className="relative flex flex-col w-[300px] items-center shrink-0 z-10">
                                            <div className="absolute -top-[52px] left-1/2 w-px h-[240px] bg-slate-300 -translate-x-1/2 z-0"></div>
                                            <div className="mt-[200px] bg-white relative z-10 p-1.5 rounded-lg border border-slate-200 shadow-sm">
                                                <Node title="ZONE OFFICES" role="SENIOR COMMISSIONER" width="w-[260px]" />
                                            </div>
                                        </div>

                                        {/* Right Group (Corporate) */}
                                        <div className="flex gap-12 w-[750px] justify-start pl-10 shrink-0 relative z-10">
                                            {/* Corporate Branch */}
                                            <div className="relative flex flex-col w-[340px] items-center">
                                                <div className="absolute -top-12 left-1/2 w-px h-12 bg-slate-300 -translate-x-1/2"></div>
                                                <div className="w-full flex-col flex items-end relative">
                                                    <div className="relative z-10 w-full flex justify-center">
                                                        <Node title="CORPORATE SERVICES DIRECTORATE" role={deputyCorporate} width="w-[340px]" />
                                                    </div>
                                                    <div className="mr-10 border-r border-slate-300 pt-8 flex flex-col space-y-[24px] relative z-0 items-end">
                                                        {[
                                                            "FINANCE AND ACCOUNTS SECTION",
                                                            "HUMAN RESOURCES MANAGEMENT AND ADMINISTRATION SECTION",
                                                            "PLANNING AND M & E SECTION"
                                                        ].map(t => (
                                                            <div key={t} className="flex items-center justify-end relative w-max -right-px">
                                                                <div className="relative -top-[16px]">
                                                                    <Node title={t} role="SENIOR ASSISTANT COMMISSIONER" width="w-[280px]" />
                                                                </div>
                                                                <div className="w-8 h-px bg-slate-200 relative shrink-0 -top-[16px]"></div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
