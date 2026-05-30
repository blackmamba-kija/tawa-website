import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api, getFileUrl } from '@/api';
import { 
    FileText, 
    Plus, 
    Search, 
    Trash2, 
    Download, 
    Eye, 
    Upload, 
    Loader2, 
    X, 
    ChevronRight, 
    Calendar,
    BookOpen,
    ArrowLeft
} from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const categories = [
    "Regulations",
    "Newsletter",
    "Brochures",
    "Research Publications",
    "Statistical Reports",
    "Financial Reports",
    "Other Publications",
];

const ManagePublications = () => {
    const [publications, setPublications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Regulations',
        year: new Date().getFullYear().toString(),
        file: null as File | null,
    });

    useEffect(() => {
        fetchPublications();
    }, []);

    const fetchPublications = async () => {
        try {
            const res = await api.getPublications();
            setPublications(res.data || []);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to synchronize resource library');
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.file) {
            toast.error('Document file is required for registration');
            return;
        }

        setIsSubmitting(true);
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('category', formData.category);
        data.append('year', formData.year);
        data.append('file', formData.file);

        try {
            await api.createPublication(data);
            toast.success('Resource successfully indexed in library');
            setShowModal(false);
            setFormData({
                title: '',
                description: '',
                category: 'Regulations',
                year: new Date().getFullYear().toString(),
                file: null,
            });
            fetchPublications();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Handshake failed during indexing');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Permanently decommission this document? This action is irreversible.')) return;
        try {
            await api.deletePublication(id);
            toast.success('Document purged from system');
            fetchPublications();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Access denied for purge operation');
        }
    };

    const filtered = publications.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-10 h-10 text-[#4B772E] animate-spin" />
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#1A2A1B]/40">Scanning Resource Vault...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FDFCF8] font-jakarta p-6 lg:p-12 pb-32">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <Link to="/cms/dashboard" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#4B772E] mb-4 hover:translate-x-[-4px] transition-transform">
                            <ArrowLeft size={14} /> Back to Command Centre
                        </Link>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#C5A044] animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C5A044]">Intel Asset Management</span>
                        </div>
                        <h1 className="text-5xl font-black text-[#0A1A0F] font-outfit tracking-tighter leading-none">
                            RESOURCES <span className="text-[#4B772E]">HUB</span>
                        </h1>
                        <p className="mt-4 text-[#0A1A0F]/50 font-medium max-w-xl">
                            Deploy, manage, and audit official TAWA publications, regulations, and research reports in the centralized digital vault.
                        </p>
                    </div>

                    <button 
                        onClick={() => setShowModal(true)}
                        className="bg-[#0A1A0F] text-white px-8 py-5 rounded-[2rem] font-black uppercase text-[10px] tracking-[0.3em] flex items-center gap-4 hover:bg-[#C5A044] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-black/10"
                    >
                        <Plus size={18} />
                        Index New Publication
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
                    <div className="lg:col-span-2 relative">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#0A1A0F]/20" size={20} />
                        <input 
                            type="text" 
                            placeholder="Filter vault by title, category or keyword..." 
                            className="w-full bg-white border border-[#0A1A0F]/5 rounded-[2rem] pl-16 pr-8 py-5 text-sm font-bold shadow-sm focus:ring-4 focus:ring-[#C5A044]/10 transition-all outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="bg-white rounded-[2rem] p-6 border border-[#0A1A0F]/5 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-black text-[#0A1A0F]/30 uppercase tracking-widest">Total Assets</p>
                            <p className="text-2xl font-black text-[#4B772E] font-outfit">{publications.length}</p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-[#4B772E]/5 flex items-center justify-center text-[#4B772E]">
                            <FileText size={24} />
                        </div>
                    </div>
                    <div className="bg-white rounded-[2rem] p-6 border border-[#0A1A0F]/5 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-black text-[#0A1A0F]/30 uppercase tracking-widest">New Uploads</p>
                            <p className="text-2xl font-black text-[#C5A044] font-outfit">{publications.filter(p => new Date(p.created_at).getFullYear() === new Date().getFullYear()).length}</p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-[#C5A044]/5 flex items-center justify-center text-[#C5A044]">
                            <Calendar size={24} />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((pub, idx) => (
                            <motion.div
                                key={pub.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                className="group bg-white rounded-[2.5rem] p-8 border border-[#0A1A0F]/5 shadow-lg shadow-black/[0.02] hover:shadow-2xl hover:shadow-[#C5A044]/10 transition-all duration-500 relative overflow-hidden flex flex-col h-full"
                            >
                                <div className="flex items-start justify-between mb-8">
                                    <div className="flex gap-4">
                                        <div className="w-14 h-18 bg-[#0A1A0F]/5 rounded-xl flex items-center justify-center text-[#0A1A0F]/20 group-hover:bg-[#C5A044]/10 group-hover:text-[#C5A044] transition-all">
                                            <FileText size={28} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-black text-[#0A1A0F] text-lg font-outfit tracking-tight leading-tight truncate px-1">{pub.title}</h3>
                                            <span className="text-[9px] font-black uppercase tracking-widest text-[#C5A044] bg-[#C5A044]/5 px-3 py-1 rounded-full">{pub.category}</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-[#0A1A0F]/50 text-sm font-medium leading-relaxed mb-8 line-clamp-3">
                                    {pub.description}
                                </p>

                                <div className="mt-auto pt-6 border-t border-[#0A1A0F]/5 space-y-6">
                                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-[#0A1A0F]/20">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={12} />
                                            <span>Year: {pub.year}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Download size={12} />
                                            <span>{pub.downloads || 0} Downloads</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <a 
                                            href={pub.file_path} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="flex-1 py-3 px-4 bg-[#0A1A0F]/5 hover:bg-[#0A1A0F] hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                                        >
                                            <Eye size={14} /> View
                                        </a>
                                        <button 
                                            onClick={() => handleDelete(pub.id)}
                                            className="w-12 h-12 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-[#0A1A0F]/10">
                        <div className="w-20 h-20 bg-[#0A1A0F]/5 rounded-full flex items-center justify-center mx-auto mb-6 text-[#0A1A0F]/20">
                            <BookOpen size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-[#0A1A0F] font-outfit mb-2">The Vault is Silent</h3>
                        <p className="text-[#0A1A0F]/40 font-medium">No publications match your current filter parameters.</p>
                    </div>
                )}

                <AnimatePresence>
                    {showModal && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
                            <motion.div 
                                initial={{ opacity: 0 }} 
                                animate={{ opacity: 1 }} 
                                exit={{ opacity: 0 }}
                                onClick={() => setShowModal(false)}
                                className="absolute inset-0 bg-black/80 backdrop-blur-md"
                            />
                            
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                                className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-full"
                            >
                                <div className="p-10 border-b border-[#0A1A0F]/5 flex items-center justify-between">
                                    <div>
                                        <h2 className="text-3xl font-black text-[#0A1A0F] font-outfit tracking-tight">INDEX PUBLICATION</h2>
                                        <p className="text-xs font-bold text-[#0A1A0F]/30 uppercase tracking-widest mt-1">Registering new asset to digital archive</p>
                                    </div>
                                    <button 
                                        onClick={() => setShowModal(false)}
                                        className="w-12 h-12 rounded-2xl bg-[#0A1A0F]/5 flex items-center justify-center text-[#0A1A0F]/30 hover:bg-red-500 hover:text-white transition-all"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                                    <form onSubmit={handleSubmit} className="space-y-8">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Document Title</label>
                                            <input 
                                                required
                                                type="text" 
                                                placeholder="e.g. Wildlife Conservation Act 2025 Edition"
                                                className="w-full bg-[#F8F9FA] border border-transparent rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white focus:border-[#C5A044]/30 transition-all outline-none"
                                                value={formData.title}
                                                onChange={e => setFormData({...formData, title: e.target.value})}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Category</label>
                                                <select 
                                                    className="w-full bg-[#F8F9FA] border border-transparent rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white focus:border-[#C5A044]/30 transition-all outline-none appearance-none"
                                                    value={formData.category}
                                                    onChange={e => setFormData({...formData, category: e.target.value})}
                                                >
                                                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Release Year</label>
                                                <input 
                                                    required
                                                    type="number" 
                                                    className="w-full bg-[#F8F9FA] border border-transparent rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white focus:border-[#C5A044]/30 transition-all outline-none"
                                                    value={formData.year}
                                                    onChange={e => setFormData({...formData, year: e.target.value})}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Short Description / Abstract</label>
                                            <textarea 
                                                required
                                                rows={4}
                                                placeholder="Summarize the key information contained in this document..."
                                                className="w-full bg-[#F8F9FA] border border-transparent rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white focus:border-[#C5A044]/30 transition-all outline-none resize-none"
                                                value={formData.description}
                                                onChange={e => setFormData({...formData, description: e.target.value})}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Source Document (PDF)</label>
                                            <div className="relative group/upload">
                                                <input 
                                                    required
                                                    type="file" 
                                                    accept=".pdf"
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                    onChange={e => setFormData({...formData, file: e.target.files?.[0] || null})}
                                                />
                                                <div className={`w-full py-10 rounded-[2rem] border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all ${formData.file ? 'bg-[#4B772E]/5 border-[#4B772E]/30' : 'bg-[#F8F9FA] border-[#0A1A0F]/10 group-hover/upload:border-[#C5A044]/30 group-hover/upload:bg-[#C5A044]/5'}`}>
                                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${formData.file ? 'bg-[#4B772E] text-white' : 'bg-[#0A1A0F]/5 text-[#0A1A0F]/20'}`}>
                                                        <Upload size={20} />
                                                    </div>
                                                    <p className="text-xs font-bold text-[#0A1A0F]/50">
                                                        {formData.file ? formData.file.name : 'Drop PDF here or click to browse'}
                                                    </p>
                                                    {formData.file && <span className="text-[8px] font-black uppercase text-[#4B772E]">Ready for index</span>}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-4 pt-10">
                                            <button 
                                                type="button" 
                                                onClick={() => setShowModal(false)}
                                                className="flex-1 py-5 rounded-3xl border border-[#0A1A0F]/10 text-[10px] font-black uppercase tracking-[0.3em] text-[#0A1A0F]/40 hover:bg-[#0A1A0F]/5 transition-all"
                                            >
                                                Abort Operation
                                            </button>
                                            <button 
                                                disabled={isSubmitting}
                                                type="submit"
                                                className="flex-[2] py-5 rounded-3xl bg-[#0A1A0F] text-white text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-[#C5A044] transition-all shadow-xl shadow-black/10"
                                            >
                                                {isSubmitting ? (
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                ) : (
                                                    <>
                                                        <Upload size={18} />
                                                        <span>Commit to Archive</span>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
            
            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.05); border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default ManagePublications;
