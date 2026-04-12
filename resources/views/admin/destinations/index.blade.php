@extends('layouts.admin')

@section('header', 'Content Inventory')

@section('content')
<div class="animate-fade-up mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white/5 border border-white/5 rounded-[2rem] shadow-2xl relative overflow-hidden backdrop-blur-md">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-gold/5 blur-3xl rounded-full"></div>
    <div class="relative z-10">
        <h2 class="text-3xl font-display font-black text-white tracking-tight">Content Inventory</h2>
        <p class="text-sm font-semibold text-white/40 mt-1">Central repository for all managed wildlife areas.</p>
    </div>
    <div class="flex items-center gap-4 relative z-10">
        <div class="px-5 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4 shadow-inner">
            <span class="text-[10px] font-black text-white/30 uppercase tracking-widest leading-none">Global Coverage</span>
            <span class="text-xl font-display font-black text-tawa-gold leading-none">{{ count($destinations) }} Units</span>
        </div>
        <a href="{{ route('admin.destinations.create') }}" class="px-6 py-3.5 bg-tawa-gold text-tawa-green font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-xl">Integrate New Unit</a>
    </div>
</div>

<style>
    details > summary {
        list-style: none;
    }
    details > summary::-webkit-details-marker {
        display: none;
    }
</style>

@if(count($destinations) > 0)
    <div class="space-y-6">
        @php
            $groupedDestinations = collect($destinations)->groupBy('zone_slug');
        @endphp

        @foreach($groupedDestinations as $zoneSlug => $dests)
            @php
                $zoneName = 'Unassigned Units';
                if ($zoneSlug) {
                    $zone = \App\Models\Zone::where('slug', $zoneSlug)->first();
                    $zoneName = $zone ? $zone->name : strtoupper(str_replace('_', ' ', $zoneSlug));
                }
            @endphp
            
            <details class="group bg-white/[0.02] border border-white/5 rounded-[2.5rem] overflow-hidden backdrop-blur-md shadow-2xl">
                <summary class="cursor-pointer p-6 md:p-8 flex items-center justify-between transition-all hover:bg-white/[0.02]">
                    <div class="flex items-center gap-6">
                        <div class="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-tawa-gold shadow-inner flex-shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <div>
                            <h3 class="text-xl md:text-2xl font-display font-black text-white tracking-tight group-open:text-tawa-gold transition-colors">{{ $zoneName }}</h3>
                            <p class="text-[10px] md:text-xs font-black uppercase tracking-widest text-white/40 mt-1">{{ count($dests) }} Protected {{ count($dests) === 1 ? 'Area' : 'Areas' }}</p>
                        </div>
                    </div>
                    <div class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-open:rotate-180 transition-transform duration-300 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white/40 group-open:text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </div>
                </summary>
                
                <div class="p-6 md:p-8 pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 border-t border-white/5 bg-black/20">
                    @foreach($dests as $dest)
                        <div class="group rounded-[2rem] bg-white/[0.03] border border-white/5 overflow-hidden flex flex-col relative shadow-xl hover:shadow-2xl transition-all">
                            <!-- Image Area -->
                            <div class="h-56 relative bg-white/5 overflow-hidden">
                                @if($dest->image)
                                    <img src="{{ $dest->image }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="{{ $dest->name }}">
                                @else
                                    <div class="w-full h-full flex items-center justify-center text-white/5">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    </div>
                                @endif
                                <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-all"></div>
                                
                                <div class="absolute top-4 right-4">
                                    <span class="px-3 py-1 rounded-full bg-tawa-gold/90 backdrop-blur-md text-tawa-green text-[9px] font-black uppercase tracking-widest shadow-lg border border-white/10">
                                        {{ $dest->category ?? 'General' }}
                                    </span>
                                </div>
                                
                                <div class="absolute bottom-4 left-5 right-5">
                                    <h4 class="text-xl font-display font-black text-white leading-tight line-clamp-1 group-hover:text-tawa-gold transition-colors">{{ $dest->name }}</h4>
                                    <p class="text-[9px] font-black text-white/50 uppercase tracking-widest mt-1">
                                        {{ $dest->area ?? 'Expansive Area' }}
                                    </p>
                                </div>
                            </div>
                            
                            <div class="p-6 flex-1 flex flex-col">
                                <p class="text-xs font-medium text-white/40 line-clamp-2 leading-relaxed mb-6">{{ $dest->description ?? 'No public briefing available.' }}</p>
                                
                                <div class="mt-auto">
                                    <a href="{{ route('admin.destinations.edit', $dest) }}" class="flex items-center justify-center gap-2 px-6 py-3 bg-white/5 text-white border border-white/10 font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-tawa-gold hover:text-tawa-green hover:border-transparent transition-all shadow-md">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                        Edit Properties
                                    </a>
                                </div>
                            </div>
                        </div>
                    @endforeach
                </div>
            </details>
        @endforeach
    </div>
@else
    <div class="col-span-full py-24 bg-white/5 rounded-[3rem] border border-white/5 flex flex-col items-center justify-center text-center shadow-2xl backdrop-blur-xl animate-fade-up">
        <div class="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center text-white/10 mb-6 border border-white/5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
        </div>
        <h4 class="text-xl font-display font-black text-white/40 uppercase tracking-widest">Inventory Status: Dormant</h4>
        <p class="text-xs font-bold text-white/20 mt-4 max-w-xs mx-auto leading-relaxed">No destination units have been integrated or assigned to your operational sector yet.</p>
        <a href="{{ route('admin.destinations.create') }}" class="mt-8 px-8 py-4 bg-tawa-gold text-tawa-green font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-xl">Integrate First Unit</a>
    </div>
@endif
@endsection
