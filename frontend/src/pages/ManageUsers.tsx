import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '@/api';
import { 
    Users, 
    UserPlus, 
    Shield, 
    ShieldCheck, 
    Lock, 
    Mail, 
    Trash2, 
    Power, 
    MoreVertical,
    Check,
    X,
    Search,
    ChevronRight,
    Loader2,
    CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';

const ManageUsers = () => {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState<any>(null); // 'create' or user object for edit
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'user',
        password: '',
        password_confirmation: '',
        permissions: [] as string[],
        zone_slug: ''
    });

    const permissionModules = [
        { id: 'manage_news', label: 'News & Events' },
        { id: 'manage_announcements', label: 'Announcements' },
        { id: 'manage_media', label: 'Media (Gallery)' },
        { id: 'manage_publications', label: 'Publications' },
        { id: 'manage_destinations', label: 'Destinations' },
        { id: 'manage_about', label: 'About Content' },
        { id: 'manage_users', label: 'User Management' },
        { id: 'manage_zone', label: 'Zone Management' },
    ];

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.getUsers();
            setUsers(res.data.users);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to synchronize user matrix');
            setLoading(false);
        }
    };

    const handleTogglePermission = (module: string) => {
        setFormData(prev => ({
            ...prev,
            permissions: prev.permissions.includes(module)
                ? prev.permissions.filter(p => p !== module)
                : [...prev.permissions, module]
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            if (showModal === 'create') {
                await api.createUser(formData);
                toast.success('New authorized user established');
            } else {
                await api.updateUser(showModal.id, formData);
                toast.success('User credentials updated successfully');
            }
            setShowModal(null);
            fetchUsers();
        } catch (error: any) {
            const msg = error.response?.data?.message || 'Handshake failed';
            toast.error(msg);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleToggleStatus = async (user: any) => {
        try {
            await api.toggleUserStatus(user.id);
            toast.success(`Access ${user.is_active ? 'revoked' : 'granted'} for ${user.name}`);
            fetchUsers();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Critical failure');
        }
    };

    const handleDelete = async (user: any) => {
        if (!confirm(`Permanently de-register ${user.name}? This action is irreversible.`)) return;
        try {
            await api.deleteUser(user.id);
            toast.success('User removed from system');
            fetchUsers();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Access denied');
        }
    };

    const openModal = (type: any) => {
        if (type === 'create') {
            setFormData({
                name: '',
                email: '',
                role: 'user',
                password: '',
                password_confirmation: '',
                permissions: [],
                zone_slug: ''
            });
        } else {
            setFormData({
                name: type.name,
                email: type.email,
                role: type.role,
                password: '',
                password_confirmation: '',
                permissions: type.permissions || [],
                zone_slug: type.zone_slug || ''
            });
        }
        setShowModal(type);
    };

    const filteredUsers = users.filter(u => 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-10 h-10 text-[#4B772E] animate-spin" />
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#1A2A1B]/40">Decrypting User Matrix...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FDFCF8] font-jakarta p-6 lg:p-12">
            <div className="max-w-7xl mx-auto">
                {{/* Header Section */}}
                <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-2 h-2 rounded-full bg-[#4B772E] animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B772E]">System Access Protocol</span>
                        </div>
                        <h1 className="text-5xl font-black text-[#0A1A0F] font-outfit tracking-tighter leading-none">
                            USER CONTROL <span className="text-[#C5A044]">MATRIX</span>
                        </h1>
                        <p className="mt-4 text-[#0A1A0F]/50 font-medium max-w-xl">
                            Manage centralized access rights, roles, and granular module permissions for the TAWA Digital Command Centre.
                        </p>
                    </div>

                    <button 
                        onClick={() => openModal('create')}
                        className="bg-[#0A1A0F] text-white px-8 py-5 rounded-[2rem] font-black uppercase text-[10px] tracking-[0.3em] flex items-center gap-4 hover:bg-[#4B772E] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-black/10"
                    >
                        <UserPlus size={18} />
                        Register Authorized Personnel
                    </button>
                </header>

                {{/* Search & Stats Bar */}}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
                    <div className="lg:col-span-2 relative">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#0A1A0F]/20" size={20} />
                        <input 
                            type="text" 
                            placeholder="Filter by name, email or identification..." 
                            className="w-full bg-white border border-[#0A1A0F]/5 rounded-[2rem] pl-16 pr-8 py-5 text-sm font-bold shadow-sm focus:ring-4 focus:ring-[#4B772E]/10 transition-all outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="bg-white rounded-[2rem] p-6 border border-[#0A1A0F]/5 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-black text-[#0A1A0F]/30 uppercase tracking-widest">Active Matrix</p>
                            <p className="text-2xl font-black text-[#4B772E] font-outfit">{users.filter(u => u.is_active).length}</p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-[#4B772E]/5 flex items-center justify-center text-[#4B772E]">
                            <ShieldCheck size={24} />
                        </div>
                    </div>
                    <div className="bg-white rounded-[2rem] p-6 border border-[#0A1A0F]/5 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-black text-[#0A1A0F]/30 uppercase tracking-widest">Administrator Nodes</p>
                            <p className="text-2xl font-black text-[#C5A044] font-outfit">{users.filter(u => u.role === 'admin').length}</p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-[#C5A044]/5 flex items-center justify-center text-[#C5A044]">
                            <Lock size={24} />
                        </div>
                    </div>
                </div>

                {{/* Users Grid */}}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredUsers.map((user, idx) => (
                            <motion.div
                                key={user.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                className="group bg-white rounded-[2.5rem] p-8 border border-[#0A1A0F]/5 shadow-lg shadow-black/[0.02] hover:shadow-2xl hover:shadow-[#4B772E]/10 hover:border-[#4B772E]/20 transition-all duration-500 relative overflow-hidden"
                            >
                                <div className={`absolute -right-6 -top-6 w-32 h-32 bg-gradient-to-br ${user.role === 'admin' ? 'from-[#C5A044] to-[#e6c16a]' : 'from-[#4B772E] to-[#6a9d45]'} opacity-[0.03] group-hover:opacity-[0.08] rounded-full transition-all duration-700 blur-2xl`}></div>

                                <div className="flex items-start justify-between mb-8">
                                    <div className="flex gap-4">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl border shadow-inner ${
                                            user.role === 'admin' 
                                            ? 'bg-[#C5A044]/10 text-[#C5A044] border-[#C5A044]/20' 
                                            : 'bg-[#4B772E]/10 text-[#4B772E] border-[#4B772E]/20'
                                        }`}>
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="font-black text-[#0A1A0F] text-lg font-outfit tracking-tight">{user.name}</h3>
                                            <p className="text-xs font-bold text-[#0A1A0F]/30">{user.email}</p>
                                        </div>
                                    </div>
                                    <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-wider border ${
                                        user.role === 'admin' 
                                        ? 'bg-[#C5A044]/10 text-[#C5A044] border-[#C5A044]/20' 
                                        : 'bg-[#0A1A0F]/5 text-[#0A1A0F]/40 border-transparent'
                                    }`}>
                                        {user.role}
                                    </span>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-[#0A1A0F]/20">
                                        <span>Status</span>
                                        <div className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${user.is_active ? 'bg-[#4B772E] shadow-[0_0_10px_rgba(75,119,46,0.6)]' : 'bg-red-400'}`} />
                                            <span className={user.is_active ? 'text-[#4B772E]' : 'text-red-400'}>
                                                {user.is_active ? 'Authorized' : 'Blacklisted'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-[#0A1A0F]/5">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-[#0A1A0F]/20 mb-3">Module Access</p>
                                        <div className="flex flex-wrap gap-2">
                                            {user.role === 'admin' ? (
                                                <span className="text-[9px] font-black uppercase tracking-widest bg-[#C5A044] text-white px-3 py-1 rounded-full shadow-lg shadow-[#C5A044]/20">Omni-Access Granted</span>
                                            ) : user.permissions?.length > 0 ? (
                                                user.permissions.map((p: string) => (
                                                    <span key={p} className="text-[8px] font-black uppercase bg-[#4B772E]/5 text-[#4B772E] px-2.5 py-1 rounded-lg border border-[#4B772E]/10">
                                                        {p.replace('manage_', '').replace('_', ' ')}
                                                    </span>
                                                ))
                                            ) : (
                                                <span className="text-[9px] font-black uppercase text-red-300 italic">No Access Assigned</span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 pt-6 border-t border-[#0A1A0F]/5">
                                    <button 
                                        onClick={() => openModal(user)}
                                        className="flex-1 py-3 px-4 bg-[#0A1A0F]/5 hover:bg-[#0A1A0F] hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                                    >
                                        Modify Access
                                    </button>
                                    <button 
                                        onClick={() => handleToggleStatus(user)}
                                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                                            user.is_active 
                                            ? 'bg-red-50 hover:bg-red-500 hover:text-white text-red-500' 
                                            : 'bg-[#4B772E]/5 hover:bg-[#4B772E] hover:text-white text-[#4B772E]'
                                        }`}
                                        title={user.is_active ? "Suspend Access" : "Restore Access"}
                                    >
                                        <Power size={18} />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(user)}
                                        className="w-12 h-12 rounded-xl bg-[#0A1A0F]/5 hover:bg-red-600 hover:text-white text-[#0A1A0F]/20 transition-all flex items-center justify-center"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {{/* User Modal */}}
                <AnimatePresence>
                    {showModal && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
                            <motion.div 
                                initial={{ opacity: 0 }} 
                                animate={{ opacity: 1 }} 
                                exit={{ opacity: 0 }}
                                onClick={() => setShowModal(null)}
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
                                        <h2 className="text-3xl font-black text-[#0A1A0F] font-outfit tracking-tight">
                                            {showModal === 'create' ? 'USER REGISTRATION' : 'ACCESS MODIFICATION'}
                                        </h2>
                                        <p className="text-xs font-bold text-[#0A1A0F]/30 uppercase tracking-widest mt-1">
                                            {showModal === 'create' ? 'ESTABLISHING NEW ACCESS NODE' : `UPDATING NODE: ${showModal.name}`}
                                        </p>
                                    </div>
                                    <button 
                                        onClick={() => setShowModal(null)}
                                        className="w-12 h-12 rounded-2xl bg-[#0A1A0F]/5 flex items-center justify-center text-[#0A1A0F]/30 hover:bg-red-500 hover:text-white transition-all"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                                    <form onSubmit={handleSubmit} className="space-y-10">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Personnel Full Name</label>
                                                <div className="relative">
                                                    <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-[#0A1A0F]/20" size={18} />
                                                    <input 
                                                        required
                                                        type="text" 
                                                        placeholder="e.g. Commissioner Kassim"
                                                        className="w-full bg-[#F8F9FA] border border-transparent rounded-2xl pl-14 pr-6 py-4 text-sm font-bold focus:bg-white focus:border-[#4B772E]/30 transition-all outline-none"
                                                        value={formData.name}
                                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Identification Email</label>
                                                <div className="relative">
                                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-[#0A1A0F]/20" size={18} />
                                                    <input 
                                                        required
                                                        type="email" 
                                                        placeholder="kassim@tawa.go.tz"
                                                        className="w-full bg-[#F8F9FA] border border-transparent rounded-2xl pl-14 pr-6 py-4 text-sm font-bold focus:bg-white focus:border-[#4B772E]/30 transition-all outline-none"
                                                        value={formData.email}
                                                        onChange={e => setFormData({...formData, email: e.target.value})}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Access Protocol (Role)</label>
                                            <div className="grid grid-cols-2 gap-4">
                                                <button 
                                                    type="button"
                                                    onClick={() => setFormData({...formData, role: 'user'})}
                                                    className={`p-6 rounded-3xl border-2 transition-all flex flex-col gap-2 ${
                                                        formData.role === 'user' 
                                                        ? 'border-[#4B772E] bg-[#4B772E]/5 shadow-lg shadow-[#4B772E]/10' 
                                                        : 'border-[#0A1A0F]/5 hover:border-[#4B772E]/30'
                                                    }`}
                                                >
                                                    <Shield size={24} className={formData.role === 'user' ? 'text-[#4B772E]' : 'text-[#0A1A0F]/20'} />
                                                    <div className="text-left">
                                                        <p className="font-black text-sm text-[#0A1A0F]">Staff Node</p>
                                                        <p className="text-[10px] font-bold text-[#0A1A0F]/40 uppercase tracking-widest">Restricted Operations</p>
                                                    </div>
                                                </button>
                                                <button 
                                                    type="button"
                                                    onClick={() => setFormData({...formData, role: 'admin'})}
                                                    className={`p-6 rounded-3xl border-2 transition-all flex flex-col gap-2 ${
                                                        formData.role === 'admin' 
                                                        ? 'border-[#C5A044] bg-[#C5A044]/5 shadow-lg shadow-[#C5A044]/10' 
                                                        : 'border-[#0A1A0F]/5 hover:border-[#C5A044]/30'
                                                    }`}
                                                >
                                                    <Lock size={24} className={formData.role === 'admin' ? 'text-[#C5A044]' : 'text-[#0A1A0F]/20'} />
                                                    <div className="text-left">
                                                        <p className="font-black text-sm text-[#0A1A0F]">Command Admin</p>
                                                        <p className="text-[10px] font-bold text-[#0A1A0F]/40 uppercase tracking-widest">Full System Control</p>
                                                    </div>
                                                </button>
                                            </div>
                                        </div>

                                        <AnimatePresence>
                                            {formData.role === 'user' && (
                                                <motion.div 
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="space-y-4 pt-6 border-t border-[#0A1A0F]/5"
                                                >
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Granular Module Permissions</label>
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                        {permissionModules.map(mod => (
                                                            <button 
                                                                key={mod.id}
                                                                type="button"
                                                                onClick={() => handleTogglePermission(mod.id)}
                                                                className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                                                                    formData.permissions.includes(mod.id)
                                                                    ? 'bg-[#4B772E] border-[#4B772E] text-white shadow-md'
                                                                    : 'bg-white border-[#0A1A0F]/5 text-[#0A1A0F]/50 hover:border-[#4B772E]/30'
                                                                }`}
                                                            >
                                                                <span className="text-xs font-bold">{mod.label}</span>
                                                                {formData.permissions.includes(mod.id) ? <CheckCircle2 size={16} /> : <ChevronRight size={14} className="opacity-40" />}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        <AnimatePresence>
                                            {formData.permissions.includes('manage_zone') && (
                                                <motion.div 
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="space-y-4 pt-6 border-t border-[#0A1A0F]/5"
                                                >
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Assign to Zone</label>
                                                    <select 
                                                        className="w-full bg-[#F8F9FA] border border-transparent rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white focus:border-[#4B772E]/30 transition-all outline-none"
                                                        value={formData.zone_slug}
                                                        onChange={e => setFormData({...formData, zone_slug: e.target.value})}
                                                    >
                                                        <option value="">-- No Specific Zone Assignment --</option>
                                                        <option value="northern">Northern Zone</option>
                                                        <option value="southern">Southern Zone</option>
                                                        <option value="eastern">Eastern Zone</option>
                                                        <option value="western">Western Zone</option>
                                                        <option value="lake">Lake Zone</option>
                                                        <option value="central">Central Zone</option>
                                                        <option value="southern-highlands">Southern Highlands Zone</option>
                                                        <option value="special">Special Zone (Dar es Salaam)</option>
                                                    </select>
                                                    <p className="text-[10px] text-[#0A1A0F]/40 ml-1 italic">When assigned to a zone, the user will be able to manage destinations belonging to this zone.</p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#0A1A0F]/5">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">
                                                    {showModal === 'create' ? 'Security Code (Password)' : 'Reset Access Code (Optional)'}
                                                </label>
                                                <input 
                                                    required={showModal === 'create'}
                                                    type="password" 
                                                    placeholder="Min. 8 characters"
                                                    className="w-full bg-[#F8F9FA] border border-transparent rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white focus:border-[#4B772E]/30 transition-all outline-none"
                                                    value={formData.password}
                                                    onChange={e => setFormData({...formData, password: e.target.value})}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0A1A0F]/40 ml-1">Confirm Protocol Code</label>
                                                <input 
                                                    required={showModal === 'create' || !!formData.password}
                                                    type="password" 
                                                    placeholder="Repeat code"
                                                    className="w-full bg-[#F8F9FA] border border-transparent rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white focus:border-[#4B772E]/30 transition-all outline-none"
                                                    value={formData.password_confirmation}
                                                    onChange={e => setFormData({...formData, password_confirmation: e.target.value})}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex gap-4 pt-10">
                                            <button 
                                                type="button" 
                                                onClick={() => setShowModal(null)}
                                                className="flex-1 py-5 rounded-3xl border border-[#0A1A0F]/10 text-[10px] font-black uppercase tracking-[0.3em] text-[#0A1A0F]/40 hover:bg-[#0A1A0F]/5 transition-all"
                                            >
                                                Abort Operation
                                            </button>
                                            <button 
                                                disabled={isSubmitting}
                                                type="submit"
                                                className="flex-[2] py-5 rounded-3xl bg-[#0A1A0F] text-white text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-[#4B772E] transition-all shadow-xl shadow-black/10"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                        <span>Syncing Matrix...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Check size={18} />
                                                        <span>Confirm Access Node</span>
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
                .font-outfit { font-family: 'Outfit', sans-serif; }
                .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
            `}</style>
        </div>
    );
};

export default ManageUsers;
