@extends('layouts.admin')

@section('header', 'Zone Strategic Command')

@section('content')
<div class="animate-fade-up">
    <!-- Main Command Banner -->
    <div class="mb-10 flex flex-col md:flex-row items-center justify-between gap-8 p-10 bg-white/5 border border-white/5 rounded-[2.5rem] shadow-2xl backdrop-blur-md relative overflow-hidden">
        <div class="absolute top-0 right-0 w-96 h-96 bg-tawa-gold/10 blur-[100px] rounded-full -mr-20 -mt-20"></div>
        <div class="relative z-10">
            <h2 class="text-4xl font-display font-black text-white tracking-tight uppercase">Zone Strategic Command</h2>
            <p class="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mt-3 flex items-center gap-3">
                <span class="w-1.5 h-1.5 rounded-full bg-tawa-gold animate-pulse"></span>
                Regional Operational Control Center
            </p>
        </div>
        <div class="relative z-10 hidden md:block">
            <div class="bg-tawa-gold/10 border border-tawa-gold/20 px-6 py-4 rounded-2xl backdrop-blur-xl">
                <span class="text-[10px] font-black text-tawa-gold uppercase tracking-[0.2em]">Operational Status: Active</span>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <!-- Zone Main Page Configuration -->
        <div class="bg-white/5 p-10 rounded-[2.5rem] border border-white/5 shadow-2xl backdrop-blur-md relative overflow-hidden group">
            <h3 class="text-xl font-display font-black text-white mb-4 uppercase tracking-tight">Main Narrative Control</h3>
            <p class="text-white/40 font-bold text-xs uppercase tracking-widest leading-relaxed mb-8">Update institutional profiles, command staff details, and historical data for regional units.</p>
            
            <div class="space-y-4">
                @forelse($zones as $index => $zone)
                    <a href="{{ route('admin.zones.edit', $zone) }}" class="animate-fade-up delay-{{ ($index % 3) + 1 }} flex items-center justify-between p-6 rounded-2xl bg-white/5 hover:bg-tawa-gold/10 border border-white/5 hover:border-tawa-gold/30 group/item transition-all shadow-xl">
                        <div>
                            <h4 class="font-display font-black text-lg text-white group-hover/item:text-tawa-gold transition-colors">{{ $zone->name }}</h4>
                            <p class="text-[9px] text-white/20 font-black uppercase tracking-[0.2em] mt-1 group-hover/item:text-white/40">Regional Control Domain</p>
                        </div>
                        <div class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20 group-hover/item:text-tawa-gold group-hover/item:translate-x-1 transition-all border border-white/10 group-hover/item:border-tawa-gold/20">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                        </div>
                    </a>
                @empty
                    <div class="p-10 text-center text-white/20 bg-black/20 rounded-2xl border border-white/5 border-dashed">
                        <p class="font-black uppercase tracking-widest text-xs">No command zones assigned.</p>
                    </div>
                @endforelse
            </div>
        </div>

        <!-- Infrastructure Assets -->
        <div class="bg-white/5 p-10 rounded-[2.5rem] border border-white/5 shadow-2xl backdrop-blur-md flex flex-col">
            <div class="mb-8">
                <h3 class="text-xl font-display font-black text-white tracking-tight uppercase">Infrastructure Assets</h3>
                <p class="text-[10px] font-black text-white/30 mt-3 uppercase tracking-[0.2em] leading-relaxed">System oversight for protected areas, wildlife corridors, and tourism destinations within jurisdiction.</p>
            </div>
            
            <div class="flex-1 h-[400px] overflow-y-auto pr-4 space-y-4 custom-scrollbar">
                @forelse($destinations as $index => $dest)
                    <a href="{{ route('admin.destinations.edit', $dest) }}" class="animate-fade-up delay-{{ ($index % 5) + 1 }} flex items-center gap-6 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-tawa-gold/40 hover:bg-white/[0.08] transition-all group shadow-xl">
                        <div class="w-14 h-14 rounded-2xl bg-black/40 overflow-hidden border border-white/10 flex-shrink-0 shadow-2xl group-hover:scale-105 transition-transform duration-500">
                            @if($dest->image)
                                <img src="{{ $dest->image }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-80 group-hover:opacity-100">
                            @else
                                <div class="w-full h-full bg-white/5 flex items-center justify-center text-[10px] text-white/10 font-black">NULL</div>
                            @endif
                        </div>
                        <div class="flex-1 min-w-0">
                            <h4 class="text-sm font-black text-white uppercase tracking-tight group-hover:text-tawa-gold transition-colors truncate">{{ $dest->name }}</h4>
                            <div class="flex items-center gap-3 mt-1.5 text-[9px] font-black uppercase tracking-widest">
                                <span class="text-white/30">{{ $dest->category ?? 'General Asset' }}</span>
                                @if(!$dest->zone_slug)
                                    <span class="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                                    <span class="text-red-400 italic">Unmapped</span>
                                @elseif(auth()->user()->isAdmin())
                                    <span class="bg-tawa-gold/10 text-tawa-gold px-2 py-0.5 rounded border border-tawa-gold/20 shadow-lg shadow-gold/5">{{ $dest->zone_slug }}</span>
                                @endif
                            </div>
                        </div>
                        <div class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/10 group-hover:text-tawa-gold transition-all transform group-hover:translate-x-1 border border-white/5 group-hover:border-tawa-gold/20">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" /></svg>
                        </div>
                    </a>
                @empty
                    @if(auth()->user()->isAdmin())
                        <div class="py-20 text-center bg-black/20 rounded-3xl border border-dashed border-white/10">
                            <p class="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">No property assets detected in system inventory.</p>
                        </div>
                    @else
                        <div class="py-20 bg-black/20 rounded-3xl border border-dashed border-white/10 p-10 text-center">
                            <div class="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/10 mx-auto mb-6 border border-white/5 shadow-2xl">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <p class="text-xs font-black text-white/30 uppercase tracking-[0.2em] leading-relaxed">No infrastructure units assigned to your command profile.</p>
                            <p class="text-[9px] font-bold text-white/20 mt-4 uppercase tracking-widest">Contact Headquarters Systems Admin for unit mapping.</p>
                        </div>
                    @endif
                @endforelse
            </div>
            
            @if(auth()->user()->isAdmin())
            <div class="mt-10 pt-8 border-t border-white/5">
                <a href="{{ route('admin.destinations.index') }}" class="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-tawa-gold text-tawa-green font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-white hover:text-tawa-green transition-all shadow-xl shadow-gold/10">
                    Inventory Cross-Assignment Terminal
                </a>
            </div>
            @endif
        </div>
    </div>
</div>
@endsection
