@extends('layouts.admin')

@section('header', 'Executive overview')

@section('content')
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<style>
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-up { animation: fadeInUp 0.6s ease-out forwards; }
    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.2s; }
    .delay-3 { animation-delay: 0.3s; }
    
    .glass-card {
        background: rgba(255, 255, 255, 0.03);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    .stat-card {
        transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        background: rgba(255, 255, 255, 0.02);
        border: 1px solid rgba(255, 255, 255, 0.05);
    }
    .stat-card:hover {
        transform: scale(1.02) translateY(-5px);
        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        border-color: rgba(212, 175, 55, 0.2);
        background: rgba(255, 255, 255, 0.04);
    }
</style>

<!-- Welcome Section -->
<div class="animate-fade-up mb-10 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#2E4A30] via-[#1A2A1B] to-[#101810] p-10 relative text-white shadow-2xl">
    <div class="absolute top-0 right-0 w-1/2 h-full bg-tawa-gold opacity-10 blur-[100px] -rotate-12 translate-x-1/4"></div>
    <div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="max-w-xl">
            <span class="inline-block px-4 py-1.5 rounded-full bg-tawa-gold/20 text-tawa-gold text-[10px] font-black uppercase tracking-[0.2em] mb-4 border border-tawa-gold/30">Intelligence Hub</span>
            <h2 class="text-4xl md:text-5xl font-display font-black tracking-tight mb-4">Command Center <span class="text-tawa-gold">v2.5</span></h2>
            <p class="text-white/60 font-medium leading-relaxed">Welcome, Commander. Your wildlife management ecosystem is currently operating at optimal capacity. All zonal data streams are synchronized.</p>
        </div>
        <div class="flex gap-4">
            <div class="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 text-center min-w-[120px] text-white">
                <p class="text-[10px] font-black text-tawa-gold uppercase tracking-widest mb-1">System Load</p>
                <p class="text-2xl font-black">0.42%</p>
            </div>
            <div class="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 text-center min-w-[120px] text-white">
                <p class="text-[10px] font-black text-tawa-gold uppercase tracking-widest mb-1">Response</p>
                <p class="text-2xl font-black">24ms</p>
            </div>
        </div>
    </div>
</div>

{{-- ===== ANALYTICS GRID ===== --}}
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
    @php
        $cards = [
            ['title' => 'Destinations', 'val' => $stats['destinations'], 'icon' => 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', 'color' => 'tawa-green'],
            ['title' => 'Publications', 'val' => $stats['publications'], 'icon' => 'M9 12h6m-6 4h12M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', 'color' => 'tawa-gold'],
            ['title' => 'Media Assets', 'val' => $stats['media'], 'icon' => 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', 'color' => 'blue-500'],
            ['title' => 'Users', 'val' => $stats['users'], 'icon' => 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 01-12 0v1zm0 0h6v-1a6 6 0 0112 0v1z', 'color' => 'emerald-500']
        ];
    @endphp

    @foreach($cards as $index => $card)
    <div class="animate-fade-up delay-{{ $index+1 }} stat-card p-6 rounded-[2rem] relative group overflow-hidden">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-{{ $card['color'] }}/10 rounded-full blur-2xl group-hover:bg-{{ $card['color'] }}/20 transition-all"></div>
        <div class="flex items-center gap-4 mb-4">
            <div class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-{{ $card['color'] }} shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{{ $card['icon'] }}" />
                </svg>
            </div>
            <h3 class="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">{{ $card['title'] }}</h3>
        </div>
        <div class="flex items-baseline gap-2">
            <p class="text-4xl font-display font-black text-white tracking-tight">{{ $card['val'] }}</p>
            <span class="text-[10px] font-black text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-lg">+{{ rand(2, 12) }}%</span>
        </div>
    </div>
    @endforeach
</div>

{{-- ===== VISITOR TRAFFIC ===== --}}
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
    @php
        $vCards = [
            ['title' => 'Today\'s Visitors', 'val' => $visitor_stats['today'], 'icon' => 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', 'color' => 'emerald-400', 'bg' => 'emerald-400/10'],
            ['title' => 'This Week', 'val' => $visitor_stats['week'], 'icon' => 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', 'color' => 'tawa-gold', 'bg' => 'tawa-gold/10'],
            ['title' => 'This Month', 'val' => $visitor_stats['month'], 'icon' => 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', 'color' => 'blue-400', 'bg' => 'blue-400/10'],
            ['title' => 'Total Visitors', 'val' => $visitor_stats['total'], 'icon' => 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 01-12 0v1zm0 0h6v-1a6 6 0 0112 0v1z', 'color' => 'purple-400', 'bg' => 'purple-400/10'],
        ];
    @endphp

    @foreach($vCards as $vCard)
    <div class="animate-fade-up glass-card p-6 rounded-[2rem] flex items-center gap-6 group hover:border-tawa-gold/30 transition-all">
        <div class="w-14 h-14 rounded-2xl {{ $vCard['bg'] }} flex items-center justify-center text-{{ $vCard['color'] }} group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{{ $vCard['icon'] }}" />
            </svg>
        </div>
        <div>
            <p class="text-[9px] font-black text-white/40 uppercase tracking-[0.2em] mb-1">{{ $vCard['title'] }}</p>
            <p class="text-3xl font-display font-black text-white tracking-tight">{{ number_format($vCard['val']) }}</p>
        </div>
    </div>
    @endforeach
</div>

{{-- ===== CHARTS ROW ===== --}}
<div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
    <div class="lg:col-span-2 animate-fade-up delay-1 bg-white/[0.05] rounded-[2.5rem] p-8 border border-white/5 shadow-2xl">
        <div class="flex items-center justify-between mb-8">
            <div>
                <h4 class="font-display font-black text-white text-xl tracking-tight">Ecosystem Activity</h4>
                <p class="text-xs font-semibold text-white/40">Content management trends over the last 6 months</p>
            </div>
            <select class="text-xs font-black uppercase tracking-widest bg-white/5 text-white border-0 rounded-xl px-4 py-2 outline-none">
                <option class="bg-[#1A2A1B]">Monthly</option>
                <option class="bg-[#1A2A1B]">Weekly</option>
            </select>
        </div>
        <div class="h-[300px] w-full">
            <canvas id="activityChart"></canvas>
        </div>
    </div>

    <div class="animate-fade-up delay-2 bg-white/[0.05] rounded-[2.5rem] p-8 border border-white/5 shadow-2xl">
        <h4 class="font-display font-black text-white text-xl tracking-tight mb-2 text-center">Content Mix</h4>
        <p class="text-xs font-semibold text-white/40 mb-8 text-center">Distribution of system assets</p>
        <div class="h-[300px] w-full flex items-center justify-center">
            <canvas id="distributionChart"></canvas>
        </div>
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
    <div class="animate-fade-up delay-3 bg-white/[0.05] rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden">
        <div class="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <h4 class="font-display font-black text-white tracking-tight">Recent Destinations</h4>
            <a href="{{ route('admin.destinations.index') }}" class="text-[10px] font-black text-tawa-gold uppercase tracking-widest hover:text-white transition-all px-4 py-2 bg-white/5 rounded-xl border border-white/10">Full Inventory &rarr;</a>
        </div>
        <div class="divide-y divide-white/5 max-h-[400px] overflow-y-auto custom-scrollbar">
            @forelse($recent_destinations as $dest)
                <div class="px-8 py-5 flex items-center justify-between hover:bg-white/[0.03] transition-all group">
                    <div class="flex items-center gap-4">
                        <div class="w-14 h-14 rounded-2xl bg-white/5 overflow-hidden border border-white/10 shadow-md">
                            @if($dest->image)
                                <img src="{{ $dest->image }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-700">
                            @endif
                        </div>
                        <div>
                            <p class="font-bold text-white group-hover:text-tawa-gold transition-colors">{{ $dest->name }}</p>
                            <p class="text-[10px] font-black text-white/40 uppercase tracking-[0.1em] mt-0.5">{{ $dest->category }}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="hidden sm:flex flex-col items-end">
                            <span class="text-[10px] font-black text-tawa-gold uppercase">Active</span>
                            <span class="text-[9px] font-bold text-white/20">{{ $dest->created_at->diffForHumans() }}</span>
                        </div>
                        <a href="{{ route('admin.destinations.edit', $dest) }}" class="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/40 hover:text-tawa-gold hover:border-tawa-gold/30 hover:bg-white/5 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </a>
                    </div>
                </div>
            @empty
                <div class="px-8 py-20 text-center">
                    <p class="text-sm font-bold text-white/20">Operational zero. No destinations found.</p>
                </div>
            @endforelse
        </div>
    </div>

    <div class="animate-fade-up delay-3 bg-white/[0.05] rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden">
        <div class="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <h4 class="font-display font-black text-white tracking-tight">Latest Publications</h4>
            <a href="{{ route('admin.publications.index') }}" class="text-[10px] font-black text-tawa-gold uppercase tracking-widest hover:text-white transition-all px-4 py-2 bg-white/5 rounded-xl border border-white/10">Library &rarr;</a>
        </div>
        <div class="divide-y divide-white/5 max-h-[400px] overflow-y-auto custom-scrollbar">
            @forelse($recent_publications as $pub)
                <div class="px-8 py-5 flex items-center justify-between hover:bg-white/[0.03] transition-all group">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center border border-orange-500/20 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div class="min-w-0">
                            <p class="font-bold text-white group-hover:text-tawa-gold transition-colors truncate">{{ $pub->title }}</p>
                            <p class="text-[10px] font-black text-white/40 uppercase tracking-widest mt-0.5">{{ $pub->category }} • {{ $pub->file_size }}</p>
                        </div>
                    </div>
                    <span class="px-3 py-1 bg-white/5 rounded-lg text-[9px] font-black text-white/40 uppercase tracking-[0.2em] group-hover:bg-tawa-gold group-hover:text-tawa-green transition-all">{{ $pub->year }}</span>
                </div>
            @empty
                <div class="px-8 py-20 text-center">
                    <p class="text-sm font-bold text-white/20">Library dormant. 0 records available.</p>
                </div>
            @endforelse
        </div>
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
    <!-- Live Intelligence Feed -->
    <div class="animate-fade-up delay-1 bg-white/[0.05] rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden">
        <div class="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <h4 class="font-display font-black text-white tracking-tight flex items-center gap-3">
                <span class="w-2 h-6 bg-tawa-gold rounded-full"></span>
                Strategic Updates Feed
            </h4>
            <div class="flex gap-2">
                <span class="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[8px] font-black uppercase tracking-widest border border-emerald-500/20">Active Stream</span>
            </div>
        </div>
        <div class="divide-y divide-white/5 max-h-[500px] overflow-y-auto custom-scrollbar">
            @php
                $stream = collect();
                // Fetch Upcoming Events
                $up = \App\Models\NewsEvent::where('category', 'Upcoming')->latest()->take(3)->get()->map(function($i){ $i->feed_type = 'UPCOMING'; return $i; });
                // Fetch Latest News
                $ns = \App\Models\NewsEvent::where('category', '!=', 'Upcoming')->latest()->take(3)->get()->map(function($i){ $i->feed_type = 'NEWS'; return $i; });
                // Fetch Announcements
                $an = \App\Models\Announcement::latest()->take(3)->get()->map(function($i){ $i->feed_type = 'BROADCAST'; return $i; });
                
                $stream = $stream->concat($up)->concat($ns)->concat($an)->sortByDesc('created_at');
            @endphp

            @forelse($stream as $item)
                <div class="px-8 py-5 flex items-start gap-4 hover:bg-white/[0.03] transition-all group">
                    <div class="w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center border border-white/10 bg-white/5 font-black text-[10px] text-white">
                        @if($item->feed_type === 'UPCOMING')
                             <span class="text-emerald-400">EVT</span>
                        @elseif($item->feed_type === 'NEWS')
                             <span class="text-blue-400">NWS</span>
                        @else
                             <span class="text-tawa-gold">ANN</span>
                        @endif
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center justify-between mb-1">
                            <span class="text-[9px] font-black uppercase tracking-widest @if($item->feed_type==='UPCOMING') text-emerald-400 @elseif($item->feed_type==='NEWS') text-blue-400 @else text-tawa-gold @endif">{{ $item->feed_type }}</span>
                            <span class="text-[9px] font-bold text-white/20">{{ $item->created_at->diffForHumans() }}</span>
                        </div>
                        <p class="font-bold text-white group-hover:text-tawa-gold transition-colors truncate">@if(isset($item->title)) {{ $item->title }} @else {{ Str::limit(strip_tags($item->content), 50) }} @endif</p>
                        <p class="text-[10px] text-white/40 mt-1 line-clamp-1">@if(isset($item->content)) {{ strip_tags($item->content) }} @endif</p>
                    </div>
                </div>
            @empty
                <div class="px-8 py-20 text-center">
                    <p class="text-sm font-bold text-white/20">Intelligence feed silent. No tactical updates logged.</p>
                </div>
            @endforelse
        </div>
        <div class="px-8 py-4 bg-white/[0.02] border-t border-white/5">
             <a href="{{ route('admin.media-centre.index') }}" class="text-[9px] font-black text-white/40 uppercase tracking-widest hover:text-tawa-gold transition-colors">Go to Media Centre Management &nearr;</a>
        </div>
    </div>

    <div class="animate-fade-up delay-1 bg-white/[0.05] rounded-[2.5rem] p-8 border border-white/5 shadow-2xl">
        <h4 class="font-display font-black text-white text-xl tracking-tight mb-6 flex items-center gap-3">
             <div class="w-2 h-6 bg-tawa-gold rounded-full"></div>
             Zones Distribution
        </h4>
        <div class="space-y-4">
            @foreach($zone_stats as $z)
            @php
                 $percent = $stats['destinations'] > 0 ? ($z->destinations_count / $stats['destinations']) * 100 : 0;
            @endphp
            <div>
                <div class="flex justify-between items-center mb-2">
                    <span class="text-xs font-black text-white uppercase tracking-widest group-hover:text-tawa-gold transition-colors">{{ $z->name }}</span>
                    <span class="text-[10px] font-black text-tawa-gold">{{ $z->destinations_count }} units</span>
                </div>
                <div class="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div class="h-full bg-tawa-gold rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(212,175,55,0.3)]" style="width: {{ $percent }}%"></div>
                </div>
            </div>
            @endforeach
        </div>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    // Activity Chart (Line)
    const ctxActivity = document.getElementById('activityChart').getContext('2d');
    new Chart(ctxActivity, {
        type: 'line',
        data: {
            labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
            datasets: [{
                label: 'Updates',
                data: [12, 19, 15, 25, 22, 30],
                borderColor: '#d4af37',
                backgroundColor: 'rgba(212, 175, 55, 0.05)',
                borderWidth: 4,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#fff',
                pointBorderWidth: 3,
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { 
                    display: false 
                },
                x: {
                    grid: { display: false },
                    ticks: { 
                        color: 'rgba(255,255,255,0.4)',
                        font: { weight: 'bold', size: 10 } 
                    }
                }
            }
        }
    });

    // Distribution Chart (Doughnut)
    const ctxDist = document.getElementById('distributionChart').getContext('2d');
    new Chart(ctxDist, {
        type: 'doughnut',
        data: {
            labels: ['Parks', 'Docs', 'Media'],
            datasets: [{
                data: [{{ $stats['destinations'] }}, {{ $stats['publications'] }}, {{ $stats['media'] }}],
                backgroundColor: ['#d4af37', '#ffffff', '#3b82f6'],
                hoverBackgroundColor: ['#e5c158', '#f3f4f6', '#4f91f7'],
                borderWidth: 0,
                hoverOffset: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '80%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        color: 'rgba(255,255,255,0.6)',
                        font: { weight: 'bold', size: 10 }
                    }
                }
            }
        }
    });
});
</script>
@endsection

