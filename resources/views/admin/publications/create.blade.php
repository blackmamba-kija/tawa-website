@extends('layouts.admin')

@section('header', 'Add Publication')

@section('content')
<div class="mb-8 flex items-center justify-between">
    <a href="{{ route('admin.publications.index') }}" class="px-6 py-3 bg-white/5 text-white/60 font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-white hover:text-tawa-green transition-all flex items-center gap-2 border border-white/10 shadow-xl group">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        Library Return
    </a>
</div>

<div class="bg-white/5 p-10 rounded-[2.5rem] shadow-2xl border border-white/5 max-w-4xl backdrop-blur-md relative overflow-hidden">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-gold/5 blur-3xl rounded-full"></div>
    <div class="relative z-10">
        <h2 class="text-2xl font-display font-black mb-8 text-white uppercase tracking-tight">Intelligence Ingestion</h2>
        
        <form action="{{ route('admin.publications.store') }}" method="POST" enctype="multipart/form-data">
            @csrf
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div class="md:col-span-2">
                    <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Resource Designation (Title)</label>
                    <input type="text" name="title" required class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. Wildlife Management Regulations 2025">
                </div>

                <div>
                    <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Resource Classification</label>
                    <select name="category" required class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner appearance-none cursor-pointer">
                        <option value="Regulations" class="bg-[#1A2A1B]">Regulations</option>
                        <option value="Newsletter" class="bg-[#1A2A1B]">Newsletter</option>
                        <option value="Brochures" class="bg-[#1A2A1B]">Brochures</option>
                        <option value="Research Publications" class="bg-[#1A2A1B]">Research Publications</option>
                        <option value="Financial Report" class="bg-[#1A2A1B]">Financial Report</option>
                        <option value="Other Publications" class="bg-[#1A2A1B]">Other Publications</option>
                    </select>
                </div>

                <div>
                    <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Fiscal/Release Year</label>
                    <input type="number" name="year" value="{{ date('Y') }}" required class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner">
                </div>

                <div class="md:col-span-2">
                    <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Executive Summary / Description</label>
                    <textarea name="description" rows="4" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner resize-none custom-scrollbar" placeholder="Brief overview of document coordinates..."></textarea>
                </div>
                
                <div class="md:col-span-2">
                    <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-4 px-1">Payload Upload (PDF/DOCX)</label>
                    <div class="relative group/file">
                        <input type="file" name="file" required class="block w-full text-xs text-white/40 file:mr-6 file:py-4 file:px-8 file:rounded-2xl file:border-0 file:text-[10px] file:font-black file:bg-tawa-gold file:text-tawa-green hover:file:bg-white cursor-pointer transition-all">
                        <div class="mt-3 text-[9px] font-bold text-white/20 italic select-none">* Maximum payload size restricted by server uplink.</div>
                    </div>
                </div>
            </div>

            <div class="flex justify-end pt-6 border-t border-white/5">
                <button type="submit" class="px-10 py-5 bg-tawa-gold text-tawa-green font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-white transition-all shadow-xl shadow-gold/10 transform active:scale-95">
                    Execute Source Ingestion
                </button>
            </div>
        </form>
    </div>
</div>
@endsection
