@extends('layouts.admin')

@section('header', 'Moderation Center')

@section('content')
<div class="space-y-8" x-data="{ 
    tab: 'queue', 
    previewModal: false, 
    pItem: {},
    openPreview(data, type) {
        this.pItem = {...data, type: type};
        this.previewModal = true;
    }
}">
    <!-- Preview Modal -->
    <template x-if="previewModal">
        <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" @click.self="previewModal = false">
            <div class="bg-[#0A0F0A] border border-white/10 w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col" x-transition>
                <!-- Modal Header -->
                <div class="p-8 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <h3 class="text-2xl font-black text-white uppercase tracking-tight" x-text="pItem.title || pItem.name || 'Item Preview'"></h3>
                        <p class="text-[10px] text-tawa-gold font-black uppercase tracking-[0.2em] mt-1" x-text="pItem.type + ' moderation'"></p>
                    </div>
                    <button @click="previewModal = false" class="p-3 rounded-2xl bg-white/5 text-white/40 hover:text-white transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <!-- Modal Body -->
                <div class="p-8 overflow-y-auto custom-scrollbar flex-1">
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <!-- Preview Column -->
                        <div class="lg:col-span-2 space-y-6">
                            <!-- Primary Image if exists -->
                            <template x-if="pItem.image || pItem.image_path || pItem.thumbnail">
                                <div class="rounded-3xl overflow-hidden border border-white/10 bg-white/5 aspect-video group relative">
                                    <img :src="pItem.image || pItem.image_path || pItem.thumbnail" class="w-full h-full object-cover">
                                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                </div>
                            </template>
                            
                            <!-- Main Content Rendering -->
                            <div class="dashboard-card p-8 rounded-3xl border border-white/5 bg-white/[0.01]">
                                <h4 class="text-sm font-black text-white/40 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                    <span class="w-1.5 h-1.5 bg-tawa-gold rounded-full"></span>
                                    Primary Body Content
                                </h4>
                                <div class="text-white/80 text-lg leading-relaxed space-y-4 prose prose-invert max-w-none prose-p:text-white/70 prose-strong:text-tawa-gold" x-html="pItem.content || pItem.description || pItem.summary || '<p class=text-white/20 italic>No written content provided</p>'"></div>
                            </div>
                        </div>

                        <!-- Data Column -->
                        <div class="space-y-6">
                             <!-- Action Card -->
                             <div class="bg-tawa-gold p-6 rounded-3xl shadow-2xl space-y-4">
                                <h5 class="text-[#0A0F0A] text-[10px] font-black uppercase tracking-[0.2em]">Immediate Action Required</h5>
                                <div class="grid grid-cols-1 gap-2">
                                    <form :action="'/admin/moderation/approve/' + pItem.type + '/' + pItem.id" method="POST">
                                        <input type="hidden" name="_token" value="{{ csrf_token() }}">
                                        <button type="submit" class="w-full py-4 rounded-2xl bg-white text-[#0A0F0A] font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
                                            Confirm & Publish
                                        </button>
                                    </form>
                                    <form :action="'/admin/moderation/reject/' + pItem.type + '/' + pItem.id" method="POST">
                                        <input type="hidden" name="_token" value="{{ csrf_token() }}">
                                        <button type="submit" class="w-full py-4 rounded-2xl bg-[#0A0F0A]/10 text-[#0A0F0A] font-black uppercase tracking-widest text-[10px] hover:bg-[#0A0F0A]/20 transition-all flex items-center justify-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" /></svg>
                                            Deny Submission
                                        </button>
                                    </form>
                                </div>
                             </div>

                             <!-- Attribution Card -->
                             <div class="bg-white/[0.03] p-6 rounded-3xl border border-white/10">
                                <h5 class="text-[10px] text-white/30 font-black uppercase tracking-[0.2em] mb-5">Submission DNA</h5>
                                <div class="space-y-4">
                                    <div class="flex flex-col gap-1">
                                        <span class="text-[9px] text-white/20 font-black uppercase tracking-widest">Submitted By</span>
                                        <div class="flex items-center gap-2">
                                            <div class="w-6 h-6 rounded-full bg-tawa-gold/20 flex items-center justify-center text-[8px] font-black text-tawa-gold uppercase" x-text="(pItem.creator?.name || pItem.author || 'S').substring(0,1)"></div>
                                            <span class="text-xs font-bold text-white/80" x-text="pItem.creator ? pItem.creator.name : (pItem.author || 'System User')"></span>
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <span class="text-[9px] text-white/20 font-black uppercase tracking-widest">Temporal Log</span>
                                        <span class="text-xs font-bold text-white/60" x-text="new Date(pItem.created_at).toLocaleString()"></span>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <span class="text-[9px] text-white/20 font-black uppercase tracking-widest">Internal Asset ID</span>
                                        <span class="text-xs font-mono text-tawa-gold" x-text="pItem.id"></span>
                                    </div>
                                </div>
                             </div>

                             <!-- Specific Fields Discovery -->
                             <div class="bg-white/[0.01] p-6 rounded-3xl border border-white/5">
                                <h5 class="text-[10px] text-white/30 font-black uppercase tracking-[0.2em] mb-5">Field Analysis</h5>
                                <div class="space-y-3">
                                    <template x-for="(val, key) in pItem" :key="key">
                                        <template x-if="val && !['content', 'description', 'summary', 'image', 'image_path', 'thumbnail', 'creator', 'created_at', 'updated_at', 'id', 'type', 'status'].includes(key)">
                                            <div class="flex justify-between items-center py-2 border-b border-white/[0.03]">
                                                <span class="text-[10px] text-white/40 capitalize" x-text="key.replace('_', ' ')"></span>
                                                <span class="text-[10px] font-bold text-white" x-text="val"></span>
                                            </div>
                                        </template>
                                    </template>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </template>

    <!-- Header Summary & Navigation -->
    <div class="flex flex-col gap-6">
        <div class="flex items-center gap-2 p-1.5 bg-white/5 rounded-2xl w-fit border border-white/5">
            <button @click="tab = 'queue'" :class="tab === 'queue' ? 'bg-tawa-gold text-tawa-green shadow-lg' : 'text-white/40 hover:text-white'" class="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Pending Queue</button>
            <button @click="tab = 'history'" :class="tab === 'history' ? 'bg-tawa-gold text-tawa-green shadow-lg' : 'text-white/40 hover:text-white'" class="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Moderation History</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6" x-show="tab === 'queue'">
            <div class="dashboard-card p-6 rounded-3xl">
                <h4 class="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">Total Pending</h4>
                <div class="flex items-baseline gap-2">
                    @php 
                        $totalPending = $pendingNews->count() + $pendingPublications->count() + $pendingAnnouncements->count() + $pendingDestinations->count() + $pendingMediaPhotos->count() + $pendingMediaVideos->count() + $pendingGalleryItems->count() + $pendingTestimonials->count();
                    @endphp
                    <span class="text-3xl font-black text-white">{{ $totalPending }}</span>
                    <span class="text-tawa-gold text-xs font-bold">Requests</span>
                </div>
            </div>
        </div>
    </div>

    <!-- MAIN QUEUE TAB -->
    <div class="space-y-12" x-show="tab === 'queue'" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 translate-y-4" x-transition:enter-end="opacity-100 translate-y-0">
        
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
                    <div class="flex items-center gap-6 cursor-pointer flex-1" @click="openPreview({{ $news->toJson() }}, 'news')">
                        <div class="w-16 h-16 rounded-2xl overflow-hidden shadow-2xl bg-white/5 flex-shrink-0 group-hover:scale-105 transition-transform">
                            @if($news->image)
                                <img src="{{ $news->image }}" class="w-full h-full object-cover">
                            @else
                                <div class="w-full h-full flex items-center justify-center text-white/20 text-xl font-bold">TAWA</div>
                            @endif
                        </div>
                        <div class="min-w-0">
                            <h4 class="text-lg font-bold text-white group-hover:text-tawa-gold transition-colors truncate">{{ $news->title }}</h4>
                            <p class="text-xs text-white/40 font-semibold mt-1 italic line-clamp-1">"{{ strip_tags($news->content) }}"</p>
                            <p class="text-[10px] text-white/20 font-black uppercase tracking-widest mt-2">
                                Submitted for: <span class="text-tawa-gold">{{ $news->destination->name ?? 'Global' }}</span> • 
                                {{ $news->created_at->diffForHumans() }}
                            </p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3 ml-6">
                        <button @click="openPreview({{ $news->toJson() }}, 'news')" class="px-6 py-2.5 rounded-xl bg-white/5 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all active:scale-95 border border-white/10 hidden md:block">Preview</button>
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
                    <div class="flex items-center gap-6 cursor-pointer flex-1" @click="openPreview({{ $pub->toJson() }}, 'publication')">
                        <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
                             <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h12M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div class="min-w-0">
                            <h4 class="text-lg font-bold text-white group-hover:text-tawa-gold transition-colors truncate">{{ $pub->title }}</h4>
                            <p class="text-xs text-white/40 font-semibold mt-1">
                                Category: <span class="text-blue-400">{{ $pub->category }}</span> • 
                                {{ $pub->created_at->diffForHumans() }}
                            </p>
                            <span class="text-[9px] font-black text-tawa-gold uppercase tracking-[0.2em] mt-2 block hover:underline">Quick view item &nearr;</span>
                        </div>
                    </div>
                    <div class="flex items-center gap-3 ml-6">
                        <a href="{{ $pub->file_path }}" target="_blank" class="px-6 py-2.5 rounded-xl bg-white/5 text-white/40 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10 hidden md:block">Download</a>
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

        <!-- Announcements -->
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
                    <div class="flex-1 cursor-pointer" @click="openPreview({{ $ann->toJson() }}, 'announcement')">
                        <p class="text-sm font-bold text-white leading-relaxed group-hover:text-tawa-gold transition-colors">{{ Str::limit(strip_tags($ann->content), 250) }}</p>
                        <div class="flex items-center gap-4 mt-3">
                            <span class="text-[10px] text-white/30 font-black uppercase tracking-widest">{{ $ann->created_at->diffForHumans() }}</span>
                            @if($ann->destination)
                                <span class="text-[10px] bg-white/5 px-2 py-0.5 rounded text-tawa-gold font-bold uppercase tracking-widest">Zone: {{ $ann->destination->name }}</span>
                            @endif
                        </div>
                    </div>
                    <div class="flex items-center gap-3 ml-6">
                        <button @click="openPreview({{ $ann->toJson() }}, 'announcement')" class="px-6 py-2.5 rounded-xl bg-white/5 text-white/40 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10 hidden md:block">Inspect</button>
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

        <!-- Destinations -->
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
                    <div class="flex items-center gap-6 cursor-pointer flex-1" @click="openPreview({{ $dest->toJson() }}, 'destination')">
                        <div class="w-16 h-16 rounded-2xl overflow-hidden shadow-2xl bg-white/5 flex-shrink-0 group-hover:scale-105 transition-transform">
                             <img src="{{ $dest->image }}" class="w-full h-full object-cover">
                        </div>
                        <div class="min-w-0">
                            <h4 class="text-lg font-bold text-white uppercase tracking-wider group-hover:text-tawa-gold transition-colors truncate">{{ $dest->name }}</h4>
                            <p class="text-xs text-white/40 font-semibold mt-1">
                                Category: {{ $dest->category }} • Updated: {{ $dest->updated_at->diffForHumans() }}
                            </p>
                            <p class="text-[10px] text-white/20 italic mt-1 line-clamp-1">"{{ Str::limit(strip_tags($dest->description), 150) }}"</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3 ml-6">
                        <button @click="openPreview({{ $dest->toJson() }}, 'destination')" class="px-6 py-2.5 rounded-xl bg-white/5 text-white/40 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10 hidden md:block">Full Profile</button>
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
        @e        <!-- Gallery Items -->
        @if($pendingGalleryItems->isNotEmpty())
        <section>
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-black text-white flex items-center gap-3">
                    <span class="w-2 h-8 bg-tawa-gold rounded-full"></span>
                    Pending Gallery Assets
                </h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                @foreach($pendingGalleryItems as $item)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex flex-col justify-between group cursor-pointer" @click="openPreview({{ $item->toJson() }}, 'gallery_item')">
                    <div class="flex items-center gap-4 mb-4">
                        <div class="w-20 h-20 rounded-2xl overflow-hidden shadow-2xl bg-white/5 flex-shrink-0 group-hover:scale-105 transition-transform">
                                <img src="{{ $item->image_path }}" class="w-full h-full object-cover">
                        </div>
                        <div class="min-w-0">
                            <h4 class="text-sm font-bold text-white uppercase tracking-wider line-clamp-1 group-hover:text-tawa-gold transition-colors">{{ $item->title ?? ($item->destination->name ?? 'Untitled Asset') }}</h4>
                            <p class="text-[10px] text-white/40 font-semibold mt-1">
                                {{ $item->category ?? 'Gallery Image' }} • {{ $item->created_at->diffForHumans() }}
                            </p>
                            @if($item->caption)
                                <p class="text-[10px] text-white/30 italic mt-1 line-clamp-1">"{{ $item->caption }}"</p>
                            @endif
                            <span class="text-[9px] font-black text-tawa-gold mt-2 uppercase tracking-widest">Tap for deep view</span>
                        </div>
                    </div>
                    <div class="flex items-center gap-3" @click.stop>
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

        <!-- Media Photos/Videos -->
        @if($pendingMediaPhotos->isNotEmpty() || $pendingMediaVideos->isNotEmpty())
        <section>
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-black text-white flex items-center gap-3">
                    <span class="w-2 h-8 bg-orange-500 rounded-full"></span>
                    Pending Media Assets (Photos/Videos)
                </h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                @foreach($pendingMediaPhotos as $photo)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex flex-col justify-between group cursor-pointer" @click="openPreview({{ $photo->toJson() }}, 'media_photo')">
                    <div class="flex items-center gap-4 mb-4">
                        <div class="w-20 h-20 rounded-2xl overflow-hidden shadow-2xl bg-white/5 flex-shrink-0 group-hover:scale-105 transition-transform">
                                <img src="{{ $photo->image_path }}" class="w-full h-full object-cover">
                        </div>
                        <div class="min-w-0">
                            <h4 class="text-sm font-bold text-white uppercase tracking-wider line-clamp-1 group-hover:text-tawa-gold transition-colors">{{ $photo->title ?? 'Media Photo' }}</h4>
                            <p class="text-[10px] text-white/40 font-semibold mt-1">{{ $photo->category }} • {{ $photo->created_at->diffForHumans() }}</p>
                            @if($photo->caption)
                                <p class="text-[10px] text-white/30 italic mt-1 line-clamp-1">"{{ $photo->caption }}"</p>
                            @endif
                            <span class="text-[9px] font-black text-tawa-gold mt-2 uppercase tracking-widest">Full Aspect View</span>
                        </div>
                    </div>
                    <div class="flex items-center gap-3" @click.stop>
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
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex flex-col justify-between group cursor-pointer" @click="openPreview({{ $video->toJson() }}, 'media_video')">
                    <div class="flex items-center gap-4 mb-4">
                        <div class="w-20 h-20 rounded-2xl overflow-hidden shadow-2xl bg-black flex-shrink-0 flex items-center justify-center relative group-hover:scale-105 transition-transform">
                            @if($video->is_youtube)
                                <img src="{{ $video->thumbnail }}" class="w-full h-full object-cover opacity-50">
                            @else
                                <div class="text-white/20">Video</div>
                            @endif
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 absolute text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /></svg>
                        </div>
                        <div class="min-w-0">
                            <h4 class="text-sm font-bold text-white uppercase tracking-wider line-clamp-1 group-hover:text-tawa-gold transition-colors">{{ $video->title }}</h4>
                            <p class="text-[10px] text-white/40 font-semibold mt-1">{{ $video->category }} • {{ $video->created_at->diffForHumans() }}</p>
                            <span class="text-[9px] font-black text-tawa-gold mt-2 uppercase tracking-widest">Video Deep Review</span>
                        </div>
                    </div>
                    <div class="flex items-center gap-3" @click.stop>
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

        <!-- Testimonials -->
        @if($pendingTestimonials->isNotEmpty())
        <section>
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-black text-white flex items-center gap-3">
                    <span class="w-2 h-8 bg-purple-500 rounded-full"></span>
                    Pending Visitor Feedback
                </h3>
            </div>
            <div class="grid grid-cols-1 gap-4">
                @foreach($pendingTestimonials as $test)
                <div class="dashboard-card p-6 rounded-3xl border border-white/5 flex items-center justify-between group hover:border-purple-500/20">
                    <div class="flex items-center gap-6 cursor-pointer flex-1" @click="openPreview({{ $test->toJson() }}, 'testimonial')">
                        <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                             <span class="font-black">{{ substr($test->name, 0, 1) }}</span>
                        </div>
                        <div class="min-w-0">
                            <h4 class="text-base font-bold text-white group-hover:text-tawa-gold transition-colors">{{ $test->name }}</h4>
                            <p class="text-[11px] text-white/50 italic mt-1 leading-relaxed line-clamp-2">"{{ $test->content }}"</p>
                            @if($test->rating)
                            <div class="flex gap-0.5 mt-2">
                                @for($i=0; $i<$test->rating; $i++)
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-2.5 w-2.5 text-yellow-500 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                @endfor
                            </div>
                            @endif
                        </div>
                    </div>
                    <div class="flex items-center gap-3 ml-6">
                        <button @click="openPreview({{ $test->toJson() }}, 'testimonial')" class="px-6 py-2.5 rounded-xl bg-white/5 text-white/40 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10 hidden md:block">Read More</button>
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
     @endif

        @if($totalPending === 0)
        <div class="flex flex-col items-center justify-center py-32 text-center">
            <div class="w-24 h-24 rounded-full bg-emerald-500/5 flex items-center justify-center text-emerald-500/20 mb-6 scale-125">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <h3 class="text-2xl font-black text-white mb-2 tracking-tight uppercase">Queue Crystal Clear</h3>
            <p class="text-xs font-bold text-white/30 uppercase tracking-[0.2em]">All tactical operations are up to date.</p>
        </div>
        @endif
    </div>

    <!-- HISTORY TAB -->
    <div class="space-y-8" x-show="tab === 'history'" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 translate-y-4" x-transition:enter-end="opacity-100 translate-y-0">
        <div class="bg-white/[0.02] rounded-[2.5rem] border border-white/5 overflow-hidden">
            <table class="w-full text-left border-separate border-spacing-y-2 px-4">
                <thead>
                    <tr class="text-white/40 text-[10px] uppercase tracking-[0.2em] font-black">
                        <th class="px-6 py-6">Type & Content</th>
                        <th class="px-6 py-6 text-center">Outcome</th>
                        <th class="px-6 py-6 transition-all">Moderator</th>
                        <th class="px-6 py-6 text-center">Moderated At</th>
                        <th class="px-6 py-6 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-white/[0.02]">
                    @forelse($history as $item)
                    <tr class="group hover:bg-white/[0.02] transition-colors">
                        <td class="px-6 py-5">
                            <div class="flex items-center gap-4">
                                <div class="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/20 text-[10px] font-black uppercase">
                                    {{ substr($item->item_type, 0, 1) }}
                                </div>
                                <div class="min-w-0">
                                    <p class="text-sm font-bold text-white truncate max-w-xs">{{ $item->title ?? $item->name ?? 'Untitled Item' }}</p>
                                    <p class="text-[10px] text-white/30 font-black uppercase tracking-widest">{{ str_replace('_', ' ', $item->item_type) }}</p>
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-5 text-center">
                            <span class="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest {{ $item->status === 'published' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400' }}">
                                {{ $item->status === 'published' ? 'APPROVED' : 'REJECTED' }}
                            </span>
                        </td>
                        <td class="px-6 py-5">
                            <div class="flex items-center gap-2">
                                <div class="w-6 h-6 rounded-full bg-tawa-gold/20 flex items-center justify-center text-[8px] font-black text-tawa-gold uppercase">
                                    {{ substr($item->moderator->name ?? 'M', 0, 1) }}
                                </div>
                                <span class="text-xs font-bold text-white/60">{{ $item->moderator->name ?? 'Administrator' }}</span>
                            </div>
                        </td>
                        <td class="px-6 py-5 text-center text-xs font-bold text-white/30 tabular-nums">
                            {{ $item->moderated_at ? \Carbon\Carbon::parse($item->moderated_at)->format('M d, H:i') : 'N/A' }}
                        </td>
                        <td class="px-6 py-5 text-right">
                            <div class="flex items-center justify-end gap-2">
                                <button @click="openPreview({{ $item->toJson() }}, '{{ $item->item_type }}')" class="p-2 rounded-lg bg-white/5 text-white/40 hover:text-white transition-all border border-white/5" title="View Full Log">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                </button>
                                @if($item->status === 'published')
                                <form action="{{ route('admin.moderation.reject', ['type' => $item->item_type, 'id' => $item->id]) }}" method="POST">
                                    @csrf
                                    <button type="submit" class="p-2 rounded-lg bg-white/5 text-red-400 hover:bg-red-500/10 transition-all shadow border border-white/5" title="Revert Approval">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                                        </svg>
                                    </button>
                                </form>
                                @else
                                <form action="{{ route('admin.moderation.approve', ['type' => $item->item_type, 'id' => $item->id]) }}" method="POST">
                                    @csrf
                                    <button type="submit" class="p-2 rounded-lg bg-white/5 text-emerald-400 hover:bg-emerald-500/10 transition-all shadow border border-white/5" title="Approve Item">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </button>
                                </form>
                                @endif
                            </div>
                        </td>
                    </tr>
                    @empty
                    <tr>
                        <td colspan="5" class="px-6 py-32 text-center">
                            <p class="text-xs font-black text-white/20 uppercase tracking-[0.2em]">No historical data found in the tactical logs.</p>
                        </td>
                    </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>
</div>

<script src="https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
@endsection
