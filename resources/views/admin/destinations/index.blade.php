@extends('layouts.admin')

@section('header', 'Content Inventory')

@section('content')
<div class="mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white border border-gray-100 rounded-[2rem] shadow-xl shadow-gray-200/50 relative overflow-hidden">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-gold/5 blur-3xl rounded-full"></div>
    <div class="relative z-10">
        <h2 class="text-3xl font-display font-black text-tawa-green tracking-tight">Destinations & Conservation Units</h2>
        <p class="text-sm font-semibold text-gray-500 mt-1">Central repository for all managed wildlife areas.</p>
    </div>
    <div class="flex items-center gap-3 relative z-10">
        <div class="px-5 py-3 bg-tawa-cream rounded-2xl border border-gray-100 flex items-center gap-3 shadow-sm">
            <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Global Coverage</span>
            <span class="text-xl font-display font-black text-tawa-green leading-none">{{ count($destinations) }}</span>
        </div>
    </div>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    @forelse($destinations as $dest)
        <div class="dashboard-card group rounded-[2.5rem] bg-white border border-gray-100 overflow-hidden flex flex-col relative">
            <!-- Image Area -->
            <div class="h-64 relative bg-gray-100 overflow-hidden">
                @if($dest->image)
                    <img src="{{ $dest->image }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="{{ $dest->name }}">
                @endif
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                <div class="absolute top-6 right-6">
                    <span class="px-4 py-1.5 rounded-full bg-tawa-gold text-tawa-green text-[10px] font-black uppercase tracking-widest shadow-lg">
                        {{ $dest->category ?? 'General' }}
                    </span>
                </div>
                
                <div class="absolute bottom-6 left-6 right-6">
                    <h3 class="text-2xl font-display font-black text-white leading-tight line-clamp-1 group-hover:text-tawa-gold transition-colors">{{ $dest->name }}</h3>
                    <div class="flex items-center justify-between mt-1">
                        <p class="text-[10px] font-black text-white/60 uppercase tracking-widest flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                            {{ $dest->area ?? 'Expansive Area' }}
                        </p>
                        @if($dest->zone_slug)
                            <span class="text-[9px] font-black text-tawa-gold uppercase tracking-[0.2em] bg-black/40 px-3 py-1 rounded-lg backdrop-blur-sm border border-white/10">
                                {{ strtoupper($dest->zone_slug) }} ZONE
                            </span>
                        @else
                            <span class="text-[9px] font-black text-red-400 uppercase tracking-[0.2em] bg-red-500/10 px-3 py-1 rounded-lg backdrop-blur-sm border border-red-500/20">
                                UNASSIGNED
                            </span>
                        @endif
                    </div>
                </div>
            </div>
            
            <div class="p-8 flex-1 flex flex-col">
                <p class="text-sm font-medium text-gray-500 line-clamp-2 leading-relaxed mb-8">{{ $dest->description ?? 'No public briefing available.' }}</p>
                
                <div class="mt-auto grid grid-cols-2 gap-4">
                    <a href="{{ route('admin.destinations.edit', $dest) }}" class="col-span-2 flex items-center justify-center gap-3 px-8 py-4 bg-tawa-green text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-tawa-green-light transition-all shadow-xl shadow-tawa-green/10">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        Edit Property
                    </a>
                </div>
            </div>
        </div>
    @empty
        <div class="col-span-full py-24 bg-white rounded-[3rem] border border-gray-100 flex flex-col items-center justify-center text-center shadow-xl shadow-gray-200/30">
            <div class="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center text-gray-200 mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
            </div>
            <h4 class="text-xl font-display font-black text-gray-400">Inventory Status: Empty</h4>
            <p class="text-sm font-semibold text-gray-300 mt-1 max-w-xs">You have haven't been assigned any destination units for management.</p>
        </div>
    @endforelse
</div>
@endsection
