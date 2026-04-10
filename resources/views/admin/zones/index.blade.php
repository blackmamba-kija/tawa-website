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

    <!-- Protected Areas Management section -->
    <div class="dashboard-card p-8 rounded-[2.5rem] bg-white border border-gray-100 shadow-sm relative overflow-hidden">
        <h3 class="text-2xl font-display font-black text-tawa-green mb-4">Manage Protected Areas</h3>
        <p class="text-gray-500 font-medium mb-6">Select a protected area found in your zone to manage its About, Gallery, News, Tours, and Contact details.</p>
        
        <div class="h-[300px] overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            @forelse($destinations as $dest)
                <a href="{{ route('admin.destinations.edit', $dest) }}" class="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-tawa-green/5 border border-gray-100 group transition-all">
                    <div class="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-gray-200">
                        @if($dest->image)
                            <img src="{{ $dest->image }}" class="w-full h-full object-cover">
                        @endif
                    </div>
                    <div class="flex-1">
                        <h4 class="font-black text-sm text-tawa-green line-clamp-1 group-hover:text-tawa-gold transition-colors">{{ $dest->name }}</h4>
                        <p class="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">{{ $dest->category ?? 'Protected Area' }}</p>
                    </div>
                    <div class="px-3 py-1.5 bg-white rounded-lg text-[10px] font-black text-tawa-green group-hover:bg-tawa-green group-hover:text-white transition-all shadow-sm">
                        Edit
                    </div>
                </a>
            @empty
                <div class="p-6 text-center text-gray-400 bg-gray-50 rounded-2xl">
                    <p class="font-bold text-sm">No protected areas assigned to your zone.</p>
                </div>
            @endforelse
        </div>
    </div>
</div>

<style>
    .custom-scrollbar::-webkit-scrollbar { width: 6px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0, 0, 0, 0.05); border-radius: 10px; }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(75, 119, 46, 0.2); }
</style>
@endsection
