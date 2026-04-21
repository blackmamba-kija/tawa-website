@extends('layouts.admin')

@section('header', 'Initialize Investment Module')

@section('content')
<div class="animate-fade-up max-w-4xl mx-auto">
    <div class="flex items-center gap-4 mb-8">
        <a href="{{ route('admin.investments.index') }}" class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 hover:text-tawa-gold hover:bg-white/10 border border-white/10 transition-all group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        </a>
        <div>
            <h2 class="text-3xl font-black text-white uppercase tracking-tight">Deploy Investment Module</h2>
            <p class="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mt-2">Strategic narrative configuration</p>
        </div>
    </div>

    <form action="{{ route('admin.investments.store') }}" method="POST" enctype="multipart/form-data" class="space-y-8">
        @csrf

        <div class="bg-white/5 rounded-[2.5rem] border border-white/5 p-10 shadow-2xl backdrop-blur-md">
            <div class="space-y-8">
                <div>
                    <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Module Title</label>
                    <input type="text" name="title" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. Why Invest with TAWA" required />
                </div>

                <div>
                    <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Hero Resource (Image)</label>
                    <div class="relative h-48 bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center group cursor-pointer hover:border-tawa-gold/50 transition-all">
                        <input type="file" name="image" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" accept="image/*" />
                        <div class="text-center group-hover:scale-110 transition-transform">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-white/10 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            <span class="text-[10px] font-black uppercase tracking-widest text-white/20">Drop Hero Image Here</span>
                        </div>
                    </div>
                </div>

                <div>
                    <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Strategic Content (HTML/Text)</label>
                    <textarea name="content" rows="12" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner custom-scrollbar" placeholder="Enter full narrative..."></textarea>
                </div>

                <div class="grid md:grid-cols-3 gap-8">
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Section / Page Slug</label>
                        <select name="slug" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner appearance-none">
                            @php $preSlug = request('slug', 'overview'); @endphp
                            <option value="overview" {{ $preSlug === 'overview' ? 'selected' : '' }} class="bg-zinc-900">Investment Overview</option>
                            <option value="why-invest" {{ $preSlug === 'why-invest' ? 'selected' : '' }} class="bg-zinc-900">Why Invest with TAWA</option>
                            <option value="how-invest" {{ $preSlug === 'how-invest' ? 'selected' : '' }} class="bg-zinc-900">How Invest with TAWA</option>
                            <option value="opportunities" {{ $preSlug === 'opportunities' ? 'selected' : '' }} class="bg-zinc-900">Investment Opportunities</option>
                            <option value="guide" {{ $preSlug === 'guide' ? 'selected' : '' }} class="bg-zinc-900">TAWA Investment Guide</option>
                            <option value="custom" {{ $preSlug === 'custom' ? 'selected' : '' }} class="bg-zinc-900">TAWA Investment Project (Non-Fixed)</option>
                        </select>
                        <p class="text-[9px] text-white/20 font-bold uppercase tracking-widest mt-2 px-1">Controls which nav link maps here</p>
                    </div>
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Deployment Status</label>
                        <select name="status" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner appearance-none">
                            <option value="published" class="bg-zinc-900">Live / Published</option>
                            <option value="draft" class="bg-zinc-900">Internal Draft</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">SEO Brief (Meta)</label>
                        <input type="text" name="meta_description" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="Brief search summary..." />
                    </div>
                </div>
            </div>
        </div>

        <div class="flex justify-end pt-4">
            <button type="submit" class="px-10 py-5 bg-tawa-gold text-tawa-green font-black text-[12px] uppercase tracking-[0.3em] rounded-2xl hover:bg-white transition-all shadow-2xl shadow-gold/20 flex items-center gap-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
                Deploy Strategic Module
            </button>
        </div>
    </form>
</div>
@endsection
