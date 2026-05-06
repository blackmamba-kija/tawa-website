@extends('layouts.admin')
@section('header', 'Tourism Management')

@section('content')
<div class="animate-fade-up space-y-12">

    {{-- Header --}}
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
            <div class="flex items-center gap-3 mb-2">
                <span class="text-2xl">🌿</span>
                <h2 class="text-3xl font-black text-white uppercase tracking-tight">Tourism <span class="text-tawa-gold">Portal</span></h2>
            </div>
            <p class="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Manage all tourism sections that appear on the frontend</p>
        </div>
        <a href="{{ route('admin.tourism.create') }}"
           class="inline-flex items-center gap-2 px-6 py-3 bg-tawa-gold text-tawa-green font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
            New Custom Section
        </a>
    </div>

    @if(session('success'))
        <div class="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-green-400 text-xs font-black uppercase tracking-widest">
            ✓ {{ session('success') }}
        </div>
    @endif

    {{-- Fixed Sections Label --}}
    <div>
        <div class="flex items-center gap-4 mb-8">
            <div class="h-px flex-1 bg-white/5"></div>
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Core Tourism Sections</p>
            <div class="h-px flex-1 bg-white/5"></div>
        </div>

        @php
            $sections = [
                ['slug' => 'overview',      'label' => 'Tourism Overview',     'desc' => 'Main hero and intro paragraph shown at the top of the Tourism page.', 'icon' => '🌿', 'color' => 'emerald'],
                ['slug' => 'activities',    'label' => 'Tourism Activities',   'desc' => 'All tourism activities available across TAWA managed reserves.', 'icon' => '🦁', 'color' => 'amber'],
                ['slug' => 'products',      'label' => 'Tourism Products',     'desc' => 'Tourism packages, products and specialized offerings for visitors.', 'icon' => '🎒', 'color' => 'blue'],
                ['slug' => 'hunting',       'label' => 'Hunting Tourism',      'desc' => 'Sustainable hunting concessions, quota management and hunter guidelines.', 'icon' => '🎯', 'color' => 'red'],
                ['slug' => 'photographic',  'label' => 'Photographic Tourism', 'desc' => 'Camera safari experiences, wildlife photography opportunities and permits.', 'icon' => '📷', 'color' => 'purple'],
            ];
        @endphp

        <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            @foreach($sections as $i => $section)
                @php $page = $pages->firstWhere('slug', $section['slug']); @endphp

                <div class="group relative rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl
                    {{ $page ? 'border-tawa-gold/20 hover:border-tawa-gold/50 bg-white/[0.03]' : 'border-white/5 border-dashed bg-white/[0.01] hover:border-white/10' }}
                    {{ $i === 0 ? 'sm:col-span-2 xl:col-span-1' : '' }}">

                    {{-- Image Header --}}
                    <div class="relative h-40 overflow-hidden bg-gradient-to-br from-white/5 to-white/[0.02]">
                        @if($page && $page->image)
                            <img src="{{ asset('storage/' . $page->image) }}"
                                 class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70"
                                 alt="{{ $page->title }}">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                        @else
                            <div class="w-full h-full flex items-center justify-center">
                                <span class="text-6xl opacity-20">{{ $section['icon'] }}</span>
                            </div>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        @endif

                        {{-- Status Badge --}}
                        <div class="absolute top-4 left-4">
                            @if($page)
                                <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest
                                    {{ $page->status === 'published' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30' }}">
                                    ● {{ $page->status }}
                                </span>
                            @else
                                <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-white/10 text-white/40 border border-white/10">
                                    ○ Not Created
                                </span>
                            @endif
                        </div>

                        {{-- Icon Badge --}}
                        <div class="absolute top-4 right-4">
                            <div class="w-10 h-10 rounded-xl bg-black/40 backdrop-blur-md flex items-center justify-center text-xl border border-white/10">
                                {{ $section['icon'] }}
                            </div>
                        </div>
                    </div>

                    {{-- Card Body --}}
                    <div class="p-6">
                        {{-- Prominent Title --}}
                        <h3 class="text-xl font-black text-white uppercase tracking-tight group-hover:text-tawa-gold transition-colors leading-tight mb-1">
                            {{ $page ? $page->title : $section['label'] }}
                        </h3>
                        <p class="text-xs text-white/40 leading-relaxed mb-4 line-clamp-2">{{ $section['desc'] }}</p>

                        @if($page && $page->content)
                            <p class="text-[10px] text-white/20 leading-relaxed mb-5 line-clamp-2 italic">
                                "{{ strip_tags(substr($page->content, 0, 120)) }}..."
                            </p>
                        @endif

                        @if($page)
                            <p class="text-[9px] text-white/20 font-bold uppercase tracking-widest mb-5">
                                Updated {{ $page->updated_at->format('d M Y · H:i') }}
                            </p>
                        @endif

                        {{-- Actions --}}
                        <div class="flex items-center gap-3">
                            @if($page)
                                <a href="{{ route('admin.tourism.edit', $page) }}"
                                   class="flex-1 py-2.5 bg-tawa-gold hover:bg-white text-tawa-green text-[9px] font-black uppercase tracking-[0.2em] rounded-xl transition-all text-center shadow-md">
                                    Edit Content
                                </a>
                                <a href="{{ url('/tourism/' . $page->slug) }}" target="_blank"
                                   class="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white rounded-xl transition-all flex items-center justify-center" title="View on Frontend">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                                </a>
                                <form action="{{ route('admin.tourism.destroy', $page) }}" method="POST">
                                    @csrf @method('DELETE')
                                    <button type="submit"
                                        onclick="return confirm('Delete {{ $section['label'] }}? The page will be empty on the frontend.')"
                                        class="w-10 h-10 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl border border-red-500/20 transition-all flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                    </button>
                                </form>
                            @else
                                <a href="{{ route('admin.tourism.create') }}?slug={{ $section['slug'] }}"
                                   class="flex-1 py-2.5 bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-white/60 hover:text-tawa-green text-[9px] font-black uppercase tracking-[0.2em] rounded-xl border border-white/10 hover:border-tawa-gold transition-all text-center">
                                    + Create Content
                                </a>
                            @endif
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>

    {{-- Visitor Hub Sections --}}
    <div class="pt-12">
        <div class="flex items-center gap-4 mb-8">
            <div class="h-px flex-1 bg-white/5"></div>
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Visitor Hub (Plan Your Visit)</p>
            <div class="h-px flex-1 bg-white/5"></div>
        </div>

        @php
            $visitorSections = [
                ['slug' => 'tariffs',        'label' => 'Conservation Tariffs', 'desc' => 'Fee schedules for entry, camping, and specialized activities.', 'icon' => '💵', 'color' => 'green'],
                ['slug' => 'park-rules',     'label' => 'Park Rules',           'desc' => 'Code of conduct, safety guidelines, and prohibited activities.', 'icon' => '📜', 'color' => 'orange'],
                ['slug' => 'permits-visas',  'label' => 'Permits & Visas',      'desc' => 'Requirements for filming, research, and specialized entry permits.', 'icon' => '🛂', 'color' => 'blue'],
            ];
        @endphp

        <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            @foreach($visitorSections as $section)
                @php $page = $pages->firstWhere('slug', $section['slug']); @endphp

                <div class="group relative rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl
                    {{ $page ? 'border-tawa-gold/20 hover:border-tawa-gold/50 bg-white/[0.03]' : 'border-white/5 border-dashed bg-white/[0.01] hover:border-white/10' }}">

                    <div class="relative h-40 overflow-hidden bg-gradient-to-br from-white/5 to-white/[0.02]">
                        @if($page && $page->image)
                            <img src="{{ asset('storage/' . $page->image) }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                        @else
                            <div class="w-full h-full flex items-center justify-center">
                                <span class="text-6xl opacity-20">{{ $section['icon'] }}</span>
                            </div>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        @endif

                        <div class="absolute top-4 left-4">
                            @if($page)
                                <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">● {{ $page->status }}</span>
                            @else
                                <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-white/10 text-white/40 border border-white/10">○ Not Created</span>
                            @endif
                        </div>
                    </div>

                    <div class="p-6">
                        <h3 class="text-xl font-black text-white uppercase tracking-tight group-hover:text-tawa-gold transition-colors leading-tight mb-1">
                            {{ $page ? $page->title : $section['label'] }}
                        </h3>
                        <p class="text-xs text-white/40 leading-relaxed mb-6">{{ $section['desc'] }}</p>

                        <div class="flex items-center gap-3">
                            @if($page)
                                <a href="{{ route('admin.tourism.edit', $page) }}" class="flex-1 py-2.5 bg-tawa-gold hover:bg-white text-tawa-green text-[9px] font-black uppercase tracking-[0.2em] rounded-xl transition-all text-center">Edit Hub Content</a>
                            @else
                                <a href="{{ route('admin.tourism.create') }}?slug={{ $section['slug'] }}" class="flex-1 py-2.5 bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-white/60 text-[9px] font-black uppercase tracking-[0.2em] rounded-xl border border-white/10 text-center">+ Create Hub Page</a>
                            @endif
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>

    {{-- Custom Sections --}}
    @php
        $standardSlugs = ['overview', 'activities', 'products', 'hunting', 'photographic', 'tariffs', 'park-rules', 'permits-visas'];
        $extras = $pages->filter(fn($p) => !in_array($p->slug, $standardSlugs));
    @endphp

    @if($extras->count() > 0)
    <div>
        <div class="flex items-center gap-4 mb-8">
            <div class="h-px flex-1 bg-white/5"></div>
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Custom Sections ({{ $extras->count() }})</p>
            <div class="h-px flex-1 bg-white/5"></div>
        </div>
        <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            @foreach($extras as $extra)
            <div class="group relative rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-tawa-gold/20 bg-white/[0.02] transition-all hover:-translate-y-1 hover:shadow-xl">

                {{-- Image Header --}}
                <div class="relative h-36 overflow-hidden bg-gradient-to-br from-white/5 to-transparent">
                    @if($extra->image)
                        <img src="{{ asset('storage/' . $extra->image) }}"
                             class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"
                             alt="{{ $extra->title }}">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    @else
                        <div class="w-full h-full flex items-center justify-center">
                            <span class="text-5xl opacity-10">🌍</span>
                        </div>
                        <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    @endif

                    <div class="absolute top-3 left-3">
                        <span class="px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-widest
                            {{ $extra->status === 'published' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30' }}">
                            {{ $extra->status }}
                        </span>
                    </div>

                    </div>
                </div>

                <div class="p-5">
                    {{-- Prominent Title --}}
                    <h4 class="text-lg font-black text-white uppercase tracking-tight group-hover:text-tawa-gold transition-colors leading-tight mb-0.5">
                        {{ $extra->title }}
                    </h4>
                    <p class="text-[9px] text-white/30 font-bold tracking-widest uppercase mb-3">Slug: {{ $extra->slug }}</p>
                    @if($extra->content)
                        <p class="text-[10px] text-white/30 italic leading-relaxed line-clamp-2 mb-4">"{{ strip_tags(substr($extra->content, 0, 100)) }}..."</p>
                    @endif
                    <p class="text-[9px] text-white/20 font-bold uppercase tracking-widest mb-4">{{ $extra->updated_at->format('d M Y') }}</p>
                    <div class="flex gap-3">
                        <a href="{{ route('admin.tourism.edit', $extra) }}"
                           class="flex-1 py-2.5 bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-white text-[9px] font-black uppercase tracking-widest rounded-xl border border-white/5 hover:border-tawa-gold transition-all text-center">
                            Edit
                        </a>
                        <a href="{{ url('/tourism/' . $extra->slug) }}" target="_blank"
                           class="w-9 h-9 bg-white/5 hover:bg-white/10 border border-white/5 text-white/40 hover:text-white rounded-xl transition-all flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                        </a>
                        <form action="{{ route('admin.tourism.destroy', $extra) }}" method="POST">
                            @csrf @method('DELETE')
                            <button type="submit" onclick="return confirm('Delete this section?')"
                                class="w-9 h-9 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl border border-red-500/20 transition-all flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            @endforeach
        </div>
    </div>
    @endif

</div>
@endsection
