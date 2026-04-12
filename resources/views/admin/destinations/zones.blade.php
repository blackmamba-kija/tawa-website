@extends('layouts.admin')

@section('header', 'Conservation Zones')

@section('content')
<div class="animate-fade-up mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white/5 border border-white/5 rounded-[2rem] shadow-2xl relative overflow-hidden backdrop-blur-md">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-gold/5 blur-3xl rounded-full"></div>
    <div class="relative z-10">
        <h2 class="text-3xl font-display font-black text-white tracking-tight">Conservation Zones</h2>
        <p class="text-sm font-semibold text-white/40 mt-1">Select an operational sector to view its protected areas.</p>
    </div>
    <div class="flex items-center gap-4 relative z-10">
        <div class="px-5 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4 shadow-inner">
            <span class="text-[10px] font-black text-white/30 uppercase tracking-widest leading-none">Total Sectors</span>
            <span class="text-xl font-display font-black text-tawa-gold leading-none">{{ count($zones) }}</span>
        </div>
    </div>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
    @forelse($zones as $index => $zone)
        <a href="{{ route('admin.destinations.index', ['zone' => $zone->slug]) }}" class="animate-fade-up delay-{{ ($index % 3) + 1 }} group rounded-[2.5rem] bg-white/[0.03] hover:bg-white/5 border border-white/5 hover:border-tawa-gold/30 overflow-hidden flex flex-col relative shadow-2xl backdrop-blur-md transition-all duration-300">
            <!-- Icon / Badge Area -->
            <div class="p-8 pb-4 flex items-center justify-between">
                <div class="w-16 h-16 rounded-2xl bg-tawa-gold/10 flex items-center justify-center text-tawa-gold shadow-inner border border-tawa-gold/20 group-hover:scale-110 transition-transform duration-500">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <div class="text-right">
                    <span class="px-4 py-1.5 rounded-full bg-white/5 text-white/40 group-hover:text-tawa-gold group-hover:bg-tawa-gold/10 text-[10px] font-black uppercase tracking-widest border border-white/10 transition-all">
                        {{ $zone->destinations_count ?? $zone->destinations()->count() }} Units
                    </span>
                </div>
            </div>
            
            <div class="p-8 pt-4 flex-1 flex flex-col">
                <h3 class="text-2xl font-display font-black text-white leading-tight mb-2 group-hover:text-tawa-gold transition-colors">{{ $zone->name }}</h3>
                <p class="text-sm font-medium text-white/40 line-clamp-2 leading-relaxed">{{ $zone->description ?? 'Centralized command sub-sector.' }}</p>
                
                <div class="mt-8 flex items-center text-xs font-black text-tawa-gold uppercase tracking-[0.2em] gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    Open Sector <span class="text-lg leading-none">&rarr;</span>
                </div>
            </div>
        </a>
    @empty
        <div class="col-span-full py-24 bg-white/5 rounded-[3rem] border border-white/5 flex flex-col items-center justify-center text-center shadow-2xl backdrop-blur-xl animate-fade-up">
            <h4 class="text-xl font-display font-black text-white/40 uppercase tracking-widest">No Sectors Found</h4>
        </div>
    @endforelse

    {{-- Fallback Card for Unassigned Destinations (Legacy Data) --}}
    @if(auth()->user()->isAdmin())
    <a href="{{ route('admin.destinations.index', ['zone' => 'unassigned']) }}" class="animate-fade-up delay-4 group rounded-[2.5rem] bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 hover:border-red-500/30 overflow-hidden flex flex-col relative shadow-2xl backdrop-blur-md transition-all duration-300">
        <div class="p-8 pb-4 flex items-center justify-between">
            <div class="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 shadow-inner border border-red-500/20 group-hover:scale-110 transition-transform duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            </div>
            <div class="text-right">
                <span class="px-4 py-1.5 rounded-full bg-white/5 text-white/40 group-hover:text-red-400 group-hover:bg-red-500/10 text-[10px] font-black uppercase tracking-widest border border-white/10 transition-all">
                    Pending Assignment
                </span>
            </div>
        </div>
        
        <div class="p-8 pt-4 flex-1 flex flex-col">
            <h3 class="text-2xl font-display font-black text-white leading-tight mb-2 group-hover:text-red-400 transition-colors">Unassigned Units</h3>
            <p class="text-sm font-medium text-white/40 line-clamp-2 leading-relaxed">Protected areas created before sectors were established, pending assignment.</p>
            
            <div class="mt-8 flex items-center text-xs font-black text-red-500 uppercase tracking-[0.2em] gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                Review Units <span class="text-lg leading-none">&rarr;</span>
            </div>
        </div>
    </a>
    @endif
</div>
@endsection
