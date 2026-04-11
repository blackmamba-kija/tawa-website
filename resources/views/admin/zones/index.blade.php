@extends('layouts.admin')

@section('header', 'Zone Management')

@section('content')
<div class="mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white border border-gray-100 rounded-[2rem] shadow-xl shadow-gray-200/50 relative overflow-hidden">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-gold/5 blur-3xl rounded-full"></div>
    <div class="relative z-10">
        <h2 class="text-3xl font-display font-black text-tawa-green tracking-tight">Zone Command Control</h2>
        <p class="text-sm font-semibold text-gray-500 mt-1">Manage zone home page content and its protected areas.</p>
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
    <!-- Zone Home Page Management section -->
    <div class="dashboard-card p-8 rounded-[2.5rem] bg-white border border-gray-100 shadow-sm relative overflow-hidden">
        <h3 class="text-2xl font-display font-black text-tawa-green mb-4">Manage Zone Main Page</h3>
        <p class="text-gray-500 font-medium mb-6">Select a zone assigned to you to update its description, history, and zone commander details.</p>
        
        <div class="space-y-4">
            @forelse($zones as $zone)
                <a href="{{ route('admin.zones.edit', $zone) }}" class="flex items-center justify-between p-5 rounded-2xl bg-gray-50 hover:bg-tawa-green/5 border border-gray-100 group transition-all">
                    <div>
                        <h4 class="font-black text-lg text-tawa-green group-hover:text-tawa-gold transition-colors">{{ $zone->name }}</h4>
                        <p class="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">Zone Control Page</p>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-300 group-hover:text-tawa-gold group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
                </a>
            @empty
                <div class="p-6 text-center text-gray-400 bg-gray-50 rounded-2xl">
                    <p class="font-bold text-sm">No zones assigned to your account.</p>
                </div>
            @endforelse
        </div>
    </div>

    <!-- Manage Protected Areas -->
    <div class="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col">
        <div class="mb-6 flex items-center justify-between">
            <div>
                <h3 class="text-lg font-display font-black text-tawa-green tracking-tight uppercase">Manage Protected Areas</h3>
                <p class="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest leading-relaxed">Select a protected area found in your zone to manage its About, Gallery, News, Tours, and Contact details.</p>
            </div>
        </div>
        
        <div class="h-[350px] overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            @forelse($destinations as $dest)
                <a href="{{ route('admin.destinations.edit', $dest) }}" class="flex items-center gap-4 p-4 rounded-2xl bg-tawa-cream/30 border border-gray-100 hover:border-tawa-gold transition-all group shadow-sm">
                    <div class="w-12 h-12 rounded-xl bg-white overflow-hidden border border-gray-100 flex-shrink-0">
                        @if($dest->image)
                            <img src="{{ $dest->image }}" class="w-full h-full object-cover">
                        @else
                            <div class="w-full h-full bg-gray-50 flex items-center justify-center text-[10px] text-gray-200 font-black">NA</div>
                        @endif
                    </div>
                    <div class="flex-1 min-w-0">
                        <h4 class="text-sm font-black text-tawa-green uppercase tracking-tight group-hover:text-tawa-gold transition-colors truncate">{{ $dest->name }}</h4>
                        <div class="flex items-center gap-2 mt-0.5">
                            <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{{ $dest->category ?? 'General Unit' }}</span>
                            @if(!$dest->zone_slug)
                                <span class="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
                                <span class="text-[8px] font-black text-red-400 uppercase tracking-widest italic font-bold">Needs Zone Assignment</span>
                            @elseif(auth()->user()->isAdmin())
                                <span class="text-[8px] font-black text-tawa-gold uppercase tracking-widest bg-tawa-gold/10 px-1.5 py-0.5 rounded-md">{{ strtoupper($dest->zone_slug) }}</span>
                            @endif
                        </div>
                    </div>
                    <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-tawa-green shadow-sm opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" /></svg>
                    </div>
                </a>
            @empty
                @if(auth()->user()->isAdmin())
                    <div class="py-12 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                        <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">No Property Assets Found</p>
                    </div>
                @else
                    <div class="py-12 bg-gray-50 rounded-3xl border border-dashed border-gray-200 p-8 text-center">
                        <div class="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray-200 mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <p class="text-xs font-black text-gray-400 uppercase tracking-widest leading-relaxed">No protected areas assigned to your zone account.</p>
                        <p class="text-[10px] font-semibold text-gray-400 mt-2">Please contact the Headquarters Administrator to have your properties mapped to your command unit.</p>
                    </div>
                @endif
            @endforelse
        </div>
        
        @if(auth()->user()->isAdmin())
        <div class="mt-6 pt-6 border-t border-gray-50">
            <a href="{{ route('admin.destinations.index') }}" class="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-tawa-cream text-tawa-green font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-tawa-gold hover:text-white transition-all">
                Assign Existing Units to Zones
            </a>
        </div>
        @endif
    </div>
</div>

<style>
    .custom-scrollbar::-webkit-scrollbar { width: 6px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0, 0, 0, 0.05); border-radius: 10px; }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(75, 119, 46, 0.2); }
</style>
@endsection
