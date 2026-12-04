@extends('layouts.admin')
@section('header', 'Plan to Visit & Tariffs Management')

@section('content')
<div class="animate-fade-up space-y-10">

    {{-- Main Header --}}
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-white/[0.04] via-white/[0.02] to-transparent p-8 rounded-[2.5rem] border border-white/5">
        <div>
            <div class="flex items-center gap-3 mb-2">
                <div class="w-12 h-12 rounded-2xl bg-tawa-gold/10 border border-tawa-gold/20 flex items-center justify-center text-2xl shadow-lg">
                    🗺️
                </div>
                <div>
                    <h2 class="text-3xl font-black text-white uppercase tracking-tight font-display">
                        Plan to <span class="text-tawa-gold">Visit</span>
                    </h2>
                    <p class="text-[10px] font-black text-white/40 uppercase tracking-[0.25em]">
                        Tariffs & Fees · Park Rules · Permits & Visas · Fee Calculator
                    </p>
                </div>
            </div>
        </div>
        <div class="flex items-center flex-wrap gap-3">
            <a href="{{ config('app.frontend_url', 'https://tawa.kija.co.tz') }}/plan-visit" target="_blank"
               class="inline-flex items-center gap-2 px-5 py-3 bg-white/5 hover:bg-white/10 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl border border-white/10 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                View Live Portal
            </a>
            <a href="{{ route('admin.visitor-hub.create') }}"
               class="inline-flex items-center gap-2 px-6 py-3 bg-tawa-gold text-tawa-green font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-xl shadow-tawa-gold/20">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
                New Topic
            </a>
        </div>
    </div>

    @if(session('success'))
        <div class="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 text-xs font-black uppercase tracking-widest flex items-center gap-3">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            ✓ {{ session('success') }}
        </div>
    @endif

    {{-- Quick Portal Summary Bar --}}
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <a href="{{ config('app.frontend_url', 'https://tawa.kija.co.tz') }}/tariffs" target="_blank"
           class="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 transition-all group flex items-center justify-between">
            <div>
                <span class="text-[9px] font-black uppercase tracking-widest text-emerald-400 block mb-1">Rates & Fees</span>
                <span class="text-sm font-black text-white group-hover:text-emerald-300">/tariffs ↗</span>
            </div>
            <span class="text-2xl group-hover:scale-110 transition-transform">💵</span>
        </a>
        <a href="{{ config('app.frontend_url', 'https://tawa.kija.co.tz') }}/rules" target="_blank"
           class="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-amber-500/30 transition-all group flex items-center justify-between">
            <div>
                <span class="text-[9px] font-black uppercase tracking-widest text-amber-400 block mb-1">Safety Code</span>
                <span class="text-sm font-black text-white group-hover:text-amber-300">/rules ↗</span>
            </div>
            <span class="text-2xl group-hover:scale-110 transition-transform">📜</span>
        </a>
        <a href="{{ config('app.frontend_url', 'https://tawa.kija.co.tz') }}/permits" target="_blank"
           class="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all group flex items-center justify-between">
            <div>
                <span class="text-[9px] font-black uppercase tracking-widest text-blue-400 block mb-1">Entry Documentation</span>
                <span class="text-sm font-black text-white group-hover:text-blue-300">/permits ↗</span>
            </div>
            <span class="text-2xl group-hover:scale-110 transition-transform">🛂</span>
        </a>
        <a href="{{ config('app.frontend_url', 'https://tawa.kija.co.tz') }}/plan-visit#calculator" target="_blank"
           class="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-purple-500/30 transition-all group flex items-center justify-between">
            <div>
                <span class="text-[9px] font-black uppercase tracking-widest text-purple-400 block mb-1">Instant Estimator</span>
                <span class="text-sm font-black text-white group-hover:text-purple-300">#calculator ↗</span>
            </div>
            <span class="text-2xl group-hover:scale-110 transition-transform">🧮</span>
        </a>
    </div>

    {{-- Core Plan to Visit Sections --}}
    <div>
        <div class="flex items-center gap-4 mb-8">
            <div class="h-px flex-1 bg-white/5"></div>
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-tawa-gold">Core Visitor Handbook Sections (Managed Below)</p>
            <div class="h-px flex-1 bg-white/5"></div>
        </div>

        @php
            $sections = [
                [
                    'slug'     => 'tariffs',
                    'label'    => 'Tariffs & Fees',
                    'desc'     => 'Complete breakdown of conservation fees, camping, vehicle entry, and activity costs.',
                    'liveUrl'  => '/tariffs',
                    'liveText' => 'View Rates',
                    'icon'     => '💵',
                    'color'    => 'emerald',
                    'badge'    => 'Schedule of Fees'
                ],
                [
                    'slug'     => 'park-rules',
                    'label'    => 'Park Rules',
                    'desc'     => 'Essential safety guidelines and conservation rules before entering any protected area.',
                    'liveUrl'  => '/rules',
                    'liveText' => 'Read Guidelines',
                    'icon'     => '📜',
                    'color'    => 'amber',
                    'badge'    => 'Safety Regulations'
                ],
                [
                    'slug'     => 'permits-visas',
                    'label'    => 'Permits & Visas',
                    'desc'     => 'Hunting permits, filming permits, and general tourism entry documentation requirements.',
                    'liveUrl'  => '/permits',
                    'liveText' => 'View Requirements',
                    'icon'     => '🛂',
                    'color'    => 'blue',
                    'badge'    => 'Official Clearances'
                ],
                [
                    'slug'     => 'fee-calculator',
                    'label'    => 'Fee Calculator',
                    'desc'     => 'Get an instant estimate for your trip cost — select activities, group size, and duration.',
                    'liveUrl'  => '/plan-visit#calculator',
                    'liveText' => 'Estimate Fees',
                    'icon'     => '🧮',
                    'color'    => 'purple',
                    'badge'    => 'Trip Cost Matrix'
                ],
                [
                    'slug'     => 'plan-visit',
                    'label'    => 'Plan Your Travel (Master Page)',
                    'desc'     => 'Master handbook header, hero banner image, visitor overview, and introductory narrative.',
                    'liveUrl'  => '/plan-visit',
                    'liveText' => 'Open Handbook',
                    'icon'     => '🗺️',
                    'color'    => 'tawa-gold',
                    'badge'    => 'Visitor Handbook'
                ],
            ];
        @endphp

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            @foreach($sections as $section)
                @php 
                    $page = $pages->firstWhere('slug', $section['slug']); 
                @endphp

                <div class="group relative rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between
                    {{ $page ? 'border-white/10 hover:border-tawa-gold/50 bg-white/[0.03]' : 'border-white/5 border-dashed bg-white/[0.01]' }}">

                    <div>
                        {{-- Top Image / Banner --}}
                        <div class="relative h-44 overflow-hidden bg-gradient-to-br from-white/10 to-transparent">
                            @if($page && $page->image)
                                <img src="{{ asset('storage/' . $page->image) }}"
                                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                                     alt="{{ $page->title }}">
                                <div class="absolute inset-0 bg-gradient-to-t from-[#0A0F0A] via-black/40 to-transparent"></div>
                            @else
                                <div class="w-full h-full flex items-center justify-center bg-white/[0.02]">
                                    <span class="text-6xl opacity-30 group-hover:scale-110 transition-transform">{{ $section['icon'] }}</span>
                                </div>
                                <div class="absolute inset-0 bg-gradient-to-t from-[#0A0F0A] via-black/50 to-transparent"></div>
                            @endif

                            {{-- Status Badge --}}
                            <div class="absolute top-4 left-4 flex items-center gap-2">
                                @if($page && $page->status === 'published')
                                    <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                        ● Published
                                    </span>
                                @elseif($page)
                                    <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-amber-500/20 text-amber-400 border border-amber-500/30">
                                        ○ Draft
                                    </span>
                                @else
                                    <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-white/10 text-white/40 border border-white/10">
                                        Auto-Created
                                    </span>
                                @endif
                                <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-white/10 text-white/70 backdrop-blur-md">
                                    {{ $section['badge'] }}
                                </span>
                            </div>

                            {{-- Icon Float --}}
                            <div class="absolute top-4 right-4">
                                <div class="w-10 h-10 rounded-2xl bg-black/60 backdrop-blur-md flex items-center justify-center text-xl border border-white/10 shadow-lg">
                                    {{ $section['icon'] }}
                                </div>
                            </div>
                        </div>

                        {{-- Card Content --}}
                        <div class="p-7">
                            <div class="flex items-center justify-between mb-2">
                                <span class="text-[9px] font-black text-tawa-gold uppercase tracking-[0.2em]">Slug: {{ $section['slug'] }}</span>
                                <a href="{{ config('app.frontend_url', 'https://tawa.kija.co.tz') }}{{ $section['liveUrl'] }}" target="_blank"
                                   class="text-[9px] font-bold text-white/40 hover:text-white uppercase tracking-widest flex items-center gap-1 transition-colors">
                                    {{ $section['liveText'] }} ↗
                                </a>
                            </div>

                            <h3 class="text-xl font-black text-white uppercase tracking-tight group-hover:text-tawa-gold transition-colors leading-tight mb-2 font-display">
                                {{ $page ? $page->title : $section['label'] }}
                            </h3>

                            <p class="text-xs text-white/50 leading-relaxed line-clamp-3 mb-6">
                                {{ $page && $page->meta_description ? $page->meta_description : $section['desc'] }}
                            </p>

                            @if($page)
                                <div class="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[9px] mb-6">
                                    <span class="text-white/40 font-mono">Updated: {{ $page->updated_at->format('M d, Y · H:i') }}</span>
                                    @if(!empty($page->photos) && count($page->photos) > 0)
                                        <span class="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 font-bold uppercase tracking-wider">
                                            📸 {{ count($page->photos) }} Photos
                                        </span>
                                    @elseif($section['slug'] === 'tariffs')
                                        <span class="px-2 py-0.5 rounded-md bg-white/10 text-white/50 font-medium">
                                            📸 0 Photos
                                        </span>
                                    @endif
                                </div>
                            @endif
                        </div>
                    </div>

                    {{-- Actions Bar --}}
                    <div class="px-7 pb-7 pt-0">
                        @if($page)
                            <div class="flex items-center gap-3">
                                <a href="{{ route('admin.visitor-hub.edit', $page->id) }}"
                                   class="flex-1 py-3 bg-tawa-gold hover:bg-white text-tawa-green text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl transition-all text-center shadow-lg shadow-tawa-gold/10">
                                    ✏️ Edit Content & Rates
                                </a>
                                <a href="{{ config('app.frontend_url', 'https://tawa.kija.co.tz') }}{{ $section['liveUrl'] }}" target="_blank"
                                   title="Open Live Public Page"
                                   class="w-12 h-12 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-2xl border border-white/10 transition-all flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                                </a>
                            </div>
                        @else
                            <a href="{{ route('admin.visitor-hub.create') }}?slug={{ $section['slug'] }}"
                               class="block w-full py-3 bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl border border-white/10 transition-all text-center">
                                + Create {{ $section['label'] }}
                            </a>
                        @endif
                    </div>

                </div>
            @endforeach
        </div>
    </div>

    {{-- Extra Custom Planning Topics (if any exist) --}}
    @if(isset($extras) && $extras->count() > 0)
    <div class="pt-8">
        <div class="flex items-center gap-4 mb-8">
            <div class="h-px flex-1 bg-white/5"></div>
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Additional Visitor Planning Articles ({{ $extras->count() }})</p>
            <div class="h-px flex-1 bg-white/5"></div>
        </div>

        <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            @foreach($extras as $extra)
            <div class="group relative rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-tawa-gold/30 bg-white/[0.02] p-7 transition-all flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-[8px] font-black text-tawa-gold uppercase tracking-widest">Custom: {{ $extra->slug }}</span>
                        <span class="px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest {{ $extra->status==='published' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400' }}">
                            {{ $extra->status }}
                        </span>
                    </div>
                    <h4 class="text-lg font-black text-white uppercase tracking-tight group-hover:text-tawa-gold transition-colors leading-tight mb-2">
                        {{ $extra->title }}
                    </h4>
                    <p class="text-xs text-white/40 line-clamp-2 mb-4">{{ $extra->meta_description ?: 'Custom visitor resource' }}</p>
                </div>
                <div class="flex items-center gap-3 pt-4 border-t border-white/5">
                    <a href="{{ route('admin.visitor-hub.edit', $extra->id) }}"
                       class="flex-1 py-2.5 bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-white text-[9px] font-black uppercase tracking-widest rounded-xl transition-all text-center border border-white/10">
                        Edit
                    </a>
                    <form action="{{ route('admin.visitor-hub.destroy', $extra->id) }}" method="POST">
                        @csrf @method('DELETE')
                        <button type="submit" onclick="return confirm('Delete this custom topic?')"
                                class="w-10 h-10 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl border border-red-500/20 transition-all flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                    </form>
                </div>
            </div>
            @endforeach
        </div>
    </div>
    @endif

</div>
@endsection
