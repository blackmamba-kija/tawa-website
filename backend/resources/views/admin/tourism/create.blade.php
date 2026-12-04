@extends('layouts.admin')
@section('header', 'Create Tourism Section')

@section('content')
@php
    $isVisitorHub = request()->routeIs('admin.visitor-hub.*');
    $indexRoute = $isVisitorHub ? 'admin.visitor-hub.index' : 'admin.tourism.index';
    $storeRoute = $isVisitorHub ? 'admin.visitor-hub.store' : 'admin.tourism.store';
@endphp
<div class="animate-fade-up">

    {{-- Header --}}
    <div class="flex items-center gap-4 mb-8">
        <a href="{{ route($indexRoute) }}" class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 hover:text-tawa-gold hover:bg-white/10 border border-white/10 transition-all group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
        </a>
        <div>
            <h2 class="text-3xl font-black text-white uppercase tracking-tight">Create <span class="text-tawa-gold">{{ $isVisitorHub ? 'Visitor Hub' : 'Tourism' }} Section</span></h2>
            <p class="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mt-1">Live preview updates as you type · matches frontend exactly</p>
        </div>
    </div>

    <form action="{{ route($storeRoute) }}" method="POST" enctype="multipart/form-data">
        @csrf

        <div class="grid xl:grid-cols-2 gap-8 items-start">

            {{-- LEFT: Editor --}}
            <div class="space-y-6">
                <div class="bg-white/[0.03] rounded-[2.5rem] border border-white/5 p-8 space-y-6 shadow-2xl">

                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Page Title</label>
                        <input type="text" name="title" id="liveTitle" placeholder="e.g. Tourism Activities"
                               class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all" required />
                    </div>

                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Hero Image</label>
                        <div class="relative h-48 bg-white/5 border-2 border-dashed border-white/10 rounded-[2rem] flex items-center justify-center group cursor-pointer hover:border-tawa-gold/50 transition-all overflow-hidden">
                            <img id="imagePreview" class="absolute inset-0 w-full h-full object-cover hidden">
                            <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center z-20">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                <span class="text-[10px] font-black uppercase tracking-widest text-white">Upload Image</span>
                            </div>
                            <input type="file" name="image" id="imageInput" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30" accept="image/*" />
                            <div id="imagePlaceholder" class="text-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-white/10 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                <span class="text-[10px] font-black uppercase tracking-widest text-white/20">Drop Hero Image Here</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div class="flex items-center justify-between mb-3 px-1">
                            <label class="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Content</label>
                            <span class="text-[9px] font-bold text-white/20 uppercase tracking-widest">Use "1. Title: Description" for card grid</span>
                        </div>
                        <textarea name="content" id="liveContent" rows="18" placeholder="TAWA offers a wide range of wildlife experiences...&#10;&#10;Key Tourism Attractions&#10;TAWA manages multiple protected areas...&#10;&#10;1. Game Viewing: Visitors can explore diverse game reserves...&#10;2. Bird Watching: TAWA reserves host numerous bird species...&#10;3. Heritage Tourism: Engage with local communities..."
                                  class="rich-editor w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-mono text-white/80 focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all custom-scrollbar resize-none leading-relaxed"></textarea>
                    </div>

                    <div class="grid md:grid-cols-3 gap-6">
                        @php $preSlug = request('slug', ''); @endphp
                        <div>
                            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Section Slug</label>
                            <select name="slug" class="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white font-bold text-xs focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all appearance-none">
                                <option value="overview" {{ $preSlug==='overview'?'selected':'' }} class="bg-zinc-900">Tourism Overview</option>
                                <option value="activities" {{ $preSlug==='activities'?'selected':'' }} class="bg-zinc-900">Tourism Activities</option>
                                <option value="products" {{ $preSlug==='products'?'selected':'' }} class="bg-zinc-900">Tourism Products</option>
                                <option value="hunting" {{ $preSlug==='hunting'?'selected':'' }} class="bg-zinc-900">Hunting Tourism</option>
                                <option value="photographic" {{ $preSlug==='photographic'?'selected':'' }} class="bg-zinc-900">Photographic Tourism</option>
                                <option value="tariffs" {{ $preSlug==='tariffs'?'selected':'' }} class="bg-zinc-900">Visitor: Tariffs & Fees</option>
                                <option value="park-rules" {{ $preSlug==='park-rules'?'selected':'' }} class="bg-zinc-900">Visitor: Park Rules</option>
                                <option value="permits-visas" {{ $preSlug==='permits-visas'?'selected':'' }} class="bg-zinc-900">Visitor: Permits & Visas</option>
                                <option value="fee-calculator" {{ $preSlug==='fee-calculator'?'selected':'' }} class="bg-zinc-900">Visitor: Fee Calculator</option>
                                <option value="plan-visit" {{ $preSlug==='plan-visit'?'selected':'' }} class="bg-zinc-900">Visitor: Plan Your Travel (Master)</option>
                                <option value="custom" class="bg-zinc-900">Custom (auto from title)</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Status</label>
                            <select name="status" class="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white font-bold text-xs focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all appearance-none">
                                <option value="published" class="bg-zinc-900">Published</option>
                                <option value="draft" class="bg-zinc-900">Draft</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Meta Description</label>
                            <input type="text" name="meta_description" class="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white font-bold text-xs focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all" placeholder="SEO description..." />
                        </div>
                    </div>
                </div>

                <div class="flex justify-end px-2">
                    <button type="submit" class="px-10 py-4 bg-tawa-gold text-tawa-green font-black text-[11px] uppercase tracking-[0.3em] rounded-2xl hover:bg-white transition-all shadow-2xl flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                        Create & Publish
                    </button>
                </div>
            </div>

            {{-- RIGHT: Live Preview --}}
            <div class="sticky top-6">
                <div class="bg-[#0d1a0f] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl">
                    <div class="flex items-center gap-3 px-6 py-4 bg-white/5 border-b border-white/5">
                        <div class="flex gap-1.5">
                            <div class="w-3 h-3 rounded-full bg-red-500/40"></div>
                            <div class="w-3 h-3 rounded-full bg-amber-500/40"></div>
                            <div class="w-3 h-3 rounded-full bg-green-500/40"></div>
                        </div>
                        <div class="flex-1 bg-white/5 rounded-lg py-1.5 px-4 text-[10px] text-white/30 font-mono">tawa.go.tz/tourism/...</div>
                        <span class="text-[9px] text-tawa-gold font-black uppercase tracking-widest">Live Preview</span>
                    </div>
                    <div class="relative h-36 overflow-hidden bg-gradient-to-br from-[#1a2e1a] to-[#0d1a0f]">
                        <img id="previewHero" class="w-full h-full object-cover opacity-60 hidden">
                        <div class="absolute inset-0 bg-gradient-to-t from-[#0d1a0f] via-black/30 to-transparent"></div>
                        <div class="absolute bottom-4 left-6 right-6">
                            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-[9px] font-black uppercase tracking-widest mb-2">✦ Tourism</div>
                            <h1 id="previewTitle" class="text-xl font-black text-white/40 uppercase tracking-tight italic">Your title will appear here...</h1>
                        </div>
                    </div>
                    <div class="p-6 max-h-[65vh] overflow-y-auto custom-scrollbar">
                        <div id="livePreview" class="space-y-5 text-sm">
                            <div class="text-center py-10 text-white/20 text-xs font-bold uppercase tracking-widest">Start typing content to see live preview →</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </form>
</div>

@include('admin.partials.preview-engine')
@push('scripts')
<script src="https://cdnjs.cloudflare.com/ajax/libs/tinymce/6.8.2/tinymce.min.js" referrerpolicy="origin"></script>
<script>
tinymce.init({
    selector: '.rich-editor',
    plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount',
    toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat',
    skin: 'oxide-dark',
    content_css: 'dark',
    height: 600,
    promotion: false,
    branding: false,
    setup: function (editor) {
        editor.on('change', function () {
            tinymce.triggerSave();
        });
    }
});
</script>
@endpush
@endsection
