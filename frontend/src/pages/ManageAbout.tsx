import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { api } from '@/api';
import { 
    History, 
    Target, 
    Shield, 
    Scale, 
    Users, 
    Network, 
    Save, 
    Plus, 
    Trash2,
    X,
    Image as ImageIcon
} from 'lucide-react';
import { toast } from 'sonner';

const ManageAbout = () => {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [data, setData] = useState<any>(null);
    const [activeTab, setActiveTab] = useState('content');

    const [showMemberModal, setShowMemberModal] = useState<any>(null); // 'board' or 'management'
    const [newMember, setNewMember] = useState({ name: '', role: '', category: 'deputy', is_chairperson: false, is_secretary: false, image: null as File | null });

    useEffect(() => {
        fetchAboutData();
    }, []);

    const fetchAboutData = async () => {
        try {
            const res = await api.getAboutPage();
            setData(res.data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to load about page data');
            setLoading(false);
        }
    };

    const handleUpdateContent = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const formData = new FormData(e.target as HTMLFormElement);
            await api.updateAboutPage(formData);
            toast.success('Narratives synchronized successfully');
            fetchAboutData();
        } catch (error) {
            toast.error('Failed to synchronize narratives');
        } finally {
            setSaving(false);
        }
    };

    const handleAddMember = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const formData = new FormData();
            formData.append('name', newMember.name);
            formData.append('role', newMember.role);
            if (newMember.image) formData.append('image', newMember.image);
            
            if (showMemberModal === 'board') {
                formData.append('is_chairperson', newMember.is_chairperson ? '1' : '0');
                formData.append('is_secretary', newMember.is_secretary ? '1' : '0');
                await api.addBoardMember(formData);
            } else {
                formData.append('category', newMember.category);
                await api.addManagementMember(formData);
            }
            
            toast.success('Member added successfully');
            setShowMemberModal(null);
            setNewMember({ name: '', role: '', category: 'deputy', is_chairperson: false, is_secretary: false, image: null });
            fetchAboutData();
        } catch (error) {
            toast.error('Failed to add member');
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteBoardMember = async (id: number) => {
        if (!confirm('Are you sure you want to remove this board member?')) return;
        try {
            await api.deleteBoardMember(id);
            toast.success('Member removed');
            fetchAboutData();
        } catch (error) {
            toast.error('Failed to remove member');
        }
    };

    const handleDeleteManagementMember = async (id: number) => {
        if (!confirm('Are you sure you want to remove this team member?')) return;
        try {
            await api.deleteManagementMember(id);
            toast.success('Member removed');
            fetchAboutData();
        } catch (error) {
            toast.error('Failed to remove member');
        }
    };

    const handleOrgStructureUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.[0]) return;
        setSaving(true);
        try {
            const formData = new FormData();
            formData.append('org_structure_image', e.target.files[0]);
            await api.updateAboutPage(formData);
            toast.success('Organization structure updated');
            fetchAboutData();
        } catch (error) {
            toast.error('Failed to upload image');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading Content Management...</div>;

    const content = data?.content || {};

    return (
        <div className="min-h-screen bg-[#F8FAF5] p-6 lg:p-10">
            <div className="max-w-6xl mx-auto">
                <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-[#1A2A1B] tracking-tight">Manage About Us</h1>
                        <p className="text-[#4B772E] font-medium">Control the historical and structural narrative of TAWA</p>
                    </div>
                </header>

                <div className="flex flex-wrap gap-2 mb-8 bg-white/50 p-1.5 rounded-2xl border border-[#4B772E]/10 w-fit">
                    {[
                        { id: 'content', label: 'Core Narratives', icon: History },
                        { id: 'board', label: 'Board of Directors', icon: Users },
                        { id: 'management', label: 'Management', icon: Shield },
                        { id: 'structure', label: 'Org Structure', icon: Network },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                                activeTab === tab.id 
                                ? 'bg-[#4B772E] text-white shadow-lg' 
                                : 'text-[#4B772E] hover:bg-white'
                            }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl border border-[#4B772E]/10 overflow-hidden"
                >
                    {activeTab === 'content' && (
                        <form 
                            key={data?.content?.updated_at} 
                            onSubmit={handleUpdateContent} 
                            className="p-8 space-y-8"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="flex items-center gap-2 text-sm font-black text-[#1A2A1B] uppercase tracking-wider">
                                        <History className="w-4 h-4 text-[#4B772E]" /> Our History
                                    </label>
                                    <textarea 
                                        name="history_text"
                                        defaultValue={content.history_text}
                                        className="w-full h-40 bg-[#F8FAF5] border-none rounded-2xl p-4 text-[#1A2A1B] focus:ring-2 focus:ring-[#4B772E]/20 transition-all font-medium"
                                        placeholder="Enter the history of TAWA..."
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="flex items-center gap-2 text-sm font-black text-[#1A2A1B] uppercase tracking-wider">
                                        <Target className="w-4 h-4 text-[#4B772E]" /> Vision & Mission
                                    </label>
                                    <textarea 
                                        name="vision_text"
                                        defaultValue={content.vision_text}
                                        className="w-full h-16 bg-[#F8FAF5] border-none rounded-2xl p-4 text-[#1A2A1B] focus:ring-2 focus:ring-[#4B772E]/20 transition-all font-medium mb-4"
                                        placeholder="Vision Statement..."
                                    />
                                    <textarea 
                                        name="mission_text"
                                        defaultValue={content.mission_text}
                                        className="w-full h-16 bg-[#F8FAF5] border-none rounded-2xl p-4 text-[#1A2A1B] focus:ring-2 focus:ring-[#4B772E]/20 transition-all font-medium"
                                        placeholder="Mission Statement..."
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <label className="flex items-center gap-2 text-sm font-black text-[#1A2A1B] uppercase tracking-wider">
                                        <Shield className="w-4 h-4 text-[#4B772E]" /> Core Values
                                    </label>
                                    <textarea 
                                        name="core_values"
                                        defaultValue={content.core_values}
                                        className="w-full h-32 bg-[#F8FAF5] border-none rounded-2xl p-4 text-[#1A2A1B] focus:ring-2 focus:ring-[#4B772E]/20 transition-all font-medium"
                                        placeholder="Integrity, Professionalism, etc. (Separate by new line)"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="flex items-center gap-2 text-sm font-black text-[#1A2A1B] uppercase tracking-wider">
                                        <Scale className="w-4 h-4 text-[#4B772E]" /> Mandate
                                    </label>
                                    <textarea 
                                        name="mandate"
                                        defaultValue={content.mandate}
                                        className="w-full h-32 bg-[#F8FAF5] border-none rounded-2xl p-4 text-[#1A2A1B] focus:ring-2 focus:ring-[#4B772E]/20 transition-all font-medium"
                                        placeholder="Legal and operational mandate..."
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="bg-[#4B772E] text-white px-8 py-3 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-[#1A2A1B] transition-all disabled:opacity-50"
                                >
                                    <Save className="w-5 h-5" />
                                    {saving ? 'Synchronizing...' : 'Save Narratives'}
                                </button>
                            </div>
                        </form>
                    )}

                    {activeTab === 'board' && (
                        <div className="p-8">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-black text-[#1A2A1B]">Board Members</h3>
                                <button 
                                    onClick={() => setShowMemberModal('board')}
                                    className="bg-[#C5A044] text-white px-5 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-[#a68636] transition-all"
                                >
                                    <Plus className="w-4 h-4" /> Add Member
                                </button>
                            </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {data?.board?.map((member: any) => (
                                    <div key={member.id} className="bg-[#F8FAF5] p-5 rounded-2xl border border-[#4B772E]/5 group relative transition-all hover:bg-white hover:shadow-lg">
                                        <div className="w-full aspect-square bg-[#1A2A1B]/5 rounded-xl mb-4 overflow-hidden">
                                            {member.image_path ? (
                                                <img loading="lazy" decoding="async" src={member.image_path} alt={member.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-[#4B772E]/20"><Users className="w-12 h-12" /></div>
                                            )}
                                        </div>
                                        <h4 className="font-black text-[#1A2A1B]">{member.name}</h4>
                                        <p className="text-[#4B772E] text-sm font-bold">{member.role}</p>
                                        <div className="flex gap-1 mt-2">
                                            {member.is_chairperson && <span className="text-[8px] font-black uppercase bg-[#C5A044]/10 text-[#a68636] px-2 py-0.5 rounded-full border border-[#C5A044]/20">Chair</span>}
                                            {member.is_secretary && <span className="text-[8px] font-black uppercase bg-[#4B772E]/10 text-[#4B772E] px-2 py-0.5 rounded-full border border-[#4B772E]/20">Secretary</span>}
                                        </div>
                                        <button 
                                            onClick={() => handleDeleteBoardMember(member.id)}
                                            className="absolute top-4 right-4 bg-red-100 text-red-600 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 hover:text-white"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'management' && (
                         <div className="p-8">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-black text-[#1A2A1B]">Management Team</h3>
                                <button 
                                    onClick={() => setShowMemberModal('management')}
                                    className="bg-[#C5A044] text-white px-5 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-[#a68636] transition-all"
                                >
                                    <Plus className="w-4 h-4" /> Add Team Member
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {data?.management?.map((member: any) => (
                                    <div key={member.id} className="bg-[#F8FAF5] p-5 rounded-2xl border border-[#4B772E]/5 group relative transition-all hover:bg-white hover:shadow-lg">
                                        <div className="w-full aspect-video bg-[#1A2A1B]/5 rounded-xl mb-4 overflow-hidden">
                                            {member.image_path ? (
                                                <img loading="lazy" decoding="async" src={member.image_path} alt={member.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-[#4B772E]/20"><Users className="w-8 h-8" /></div>
                                            )}
                                        </div>
                                        <h4 className="font-black text-[#1A2A1B]">{member.name}</h4>
                                        <p className="text-[#4B772E] text-sm font-bold">{member.role}</p>
                                        <span className="inline-block mt-2 px-3 py-1 bg-white border border-[#4B772E]/10 rounded-full text-[10px] font-black uppercase text-[#4B772E]">
                                            {member.category}
                                        </span>
                                        <button 
                                            onClick={() => handleDeleteManagementMember(member.id)}
                                            className="absolute top-4 right-4 bg-red-100 text-red-600 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 hover:text-white"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'structure' && (
                        <div className="p-8 space-y-8 text-center">
                            <div className="mx-auto w-full max-w-2xl bg-[#F8FAF5] border-2 border-dashed border-[#4B772E]/20 rounded-3xl p-10 flex flex-col items-center justify-center transition-all hover:bg-white hover:border-[#4B772E]/40 group">
                                {content.org_structure_image ? (
                                    <div className="w-full space-y-6">
                                        <img loading="lazy" decoding="async" src={content.org_structure_image} alt="Org Structure" className="w-full rounded-2xl shadow-xl" />
                                        <p className="text-sm font-bold text-[#4B772E]">Current Organizational Chart</p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="w-20 h-20 bg-[#4B772E]/10 rounded-2xl flex items-center justify-center mb-6 text-[#4B772E] group-hover:scale-110 transition-transform">
                                            <ImageIcon className="w-10 h-10" />
                                        </div>
                                        <h3 className="text-lg font-black text-[#1A2A1B] mb-2">No Structure Image Uploaded</h3>
                                        <p className="text-[#4B772E] text-sm mb-6 max-w-sm">Upload a high-resolution PNG or JPG of the TAWA organizational hierarchy.</p>
                                    </>
                                )}
                                <label className="cursor-pointer bg-[#1A2A1B] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#4B772E] transition-all flex items-center gap-2">
                                    <Plus className="w-5 h-5" /> Select Image
                                    <input 
                                        type="file" 
                                        name="org_structure_image" 
                                        className="hidden" 
                                        onChange={handleOrgStructureUpload}
                                    />
                                </label>
                            </div>
                        </div>
                    )}
                </motion.div>

                {/* Add Member Modal */}
                {showMemberModal && (
                    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-[40px] p-8 max-w-md w-full shadow-2xl relative"
                        >
                            <button 
                                onClick={() => setShowMemberModal(null)}
                                className="absolute top-6 right-6 p-2 hover:bg-[#F8FAF5] rounded-full transition-all"
                            >
                                <X className="w-6 h-6 text-[#1A2A1B]" />
                            </button>
                            
                            <h2 className="text-2xl font-black text-[#1A2A1B] mb-6">
                                Add {showMemberModal === 'board' ? 'Board Member' : 'Team Member'}
                            </h2>
                            
                            <form onSubmit={handleAddMember} className="space-y-4">
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-[#4B772E] mb-1">Full Name</label>
                                    <input 
                                        required
                                        type="text" 
                                        className="w-full bg-[#F8FAF5] border-none rounded-xl p-3 text-[#1A2A1B] placeholder:text-[#1A2A1B]/40 focus:ring-2 focus:ring-[#4B772E]/20"
                                        value={newMember.name}
                                        onChange={e => setNewMember({...newMember, name: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-[#4B772E] mb-1">Role / Designation</label>
                                    <input 
                                        required
                                        type="text" 
                                        className="w-full bg-[#F8FAF5] border-none rounded-xl p-3 text-[#1A2A1B] placeholder:text-[#1A2A1B]/40 focus:ring-2 focus:ring-[#4B772E]/20"
                                        value={newMember.role}
                                        onChange={e => setNewMember({...newMember, role: e.target.value})}
                                    />
                                </div>
                                
                                {showMemberModal === 'board' ? (
                                    <div className="flex gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input 
                                                type="checkbox" 
                                                checked={newMember.is_chairperson}
                                                onChange={e => setNewMember({...newMember, is_chairperson: e.target.checked})}
                                            />
                                            <span className="text-xs font-bold text-[#1A2A1B]">Chairperson</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input 
                                                type="checkbox" 
                                                checked={newMember.is_secretary}
                                                onChange={e => setNewMember({...newMember, is_secretary: e.target.checked})}
                                            />
                                            <span className="text-xs font-bold text-[#1A2A1B]">Secretary</span>
                                        </label>
                                    </div>
                                ) : (
                                    <div>
                                        <label className="block text-[10px] font-black uppercase text-[#4B772E] mb-1">Category</label>
                                        <select 
                                            className="w-full bg-[#F8FAF5] border-none rounded-xl p-3 text-[#1A2A1B] focus:ring-2 focus:ring-[#4B772E]/20"
                                            value={newMember.category}
                                            onChange={e => setNewMember({...newMember, category: e.target.value})}
                                        >
                                            <option value="commissioner">Commissioner</option>
                                            <option value="deputy">Deputy Commissioner</option>
                                            <option value="assistant">Assistant Commissioner</option>
                                            <option value="manager">Manager</option>
                                        </select>
                                    </div>
                                )}
                                
                                <div>
                                    <label className="block text-[10px] font-black uppercase text-[#4B772E] mb-1">Profile Image</label>
                                    <input 
                                        type="file" 
                                        className="w-full text-xs"
                                        onChange={e => setNewMember({...newMember, image: e.target.files?.[0] || null})}
                                    />
                                </div>
                                
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="w-full bg-[#4B772E] text-white py-4 rounded-2xl font-black uppercase tracking-widest mt-4 shadow-lg hover:bg-[#1A2A1B] transition-all disabled:opacity-50"
                                >
                                    {saving ? 'Adding...' : 'Add Member'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageAbout;
