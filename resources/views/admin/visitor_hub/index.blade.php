@extends('layouts.admin')
@section('header', 'Visitor Hub Management')

@section('content')
<div class="animate-fade-up space-y-12">

    {{-- Header --}}
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
            <div class="flex items-center gap-3 mb-2">
                <span class="text-2xl">🛂</span>
                <h2 class="text-3xl font-black text-white uppercase tracking-tight">Visitor <span class="text-tawa-gold">Hub</span></h2>
            </div>
            <p class="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Manage "Plan Your Visit" sections including Tariffs, Rules, and Permits</p>
        </div>
        <a href="{{ route('admin.visitor-hub.create') }}"
           class="inline-flex items-center gap-2 px-6 py-3 bg-tawa-gold text-tawa-green font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
            New Hub Section
        </a>
    </div>

    @if(session('success'))
        <div class="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-green-400 text-xs font-black uppercase tracking-widest">
            ✓ {{ session('success') }}
        </div>
    @endif

    {{-- Core Visitor Hub Sections --}}
    <div>
        <div class="flex items-center gap-4 mb-8">
            <div class="h-px flex-1 bg-white/5"></div>
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Essential Planning Resources</p>
            <div class="h-px flex-1 bg-white/5"></div>
        </div>

        @php
            $sections = [
                ['slug' => 'tariffs',        'label' => 'Conservation Tariffs', 'desc' => 'Fee schedules for entry, camping, and specialized activities.', 'icon' => '💵', 'color' => 'green'],
                ['slug' => 'park-rules',     'label' => 'Park Rules',           'desc' => 'Code of conduct, safety guidelines, and prohibited activities.', 'icon' => '📜', 'color' => 'orange'],
                ['slug' => 'permits-visas',  'label' => 'Permits & Visas',      'desc' => 'Requirements for filming, research, and specialized entry permits.', 'icon' => '🛂', 'color' => 'blue'],
                ['slug' => 'overview-2',     'label' => 'Planning Overview',    'desc' => 'General introductory information for visitors planning a trip.', 'icon' => '🗺️', 'color' => 'emerald'],
            ];
        @endphp

        <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            @foreach($sections as $section)
                @php $page = $pages->firstWhere('slug', $section['slug']); @endphp

                <div class="group relative rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl
                    {{ $page ? 'border-tawa-gold/20 hover:border-tawa-gold/50 bg-white/[0.03]' : 'border-white/5 border-dashed bg-white/[0.01] hover:border-white/10' }}">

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
                                <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">● {{ $page->status }}</span>
                            @else
                                <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-white/10 text-white/40 border border-white/10">○ Not Created</span>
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
                        <h3 class="text-xl font-black text-white uppercase tracking-tight group-hover:text-tawa-gold transition-colors leading-tight mb-1">
                            {{ $page ? $page->title : $section['label'] }}
                        </h3>
                        <p class="text-xs text-white/40 leading-relaxed mb-4 line-clamp-2">{{ $section['desc'] }}</p>

                        @if($page)
                            <p class="text-[9px] text-white/20 font-bold uppercase tracking-widest mb-5">
                                Updated {{ $page->updated_at->format('d M Y · H:i') }}
                            </p>
                        @endif

                        {{-- Actions --}}
                        <div class="flex items-center gap-3">
                            @if($page)
                                <a href="{{ route('admin.visitor-hub.edit', $page) }}"
                                   class="flex-1 py-2.5 bg-tawa-gold hover:bg-white text-tawa-green text-[9px] font-black uppercase tracking-[0.2em] rounded-xl transition-all text-center shadow-md">
                                    Edit Content
                                </a>
                                <form action="{{ route('admin.visitor-hub.destroy', $page) }}" method="POST">
                                    @csrf @method('DELETE')
                                    <button type="submit"
                                        onclick="return confirm('Delete {{ $section['label'] }}?')"
                                        class="w-10 h-10 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl border border-red-500/20 transition-all flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                    </button>
                                </form>
                            @else
                                <a href="{{ route('admin.visitor-hub.create') }}?slug={{ $section['slug'] }}"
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

    {{-- Custom Hub Sections --}}
    @php
        $standardSlugs = ['tariffs', 'park-rules', 'permits-visas', 'overview-2'];
        $extras = $pages->filter(fn($p) => !in_array($p->slug, $standardSlugs));
    @endphp

    @if($extras->count() > 0)
    <div>
        <div class="flex items-center gap-4 mb-8">
            <div class="h-px flex-1 bg-white/5"></div>
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Additional Planning Topics ({{ $extras->count() }})</p>
            <div class="h-px flex-1 bg-white/5"></div>
        </div>
        <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            @foreach($extras as $extra)
            <div class="group relative rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-tawa-gold/20 bg-white/[0.02] transition-all hover:-translate-y-1 hover:shadow-xl">
                <div class="p-6">
                    <h4 class="text-lg font-black text-white uppercase tracking-tight group-hover:text-tawa-gold transition-colors leading-tight mb-0.5">
                        {{ $extra->title }}
                    </h4>
                    <p class="text-[9px] text-white/30 font-bold tracking-widest uppercase mb-4">Slug: {{ $extra->slug }}</p>
                    <div class="flex gap-3">
                        <a href="{{ route('admin.visitor-hub.edit', $extra) }}"
                           class="flex-1 py-2.5 bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-white text-[9px] font-black uppercase tracking-widest rounded-xl border border-white/5 hover:border-tawa-gold transition-all text-center">
                            Edit
                        </a>
                        <form action="{{ route('admin.visitor-hub.destroy', $extra) }}" method="POST">
                            @csrf @method('DELETE')
                            <button type="submit" onclick="return confirm('Delete this section?')"
                                class="w-10 h-10 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl border border-red-500/20 transition-all flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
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
