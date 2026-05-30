@extends('layouts.admin')

@section('header', 'Operational console')

@section('content')
<style>
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-up { animation: fadeInUp 0.6s ease-out forwards; }
    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.2s; }
    .delay-3 { animation-delay: 0.3s; }
</style>

<!-- Operational Header -->
<div class="animate-fade-up mb-10 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#1A3A1F] via-[#2E4A30] to-[#1A2A1B] p-10 relative text-white shadow-2xl">
    <div class="absolute top-0 right-0 w-1/2 h-full bg-tawa-gold opacity-10 blur-[100px] -rotate-12 translate-x-1/4"></div>
    <div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="max-w-xl">
            <span class="inline-block px-4 py-1.5 rounded-full bg-tawa-gold/20 text-tawa-gold text-[10px] font-black uppercase tracking-[0.2em] mb-4 border border-tawa-gold/30">Zonal Command</span>
            <h2 class="text-4xl font-display font-black tracking-tight mb-4">Node Access <span class="text-tawa-gold">Terminal</span></h2>
            <p class="text-white/60 font-medium leading-relaxed">Manage conservation assets and media streams for your authorized sectors. Your access level allows for direct content refinement.</p>
        </div>
        <div class="flex gap-4">
            <div class="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 text-center min-w-[140px]">
                <p class="text-[10px] font-black text-tawa-gold uppercase tracking-widest mb-1">Managed Units</p>
                <p class="text-3xl font-black">{{ $stats['destinations'] }}</p>
            </div>
        </div>
    </div>
</div>

{{-- ===== AUTHORIZED MODULES ===== --}}
<div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
    @php
        $modules = [];
        if($stats['has_news']) $modules[] = ['title' => 'News Centre', 'icon' => 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2zM14 2v4h4', 'color' => 'blue'];
        if($stats['has_announcements']) $modules[] = ['title' => 'Bulletin', 'icon' => 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9', 'color' => 'amber'];
        if($stats['has_media']) $modules[] = ['title' => 'Media Vault', 'icon' => 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', 'color' => 'emerald'];
        if($stats['has_publications']) $modules[] = ['title' => 'Library', 'icon' => 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332 0.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332 0.477-4.5 1.253', 'color' => 'orange'];
    @endphp

    @foreach($modules as $index => $mod)
    <a href="{{ route('admin.media-centre.index') }}" class="animate-fade-up delay-{{ $index+1 }} p-6 bg-white/5 border border-white/5 rounded-[2rem] hover:bg-white/10 hover:border-tawa-gold/30 transition-all group overflow-hidden relative shadow-2xl">
        <div class="absolute -right-4 -top-4 w-16 h-16 bg-{{ $mod['color'] }}-500/10 rounded-full blur-xl group-hover:bg-{{ $mod['color'] }}-500/20 transition-all"></div>
        <div class="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white/60 mb-4 group-hover:bg-{{ $mod['color'] }}-500 group-hover:text-white transition-all shadow-inner border border-white/10">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{{ $mod['icon'] }}" /></svg>
        </div>
        <h4 class="font-display font-black text-white group-hover:text-tawa-gold transition-colors">{{ $mod['title'] }}</h4>
        <p class="text-[9px] font-black text-white/30 mt-1 uppercase tracking-widest">Authorized Access</p>
    </a>
    @endforeach
</div>

<div class="animate-fade-up delay-3 px-8 mb-6">
    <h3 class="text-xl font-display font-black text-white tracking-tight flex items-center gap-3">
        <span class="w-8 h-px bg-tawa-gold/30"></span>
        Assigned Inventory
    </h3>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    @forelse($destinations as $index => $dest)
        <div class="animate-fade-up delay-{{ ($index % 3) + 1 }} group rounded-[2.5rem] bg-white/[0.03] border border-white/5 overflow-hidden flex flex-col relative shadow-2xl backdrop-blur-md">
            <div class="h-56 relative bg-white/5 overflow-hidden">
                @if($dest->image)
                    <img src="{{ $dest->image }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="{{ $dest->name }}">
                @endif
                <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-all"></div>
                
                <div class="absolute top-6 right-6">
                    <span class="px-4 py-1.5 rounded-full bg-tawa-gold/90 backdrop-blur-md text-tawa-green text-[9px] font-black uppercase tracking-widest shadow-lg">
                        {{ $dest->category ?? 'Operational Unit' }}
                    </span>
                </div>
                
                <div class="absolute bottom-6 left-6 right-6">
                    <h3 class="text-xl font-display font-black text-white leading-tight group-hover:text-tawa-gold transition-colors">{{ $dest->name }}</h3>
                    <div class="flex items-center gap-4 mt-2">
                        <div class="flex items-center gap-1.5 text-white/50 text-[9px] font-black uppercase tracking-widest">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            {{ $dest->gallery()->count() }} Assets
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="p-8 flex-1 flex flex-col">
                <p class="text-xs font-semibold text-white/50 line-clamp-3 leading-relaxed mb-8">{{ $dest->description ?? 'Unit mapping complete. Awaiting further intelligence.' }}</p>
                
                <div class="mt-auto">
                    <a href="{{ route('admin.destinations.edit', $dest) }}" class="flex items-center justify-center gap-3 w-full py-4 bg-tawa-gold text-tawa-green font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-white hover:shadow-tawa-gold/20 transition-all shadow-xl">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        Intelligence Update
                    </a>
                </div>
            </div>
        </div>
    @empty
        <div class="col-span-full py-24 bg-white/5 rounded-[3rem] border-2 border-dashed border-white/5 flex flex-col items-center justify-center text-center">
            <div class="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-white/10 mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <h4 class="text-xl font-display font-black text-white/20 uppercase tracking-widest leading-none">Scanning... 0 Units Assigned</h4>
            <p class="text-xs font-bold text-white/10 mt-4 max-w-xs mx-auto uppercase tracking-wider">Please contact Central Command for operational mapping.</p>
        </div>
    @endforelse
</div>
@endsection

