@extends('layouts.admin')
@section('header', 'Edit Tourism Section')

@section('content')
<div class="animate-fade-up">

    {{-- Header --}}
    <div class="flex items-center gap-4 mb-8">
        <a href="{{ route('admin.tourism.index') }}" class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 hover:text-tawa-gold hover:bg-white/10 border border-white/10 transition-all group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
        </a>
        <div>
            <h2 class="text-3xl font-black text-white uppercase tracking-tight">Edit <span class="text-tawa-gold">{{ $page->title }}</span></h2>
            <p class="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mt-1">Live preview updates as you type</p>
        </div>
    </div>

    <form action="{{ route('admin.tourism.update', $page) }}" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')

        {{-- Two-column split layout --}}
        <div class="grid xl:grid-cols-2 gap-8 items-start">

            {{-- LEFT: Editor --}}
            <div class="space-y-6">
                <div class="bg-white/[0.03] rounded-[2.5rem] border border-white/5 p-8 space-y-6 shadow-2xl">

                    {{-- Title --}}
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Page Title</label>
                        <input type="text" name="title" id="liveTitle" value="{{ old('title', $page->title) }}"
                               class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all" required />
                    </div>

                    {{-- Image --}}
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Hero Image</label>
                        <div class="relative h-48 bg-white/5 border-2 border-dashed border-white/10 rounded-[2rem] flex items-center justify-center group cursor-pointer hover:border-tawa-gold/50 transition-all overflow-hidden">
                            @if($page->image)
                                <img id="imagePreview" src="/storage/{{ $page->image }}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                            @else
                                <img id="imagePreview" class="absolute inset-0 w-full h-full object-cover hidden">
                            @endif
                            <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center z-20">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                <span class="text-[10px] font-black uppercase tracking-widest text-white">Replace Image</span>
                            </div>
                            <input type="file" name="image" id="imageInput" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30" accept="image/*" />
                            @if(!$page->image)
                            <div id="imagePlaceholder" class="text-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-white/10 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                <span class="text-[10px] font-black uppercase tracking-widest text-white/20">Upload Hero Image</span>
                            </div>
                            @endif
                        </div>
                    </div>

                    {{-- Content Textarea --}}
                    <div>
                        <div class="flex items-center justify-between mb-3 px-1">
                            <label class="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Content</label>
                            <span class="text-[9px] font-bold text-white/20 uppercase tracking-widest">Use "1. Title: Description" format for cards</span>
                        </div>
                        <textarea name="content" id="liveContent" rows="18"
                                  class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-mono text-white/80 focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all custom-scrollbar resize-none leading-relaxed">{{ old('content', $page->content) }}</textarea>
                    </div>

                    {{-- Meta row --}}
                    <div class="grid md:grid-cols-3 gap-6">
                        <div>
                            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Slug</label>
                            <select name="slug" class="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white font-bold text-xs focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all appearance-none">
                                <option value="overview" {{ $page->slug==='overview' ? 'selected':'' }} class="bg-zinc-900">Tourism Overview</option>
                                <option value="activities" {{ $page->slug==='activities' ? 'selected':'' }} class="bg-zinc-900">Tourism Activities</option>
                                <option value="products" {{ $page->slug==='products' ? 'selected':'' }} class="bg-zinc-900">Tourism Products</option>
                                <option value="hunting" {{ $page->slug==='hunting' ? 'selected':'' }} class="bg-zinc-900">Hunting Tourism</option>
                                <option value="photographic" {{ $page->slug==='photographic' ? 'selected':'' }} class="bg-zinc-900">Photographic Tourism</option>
                                <option value="{{ $page->slug }}" {{ !in_array($page->slug,['overview','activities','products','hunting','photographic'])?'selected':'' }} class="bg-zinc-900">Custom: {{ $page->slug }}</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Status</label>
                            <select name="status" class="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white font-bold text-xs focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all appearance-none">
                                <option value="published" {{ $page->status==='published' ? 'selected':'' }} class="bg-zinc-900">Published</option>
                                <option value="draft" {{ $page->status==='draft' ? 'selected':'' }} class="bg-zinc-900">Draft</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Meta Description</label>
                            <input type="text" name="meta_description" value="{{ old('meta_description', $page->meta_description) }}"
                                   class="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white font-bold text-xs focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all" placeholder="SEO description..." />
                        </div>
                    </div>
                </div>

                {{-- Save --}}
                <div class="flex justify-between items-center px-2">
                    <p class="text-[9px] font-black text-white/20 uppercase tracking-widest">Last saved: {{ $page->updated_at->format('d M Y · H:i') }}</p>
                    <button type="submit" class="px-10 py-4 bg-tawa-gold text-tawa-green font-black text-[11px] uppercase tracking-[0.3em] rounded-2xl hover:bg-white transition-all shadow-2xl flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                        Save & Publish
                    </button>
                </div>
            </div>

            {{-- RIGHT: Live Preview --}}
            <div class="sticky top-6">
                <div class="bg-[#0d1a0f] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl">

                    {{-- Preview browser bar --}}
                    <div class="flex items-center gap-3 px-6 py-4 bg-white/5 border-b border-white/5">
                        <div class="flex gap-1.5">
                            <div class="w-3 h-3 rounded-full bg-red-500/40"></div>
                            <div class="w-3 h-3 rounded-full bg-amber-500/40"></div>
                            <div class="w-3 h-3 rounded-full bg-green-500/40"></div>
                        </div>
                        <div class="flex-1 bg-white/5 rounded-lg py-1.5 px-4 text-[10px] text-white/30 font-mono">
                            tawa.go.tz/tourism/<span id="previewSlugBar">{{ $page->slug }}</span>
                        </div>
                        <span class="text-[9px] text-tawa-gold font-black uppercase tracking-widest">Live Preview</span>
                    </div>

                    {{-- Preview Hero --}}
                    <div class="relative h-40 overflow-hidden bg-gradient-to-br from-[#1a2e1a] to-[#0d1a0f]">
                        <img id="previewHero" src="{{ $page->image ? '/storage/'.$page->image : '' }}"
                             class="w-full h-full object-cover opacity-60 {{ $page->image ? '' : 'hidden' }}">
                        <div class="absolute inset-0 bg-gradient-to-t from-[#0d1a0f] via-black/30 to-transparent"></div>
                        <div class="absolute bottom-4 left-6 right-6">
                            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-[9px] font-black uppercase tracking-widest mb-2">
                                ✦ Explore Activities
                            </div>
                            <h1 id="previewTitle" class="text-2xl font-black text-white uppercase tracking-tight leading-tight">{{ $page->title }}</h1>
                        </div>
                    </div>

                    {{-- Preview Content --}}
                    <div class="p-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
                        <div id="livePreview" class="space-y-6 text-sm"></div>
                    </div>
                </div>
            </div>
        </div>
    </form>
</div>

<script>
// Live preview engine — mirrors the frontend AutoLayoutContent logic
function buildPreview(html) {
    const plain = html
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ');

    const lines = plain.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    const elements = [];
    let textLines = [];
    let cards = [];

    lines.forEach(line => {
        const match = line.match(/^(\d+)\.\s*([^:]+):\s*(.*)/);
        if (match) {
            if (textLines.length) { elements.push({ type: 'text', lines: textLines }); textLines = []; }
            cards.push({ num: match[1], title: match[2].trim(), desc: match[3].trim() });
        } else {
            if (cards.length) { elements.push({ type: 'grid', cards }); cards = []; }
            textLines.push(line);
        }
    });
    if (textLines.length) elements.push({ type: 'text', lines: textLines });
    if (cards.length) elements.push({ type: 'grid', cards });

    return elements.map((el, idx) => {
        if (el.type === 'text') {
            const inner = el.lines.map(line => {
                if (line.length < 70 && !line.includes('.') && line === line.toUpperCase())
                    return `<h2 class="text-lg font-black uppercase tracking-tight text-white text-center">${line}</h2>`;
                if (line.length < 70 && !line.includes('.'))
                    return `<h3 class="text-base font-black uppercase tracking-tight text-yellow-400">${line}</h3>`;
                return `<p class="text-white/60 leading-relaxed">${line}</p>`;
            }).join('');
            return `
                <div>
                    <div class="flex items-center gap-2 mb-2">
                        <span class="text-[8px] font-black uppercase tracking-[0.2em] text-white/20 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">📋 Description Block ${idx + 1}</span>
                    </div>
                    <div class="bg-white/[0.04] border border-white/10 rounded-2xl p-5 space-y-3">${inner}</div>
                </div>`;
        }
        if (el.type === 'grid') {
            const cardHtml = el.cards.map(c => `
                <div class="bg-white/[0.04] border border-white/10 rounded-2xl p-4 hover:border-yellow-500/30 transition-all">
                    <div class="flex items-center gap-3 mb-2">
                        <div class="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-400 font-black text-sm shrink-0">${c.num}</div>
                        <h4 class="font-black text-white uppercase tracking-tight text-xs leading-tight">${c.title}</h4>
                    </div>
                    <p class="text-white/50 text-xs leading-relaxed pl-11">${c.desc}</p>
                </div>`).join('');
            return `
                <div>
                    <div class="flex items-center gap-2 mb-2">
                        <span class="text-[8px] font-black uppercase tracking-[0.2em] text-yellow-400/60 bg-yellow-500/5 border border-yellow-500/20 px-2.5 py-1 rounded-full">🟡 Card Grid — ${el.cards.length} item${el.cards.length !== 1 ? 's' : ''}</span>
                    </div>
                    <div class="grid grid-cols-1 gap-3">${cardHtml}</div>
                </div>`;
        }
        return '';
    }).join('');
}

// Wire up live updates
const textarea = document.getElementById('liveContent');
const titleInput = document.getElementById('liveTitle');
const imageInput = document.getElementById('imageInput');
const previewDiv = document.getElementById('livePreview');
const previewTitle = document.getElementById('previewTitle');
const previewHero = document.getElementById('previewHero');
const imagePlaceholder = document.getElementById('imagePlaceholder');

function updatePreview() {
    previewDiv.innerHTML = buildPreview(textarea.value);
    previewTitle.textContent = titleInput.value;
}

textarea.addEventListener('input', updatePreview);
titleInput.addEventListener('input', updatePreview);

imageInput.addEventListener('change', function() {
    if (this.files && this.files[0]) {
        const reader = new FileReader();
        reader.onload = e => {
            previewHero.src = e.target.result;
            previewHero.classList.remove('hidden');
            if (imagePlaceholder) imagePlaceholder.classList.add('hidden');
            document.getElementById('imagePreview') && (document.getElementById('imagePreview').src = e.target.result);
            document.getElementById('imagePreview') && document.getElementById('imagePreview').classList.remove('hidden');
        };
        reader.readAsDataURL(this.files[0]);
    }
});

// Initial render
updatePreview();
</script>
@endsection
