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
                            <div class="mt-3 p-3 bg-white/5 rounded-xl border border-white/5 max-w-2xl">
                                <p class="text-[10px] text-white/60 line-clamp-1 leading-relaxed italic">"{{ strip_tags($news->content) }}"</p>
                            </div>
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
                            <div class="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                                @if(!empty($dest->attractions))
                                    <div class="p-3 bg-white/5 rounded-2xl border border-white/5">
                                        <p class="text-[9px] font-black text-tawa-gold uppercase tracking-widest mb-2 border-b border-tawa-gold/10 pb-1">Attractions ({{ count($dest->attractions) }})</p>
                                        <div class="flex flex-wrap gap-2">
                                            @foreach(array_slice($dest->attractions, 0, 5) as $attr)
                                                <span class="bg-white/5 px-2 py-1 rounded text-[8px] text-white/40 uppercase font-bold">{{ $attr }}</span>
                                            @endforeach
                                            @if(count($dest->attractions) > 5)
                                                <span class="text-[8px] text-white/20">...</span>
                                            @endif
                                        </div>
                                    </div>
                                @endif
                                @if(!empty($dest->tours))
                                    <div class="p-3 bg-white/5 rounded-2xl border border-white/5">
                                        <p class="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-2 border-b border-blue-500/10 pb-1">Activity Sectors ({{ count($dest->tours) }})</p>
                                        <div class="space-y-1">
                                            @foreach(array_slice($dest->tours, 0, 3) as $tour)
                                                <div class="text-[9px] text-white/50 flex items-center gap-2">
                                                    <span class="w-1 h-1 bg-blue-500 rounded-full"></span>
                                                    {{ $tour['name'] ?? 'Unnamed Activity' }}
                                                </div>
                                            @endforeach
                                            @if(count($dest->tours) > 3)
                                                <p class="text-[8px] text-white/20 pl-3">+ {{ count($dest->tours) - 3 }} more activities</p>
                                            @endif
                                        </div>
                                    </div>
                                @endif
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <a href="{{ route('admin.destinations.edit', $dest) }}" class="px-6 py-2.5 rounded-xl bg-white/5 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all active:scale-95 border border-white/10">View Profile</a>
                        @if(!empty($dest->tours))
                            <a href="{{ route('admin.destinations.edit', $dest) }}?tab=safari" class="px-6 py-2.5 rounded-xl bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-widest hover:bg-blue-500/20 transition-all active:scale-95 border border-blue-500/30">View Activities</a>
                        @endif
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

        <!-- Announcements Moderation -->
        @if($pendingAnnouncements->isNotEmpty())
        <section>
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-black text-white flex items-center gap-3">
                    <span class="w-2 h-8 bg-yellow-500 rounded-full"></span>
                    Pending Announcements
                </h3>
            </div>
            <div class="grid grid-cols-1 gap-4">
                @foreach($pendingAnnouncements as $ann)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex items-center justify-between group hover:border-yellow-500/20">
                    <div class="flex items-center gap-6">
                        <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-yellow-400">
                             <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </div>
                        <div>
                            @php 
                                $isGenericTitle = str_contains(strtolower($ann->title), 'important update') || str_contains(strtolower($ann->title), 'announcement');
                            @endphp
                            
                            <h4 class="text-base font-bold text-white leading-relaxed">
                                {{ Str::limit(strip_tags($ann->content), 120) }}
                            </h4>
                            
                            <div class="flex items-center gap-3 mt-2">
                                @if(!$isGenericTitle)
                                    <span class="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/60 font-black uppercase tracking-widest">{{ $ann->title }}</span>
                                @endif
                                <p class="text-[10px] text-white/40 font-semibold italic">
                                    Destination: <span class="text-tawa-gold">{{ $ann->destination->name ?? 'Global' }}</span> • 
                                    {{ $ann->created_at->diffForHumans() }}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <form action="{{ route('admin.moderation.approve', ['type' => 'announcement', 'id' => $ann->id]) }}" method="POST">
                            @csrf
                            <button type="submit" class="px-6 py-2.5 rounded-xl bg-emerald-500 text-[#0A0F0A] text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95">Approve</button>
                        </form>
                        <form action="{{ route('admin.moderation.reject', ['type' => 'announcement', 'id' => $ann->id]) }}" method="POST">
                            @csrf
                            <button type="submit" class="px-6 py-2.5 rounded-xl bg-white/5 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 transition-all active:scale-95">Reject</button>
                        </form>
                    </div>
                </div>
                @endforeach
            </div>
        </section>
        @endif

        @if($pendingGalleryItems->isNotEmpty())
        <section>
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-black text-white flex items-center gap-3">
                    <span class="w-2 h-8 bg-tawa-gold rounded-full"></span>
                    Pending Destination Gallery
                </h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                @foreach($pendingGalleryItems as $item)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex flex-col justify-between group hover:border-tawa-gold/20">
                    <div class="flex items-center gap-6 mb-4">
                        <div class="w-20 h-20 rounded-2xl overflow-hidden shadow-2xl bg-white/5 flex-shrink-0">
                                <img src="{{ $item->image_path }}" class="w-full h-full object-cover">
                        </div>
                        <div>
                            <h4 class="text-sm font-bold text-white uppercase tracking-wider">{{ $item->destination->name ?? 'Unknown' }}</h4>
                            <p class="text-[10px] text-white/40 font-semibold mt-1">
                                Photo Upload • {{ $item->created_at->diffForHumans() }}
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <form action="{{ route('admin.moderation.approve', ['type' => 'gallery_item', 'id' => $item->id]) }}" method="POST" class="flex-1">
                            @csrf
                            <button type="submit" class="w-full px-4 py-2.5 rounded-xl bg-emerald-500 text-[#0A0F0A] text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95">Approve</button>
                        </form>
                        <form action="{{ route('admin.moderation.reject', ['type' => 'gallery_item', 'id' => $item->id]) }}" method="POST" class="flex-1">
                            @csrf
                            <button type="submit" class="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 transition-all active:scale-95">Reject</button>
                        </form>
                    </div>
                </div>
                @endforeach
            </div>
        </section>
        @endif

        @if($pendingMediaPhotos->isNotEmpty() || $pendingMediaVideos->isNotEmpty())
        <section>
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-black text-white flex items-center gap-3">
                    <span class="w-2 h-8 bg-tawa-gold rounded-full"></span>
                    General Media Centre (Photos/Videos)
                </h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                @foreach($pendingMediaPhotos as $photo)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex flex-col justify-between group hover:border-tawa-gold/20">
                    <div class="flex items-center gap-6 mb-4">
                        <div class="w-20 h-20 rounded-2xl overflow-hidden shadow-2xl bg-white/5 flex-shrink-0">
                                <img src="{{ $photo->image_path }}" class="w-full h-full object-cover">
                        </div>
                        <div>
                            <h4 class="text-sm font-bold text-white uppercase tracking-wider">MEDIA PHOTO</h4>
                            <p class="text-[10px] text-white/40 font-semibold mt-1">
                                Category: {{ $photo->category }} • {{ $photo->created_at->diffForHumans() }}
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <form action="{{ route('admin.moderation.approve', ['type' => 'media_photo', 'id' => $photo->id]) }}" method="POST" class="flex-1">
                            @csrf
                            <button type="submit" class="w-full px-4 py-2.5 rounded-xl bg-emerald-500 text-[#0A0F0A] text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95">Approve</button>
                        </form>
                        <form action="{{ route('admin.moderation.reject', ['type' => 'media_photo', 'id' => $photo->id]) }}" method="POST" class="flex-1">
                            @csrf
                            <button type="submit" class="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 transition-all active:scale-95">Reject</button>
                        </form>
                    </div>
                </div>
                @endforeach

                @foreach($pendingMediaVideos as $video)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex flex-col justify-between group hover:border-tawa-gold/20 text-white">
                    <div class="flex items-center gap-6 mb-4">
                        <div class="w-20 h-20 rounded-2xl overflow-hidden shadow-2xl bg-black flex-shrink-0 flex items-center justify-center relative">
                            <img src="{{ $video->thumbnail }}" class="w-full h-full object-cover opacity-50">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 absolute text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <div>
                             <h4 class="text-sm font-bold text-white uppercase tracking-wider">{{ $video->title }}</h4>
                             <p class="text-[10px] text-white/40 font-semibold mt-1">
                                Video Upload • {{ $video->created_at->diffForHumans() }}
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                         <form action="{{ route('admin.moderation.approve', ['type' => 'media_video', 'id' => $video->id]) }}" method="POST" class="flex-1">
                            @csrf
                            <button type="submit" class="w-full px-4 py-2.5 rounded-xl bg-emerald-500 text-[#0A0F0A] text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95">Approve</button>
                        </form>
                        <form action="{{ route('admin.moderation.reject', ['type' => 'media_video', 'id' => $video->id]) }}" method="POST" class="flex-1">
                            @csrf
                            <button type="submit" class="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 transition-all active:scale-95">Reject</button>
                        </form>
                    </div>
                </div>
                @endforeach
            </div>
        </section>
        @endif

        @if($pendingNews->isEmpty() && $pendingPublications->isEmpty() && $pendingAnnouncements->isEmpty() && $pendingDestinations->isEmpty() && $pendingGalleryItems->isEmpty() && $pendingMediaPhotos->isEmpty() && $pendingMediaVideos->isEmpty() && $pendingTestimonials->isEmpty())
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
        @if($pendingTestimonials->isNotEmpty())
        <section>
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-black text-white flex items-center gap-3">
                    <span class="w-2 h-8 bg-purple-500 rounded-full"></span>
                    Pending Testimonials
                </h3>
                <a href="{{ route('admin.media-centre.testimonials.index') }}" class="text-[10px] font-black uppercase tracking-widest text-tawa-gold hover:underline">Manage All</a>
            </div>
            <div class="grid grid-cols-1 gap-4">
                @foreach($pendingTestimonials as $test)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex items-center justify-between group hover:border-purple-500/20">
                    <div class="flex items-center gap-6">
                        <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-purple-400">
                             <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                            </svg>
                        </div>
                        <div>
                            <div class="flex items-center gap-2">
                                <h4 class="text-lg font-bold text-white">{{ $test->name }}</h4>
                                <div class="flex gap-0.5">
                                    @for($i=0; $i<$test->rating; $i++)
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-yellow-500 fill-current" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    @endfor
                                </div>
                            </div>
                            <p class="text-xs text-white/40 font-semibold mt-1">
                                Country: <span class="text-tawa-gold">{{ $test->country ?? 'N/A' }}</span> • 
                                {{ $test->created_at->diffForHumans() }}
                            </p>
                            <div class="mt-3 p-3 bg-white/5 rounded-xl border border-white/5 max-w-2xl">
                                <p class="text-[10px] text-white/60 line-clamp-2 leading-relaxed italic">"{{ $test->content }}"</p>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-3">
                        <form action="{{ route('admin.moderation.approve', ['type' => 'testimonial', 'id' => $test->id]) }}" method="POST">
                            @csrf
                            <button type="submit" class="px-6 py-2.5 rounded-xl bg-emerald-500 text-[#0A0F0A] text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95">Approve</button>
                        </form>
                        <form action="{{ route('admin.moderation.reject', ['type' => 'testimonial', 'id' => $test->id]) }}" method="POST">
                            @csrf
                            <button type="submit" class="px-6 py-2.5 rounded-xl bg-white/5 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 transition-all active:scale-95">Reject</button>
                        </form>
                    </div>
                </div>
                @endforeach
            </div>
        </section>
        @endif
    </div>
@endsection
