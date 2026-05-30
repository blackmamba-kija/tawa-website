@extends('layouts.admin')

@section('header', 'Content Inventory')

@section('content')
<div class="animate-fade-up mb-10 p-8 bg-white/5 border border-white/5 rounded-[2rem] shadow-2xl relative overflow-hidden backdrop-blur-md">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-gold/5 blur-3xl rounded-full"></div>
    
    <!-- Top Row: Title + Stats/Button -->
    <div class="flex flex-col xl:flex-row xl:items-start justify-between gap-6 relative z-10">
        <div class="flex-1">
            <div class="flex items-center gap-4 mb-2">
                <h2 class="text-3xl font-display font-black text-white tracking-tight">Protected Areas</h2>
            </div>
            <p class="text-sm font-semibold text-white/40 mt-1 mb-2 xl:mb-0">
                Central repository for all managed wildlife areas, categorized by conservation zones.
            </p>
        </div>
        
        <div class="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <div class="px-5 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4 shadow-inner">
                <span class="text-[10px] font-black text-white/30 uppercase tracking-widest leading-none">Global Coverage</span>
                <span class="text-xl font-display font-black text-tawa-gold leading-none" id="totalCount">{{ $groupedDestinations->flatten()->count() }} Units</span>
            </div>
            @if(auth()->user()->isAdmin())
            <a href="{{ route('admin.destinations.create') }}" class="px-6 py-3.5 bg-tawa-gold text-tawa-green font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-xl text-center whitespace-nowrap">Integrate Protected Area</a>
            @endif
        </div>
    </div>

    <!-- Bottom Row: Search & Filter perfectly proportional using Grid -->
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4 w-full mt-8 relative z-10">
        <div class="relative w-full md:col-span-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input type="text" id="searchInput" placeholder="Search destinations by name or category..." class="w-full bg-[#050A05]/80 border border-white/10 text-white placeholder-white/50 rounded-full pl-16 pr-8 py-4 focus:outline-none focus:border-tawa-gold focus:ring-1 focus:ring-tawa-gold transition-all shadow-inner text-sm md:text-base">
        </div>
        <div class="relative w-full md:col-span-1">
            <select id="zoneFilter" class="w-full h-full bg-[#050A05]/80 border border-white/10 text-white rounded-full pl-6 pr-12 py-4 focus:outline-none focus:border-tawa-gold focus:ring-1 focus:ring-tawa-gold transition-all appearance-none cursor-pointer shadow-inner text-sm md:text-base font-medium">
                <option value="all">Zone (All)</option>
                @foreach($zones as $z)
                    <option value="{{ $z->slug }}">{{ $z->name }}</option>
                @endforeach
                <option value="unassigned">Unassigned</option>
            </select>
            <svg xmlns="http://www.w3.org/2000/svg" class="absolute right-6 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
        </div>
    </div>
</div>

@if($groupedDestinations->isEmpty())
    <div class="col-span-full py-24 bg-white/5 rounded-[3rem] border border-white/5 flex flex-col items-center justify-center text-center shadow-2xl backdrop-blur-xl animate-fade-up">
        <div class="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center text-white/10 mb-6 border border-white/5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
        </div>
        <h4 class="text-xl font-display font-black text-white/40 uppercase tracking-widest">Inventory Status: Dormant</h4>
        <p class="text-xs font-bold text-white/20 mt-4 max-w-xs mx-auto leading-relaxed">No destination units have been integrated or assigned to your operational sector yet.</p>
        <a href="{{ route('admin.destinations.create') }}" class="mt-8 px-8 py-4 bg-tawa-gold text-tawa-green font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-xl">Integrate Protected Area</a>
    </div>
@else
    @foreach($groupedDestinations as $zoneSlug => $destinations)
        @php
            if ($zoneSlug === 'unassigned') {
                $zoneName = 'Unassigned Units (Pending)';
            } else {
                $matchedZone = $zones->where('slug', $zoneSlug)->first();
                $zoneName = $matchedZone ? $matchedZone->name : strtoupper(str_replace('_', ' ', $zoneSlug));
            }
        @endphp
        
        <div class="mb-12 zone-section" data-zone="{{ $zoneSlug }}">
            <div class="flex items-center gap-4 mb-6 pl-2 z-header">
                <div class="w-2 h-8 bg-tawa-gold rounded-full"></div>
                <h3 class="text-2xl font-display font-black text-white tracking-tight">{{ $zoneName }}</h3>
                <span class="px-3 py-1 bg-white/5 rounded-full text-[10px] font-black text-tawa-gold uppercase tracking-widest border border-white/10">{{ $destinations->count() }} Units</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 zone-grid">
                @foreach($destinations as $index => $dest)
                    <div class="destination-item animate-fade-up delay-{{ ($index % 3) + 1 }} group rounded-[2.5rem] bg-white/[0.03] border border-white/5 overflow-hidden flex flex-col relative shadow-2xl backdrop-blur-md" 
                         data-name="{{ strtolower($dest->name) }}" 
                         data-category="{{ strtolower($dest->category ?? 'general') }}" 
                         data-zone="{{ $zoneSlug }}">
                        <!-- Image Area -->
                        <div class="h-64 relative bg-white/5 overflow-hidden">
                            @if($dest->image)
                                <img src="{{ $dest->image }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="{{ $dest->name }}">
                            @else
                                <div class="w-full h-full flex items-center justify-center text-white/5">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                </div>
                            @endif
                            <div class="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-all"></div>
                            
                            <div class="absolute top-6 right-6">
                                <span class="px-4 py-1.5 rounded-full bg-tawa-gold/90 backdrop-blur-md text-tawa-green text-[10px] font-black uppercase tracking-widest shadow-lg border border-white/10">
                                    {{ $dest->category ?? 'General' }}
                                </span>
                            </div>
                            
                            <div class="absolute bottom-6 left-6 right-6">
                                <h3 class="text-2xl font-display font-black text-white leading-tight line-clamp-1 group-hover:text-tawa-gold transition-colors">{{ $dest->name }}</h3>
                                <div class="flex items-center justify-between mt-1">
                                    <p class="text-[10px] font-black text-white/50 uppercase tracking-widest flex items-center gap-2">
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

                                    @if($dest->is_featured)
                                        <span class="text-[8px] font-black text-[#0A0F0A] bg-tawa-gold px-2 py-0.5 rounded uppercase tracking-tighter">Featured</span>
                                    @endif

                                    @php
                                        $hasExclusive = is_array($dest->tours) && collect($dest->tours)->contains('is_exclusive', true);
                                    @endphp
                                    @if($hasExclusive)
                                        <span class="text-[8px] font-black text-white bg-blue-600 px-2 py-0.5 rounded uppercase tracking-tighter">Exclusive</span>
                                    @endif
                                </div>
                            </div>
                        </div>
                        
                        <div class="p-8 flex-1 flex flex-col">
                            <p class="text-sm font-medium text-white/40 line-clamp-2 leading-relaxed mb-8">{{ $dest->description ?? 'No public briefing available.' }}</p>
                            
                            <div class="mt-auto flex flex-col gap-3">
                                <a href="{{ route('admin.destinations.edit', $dest) }}" class="flex items-center justify-center gap-3 px-8 py-4 bg-white/5 text-white/80 border border-white/10 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-tawa-gold hover:text-tawa-green hover:border-transparent transition-all shadow-xl">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                    Edit Property
                                </a>

                                @if(auth()->user()->isAdmin())
                                    <form action="{{ route('admin.destinations.destroy', $dest) }}" method="POST" onsubmit="return confirm('CRITICAL: Are you sure you want to permanently decommission this protected area? This action cannot be undone.')">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="w-full flex items-center justify-center gap-3 px-8 py-3 bg-red-500/10 text-red-500/80 border border-red-500/20 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-red-500 hover:text-white hover:border-transparent transition-all">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            Decommission Area
                                        </button>
                                    </form>
                                @endif
                            </div>
                        </div>
                    </div>
                @endforeach
                
                <!-- Quick Add Card for Zone -->
                @if(auth()->user()->isAdmin())
                <a href="{{ route('admin.destinations.create') }}?zone={{ $zoneSlug }}" class="destination-item group rounded-[2.5rem] bg-tawa-gold/5 border-2 border-dashed border-tawa-gold/20 overflow-hidden flex flex-col items-center justify-center p-12 hover:bg-tawa-gold/10 hover:border-tawa-gold transition-all animate-fade-up delay-3 shadow-xl h-[400px]" data-name="" data-category="" data-zone="{{ $zoneSlug }}">
                    <div class="w-16 h-16 rounded-full bg-tawa-gold/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                    </div>
                    <h4 class="text-xl font-display font-black text-white/60 uppercase tracking-widest text-center">Integrate<br>New Unit</h4>
                    <p class="text-[10px] font-black text-tawa-gold uppercase tracking-[0.2em] mt-4">Sector: {{ strtoupper($zoneSlug) }}</p>
                </a>
                @endif
            </div>
        </div>
    @endforeach
@endif

<script>
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const zoneFilter = document.getElementById('zoneFilter');
    const items = document.querySelectorAll('.destination-item');
    const sections = document.querySelectorAll('.zone-section');
    const totalCountEl = document.getElementById('totalCount');

    function filterDestinations() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const activeZone = zoneFilter.value;
        let visibleCount = 0;

        sections.forEach(section => {
            const sectionZone = section.getAttribute('data-zone');
            let sectionHasVisibleItem = false;
            let sectionCount = 0;

            const sectionItems = section.querySelectorAll('.destination-item');
            
            sectionItems.forEach(item => {
                const name = item.getAttribute('data-name') || '';
                const category = item.getAttribute('data-category') || '';
                const zone = item.getAttribute('data-zone') || '';

                const matchesSearch = name.includes(searchTerm) || category.includes(searchTerm);
                const matchesZone = activeZone === 'all' || zone === activeZone;

                if (matchesSearch && matchesZone) {
                    item.style.display = 'flex';
                    sectionHasVisibleItem = true;
                    visibleCount++;
                    sectionCount++;
                } else {
                    item.style.display = 'none';
                }
            });

            // Update section counter
            const sectionCounter = section.querySelector('.z-header span');
            if (sectionCounter) {
                sectionCounter.textContent = `${sectionCount} Units`;
            }

            // Hide section entirely if it has no items matching filter, or if viewing a specific zone
            if (!sectionHasVisibleItem || (activeZone !== 'all' && sectionZone !== activeZone)) {
                section.style.display = 'none';
            } else {
                section.style.display = 'block';
            }
        });

        // Update top counter
        if (totalCountEl) {
            totalCountEl.textContent = `${visibleCount} Units`;
        }
    }

    if (searchInput && zoneFilter) {
        searchInput.addEventListener('input', filterDestinations);
        zoneFilter.addEventListener('change', filterDestinations);
    }
});
</script>
@endsection
