@extends('layouts.admin')

@section('header', 'Moderation Center')

@section('content')
<div class="space-y-8">
    <!-- Header Summary -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="dashboard-card p-6 rounded-3xl">
            <h4 class="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">Pending News</h4>
            <div class="flex items-baseline gap-2">
                <span class="text-3xl font-black text-white">{{ $pendingNews->count() }}</span>
                <span class="text-tawa-gold text-xs font-bold">Articles</span>
            </div>
        </div>
        <div class="dashboard-card p-6 rounded-3xl">
            <h4 class="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">Publications</h4>
            <div class="flex items-baseline gap-2">
                <span class="text-3xl font-black text-white">{{ $pendingPublications->count() }}</span>
                <span class="text-tawa-gold text-xs font-bold">Files</span>
            </div>
        </div>
        <div class="dashboard-card p-6 rounded-3xl">
            <h4 class="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">Announcements</h4>
            <div class="flex items-baseline gap-2">
                <span class="text-3xl font-black text-white">{{ $pendingAnnouncements->count() }}</span>
                <span class="text-tawa-gold text-xs font-bold">Alerts</span>
            </div>
        </div>
        <div class="dashboard-card p-6 rounded-3xl">
            <h4 class="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">Destinations</h4>
            <div class="flex items-baseline gap-2">
                <span class="text-3xl font-black text-white">{{ $pendingDestinations->count() }}</span>
                <span class="text-tawa-gold text-xs font-bold">Units</span>
            </div>
        </div>
    </div>

    <!-- Lists Section -->
    <div class="space-y-12">
        
        <!-- News Moderation -->
        @if($pendingNews->isNotEmpty())
        <section>
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-black text-white flex items-center gap-3">
                    <span class="w-2 h-8 bg-tawa-gold rounded-full"></span>
                    Pending News & Events
                </h3>
            </div>
            <div class="grid grid-cols-1 gap-4">
                @foreach($pendingNews as $news)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex items-center justify-between group hover:border-tawa-gold/20">
                    <div class="flex items-center gap-6">
                        <div class="w-16 h-16 rounded-2xl overflow-hidden shadow-2xl bg-white/5 flex-shrink-0">
                            @if($news->image)
                                <img src="{{ $news->image }}" class="w-full h-full object-cover">
                            @else
                                <div class="w-full h-full flex items-center justify-center text-white/20 text-xl font-bold">TAWA</div>
                            @endif
                        </div>
                        <div>
                            <h4 class="text-lg font-bold text-white group-hover:text-tawa-gold transition-colors">{{ $news->title }}</h4>
                            <p class="text-xs text-white/40 font-semibold mt-1">
                                Submitted for: <span class="text-tawa-gold">{{ $news->destination->name ?? 'Global' }}</span> • 
                                {{ $news->created_at->diffForHumans() }}
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <form action="{{ route('admin.moderation.approve', ['type' => 'news', 'id' => $news->id]) }}" method="POST">
                            @csrf
                            <button type="submit" class="px-6 py-2.5 rounded-xl bg-emerald-500 text-[#0A0F0A] text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95">Approve</button>
                        </form>
                        <form action="{{ route('admin.moderation.reject', ['type' => 'news', 'id' => $news->id]) }}" method="POST">
                            @csrf
                            <button type="submit" class="px-6 py-2.5 rounded-xl bg-white/5 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 transition-all active:scale-95">Reject</button>
                        </form>
                    </div>
                </div>
                @endforeach
            </div>
        </section>
        @endif

        <!-- Publications Moderation -->
        @if($pendingPublications->isNotEmpty())
        <section>
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-black text-white flex items-center gap-3">
                    <span class="w-2 h-8 bg-blue-500 rounded-full"></span>
                    Pending Publications
                </h3>
            </div>
            <div class="grid grid-cols-1 gap-4">
                @foreach($pendingPublications as $pub)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex items-center justify-between group hover:border-blue-500/20">
                    <div class="flex items-center gap-6">
                        <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400">
                             <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h12M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <h4 class="text-lg font-bold text-white">{{ $pub->title }}</h4>
                            <p class="text-xs text-white/40 font-semibold mt-1">
                                Category: <span class="text-blue-400">{{ $pub->category }}</span> • 
                                Destination: <span class="text-tawa-gold">{{ $pub->destination->name ?? 'Global' }}</span>
                            </p>
                            <a href="{{ $pub->file_path }}" target="_blank" class="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mt-2 block hover:text-white transition-all">Preview Document &nearr;</a>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <form action="{{ route('admin.moderation.approve', ['type' => 'publication', 'id' => $pub->id]) }}" method="POST">
                            @csrf
                            <button type="submit" class="px-6 py-2.5 rounded-xl bg-emerald-500 text-[#0A0F0A] text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95">Approve</button>
                        </form>
                        <form action="{{ route('admin.moderation.reject', ['type' => 'publication', 'id' => $pub->id]) }}" method="POST">
                            @csrf
                            <button type="submit" class="px-6 py-2.5 rounded-xl bg-white/5 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 transition-all active:scale-95">Reject</button>
                        </form>
                    </div>
                </div>
                @endforeach
            </div>
        </section>
        @endif

        <!-- Destination Moderation -->
        @if($pendingDestinations->isNotEmpty())
        <section>
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-black text-white flex items-center gap-3">
                    <span class="w-2 h-8 bg-emerald-500 rounded-full"></span>
                    Pending Destination Intelligence
                </h3>
            </div>
            <div class="grid grid-cols-1 gap-4">
                @foreach($pendingDestinations as $dest)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex items-center justify-between group hover:border-emerald-500/20">
                    <div class="flex items-center gap-6">
                        <div class="w-16 h-16 rounded-2xl overflow-hidden shadow-2xl bg-white/5 flex-shrink-0">
                             <img src="{{ $dest->image }}" class="w-full h-full object-cover">
                        </div>
                        <div>
                            <h4 class="text-lg font-bold text-white">{{ $dest->name }}</h4>
                            <p class="text-xs text-white/40 font-semibold mt-1">
                                Category: <span class="text-tawa-gold">{{ $dest->category }}</span> • 
                                Updated: {{ $dest->updated_at->diffForHumans() }}
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <a href="{{ route('admin.destinations.edit', $dest) }}" class="px-6 py-2.5 rounded-xl bg-white/5 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all active:scale-95 border border-white/10">View Changes</a>
                        <form action="{{ route('admin.moderation.approve', ['type' => 'destination', 'id' => $dest->id]) }}" method="POST">
                            @csrf
                            <button type="submit" class="px-6 py-2.5 rounded-xl bg-emerald-500 text-[#0A0F0A] text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95">Approve</button>
                        </form>
                        <form action="{{ route('admin.moderation.reject', ['type' => 'destination', 'id' => $dest->id]) }}" method="POST">
                            @csrf
                            <button type="submit" class="px-6 py-2.5 rounded-xl bg-white/5 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 transition-all active:scale-95">Reject</button>
                        </form>
                    </div>
                </div>
                @endforeach
            </div>
        </section>
        @endif

        @if($pendingNews->isEmpty() && $pendingPublications->isEmpty() && $pendingAnnouncements->isEmpty() && $pendingDestinations->isEmpty())
        <div class="flex flex-col items-center justify-center py-32 text-center">
            <div class="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center text-white/10 mb-6 scale-150">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <h3 class="text-2xl font-black text-white mb-2 tracking-tight">Queue Crystal Clear</h3>
            <p class="text-sm font-bold text-white/30 uppercase tracking-widest">No pending approval requests at the moment.</p>
        </div>
        @endif

    </div>
</div>
@endsection
