@extends('layouts.admin')

@section('header', 'Configure Investment Module')

@section('content')
<div class="animate-fade-up max-w-4xl mx-auto">
    <div class="flex items-center gap-4 mb-8">
        <a href="{{ route('admin.investments.index') }}" class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 hover:text-tawa-gold hover:bg-white/10 border border-white/10 transition-all group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        </a>
        <div>
            <h2 class="text-3xl font-black text-white uppercase tracking-tight">Reconfigure Module</h2>
            <p class="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mt-2">Active Strategic ID: {{ $page->id }}</p>
        </div>
    </div>

    <form action="{{ route('admin.investments.update', $page) }}" method="POST" enctype="multipart/form-data" class="space-y-8">
        @csrf
        @method('PUT')

        <div class="bg-white/5 rounded-[2.5rem] border border-white/5 p-10 shadow-2xl backdrop-blur-md">
            <div class="space-y-8">
                <div>
                    <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Module Title</label>
                    <input type="text" name="title" value="{{ old('title', $page->title) }}" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" required />
                </div>

                <div>
                    <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Hero Resource (Image)</label>
                    <div class="relative h-64 bg-white/5 border-2 border-dashed border-white/10 rounded-[2.5rem] flex items-center justify-center group cursor-pointer hover:border-tawa-gold/50 transition-all overflow-hidden shadow-2xl">
                        @if($page->image)
                            <img src="/storage/{{ $page->image }}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                        @endif
                        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center backdrop-blur-sm z-20">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-white mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            <span class="text-[10px] font-black uppercase tracking-widest text-white">Replace Resource Hero</span>
                        </div>
                        <input type="file" name="image" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30" accept="image/*" />
                        @if(!$page->image)
                            <div class="text-center group-hover:scale-110 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-white/10 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <span class="text-[10px] font-black uppercase tracking-widest text-white/20">Initialize Resource Hero</span>
                            </div>
                        @endif
                    </div>
                </div>

                <div>
                    <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Strategic Content (HTML/Text)</label>
                    <textarea name="content" rows="15" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner custom-scrollbar">{{ old('content', $page->content) }}</textarea>
                </div>

                <div class="grid md:grid-cols-3 gap-8">
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Section / Page Slug</label>
                        <select name="slug" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner appearance-none">
                            <option value="overview" {{ $page->slug === 'overview' ? 'selected' : '' }} class="bg-zinc-900">Investment Overview</option>
                            <option value="why-invest" {{ $page->slug === 'why-invest' ? 'selected' : '' }} class="bg-zinc-900">Why Invest with TAWA</option>
                            <option value="how-invest" {{ $page->slug === 'how-invest' ? 'selected' : '' }} class="bg-zinc-900">How Invest with TAWA</option>
                            <option value="opportunities" {{ $page->slug === 'opportunities' ? 'selected' : '' }} class="bg-zinc-900">Investment Opportunities</option>
                            <option value="guide" {{ $page->slug === 'guide' ? 'selected' : '' }} class="bg-zinc-900">TAWA Investment Guide</option>
                            <option value="{{ $page->slug }}" {{ !in_array($page->slug, ['overview','why-invest','how-invest','opportunities','guide']) ? 'selected' : '' }} class="bg-zinc-900">TAWA Project (Non-Fixed): {{ $page->title }}</option>
                        </select>
                        <p class="text-[9px] text-white/20 font-bold uppercase tracking-widest mt-2 px-1">Controls the navbar link that maps here</p>
                    </div>
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Deployment Status</label>
                        <select name="status" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner appearance-none">
                            <option value="published" {{ $page->status === 'published' ? 'selected' : '' }} class="bg-zinc-900">Live / Published</option>
                            <option value="draft" {{ $page->status === 'draft' ? 'selected' : '' }} class="bg-zinc-900">Internal Draft</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">SEO Brief (Meta)</label>
                        <input type="text" name="meta_description" value="{{ old('meta_description', $page->meta_description) }}" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="Brief search summary..." />
                    </div>
                </div>
            </div>
        </div>

        <div class="flex justify-between items-center pt-4">
            <p class="text-[9px] font-black text-white/20 uppercase tracking-widest">Last updated: {{ $page->updated_at->format('Y.m.d H:i') }}</p>
            <button type="submit" class="px-10 py-5 bg-tawa-gold text-tawa-green font-black text-[12px] uppercase tracking-[0.3em] rounded-2xl hover:bg-white transition-all shadow-2xl shadow-gold/20 flex items-center gap-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
                Sync Strategic Data
            </button>
        </div>
    </form>
</div>
@endsection
