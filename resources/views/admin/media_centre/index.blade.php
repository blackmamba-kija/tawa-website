@extends('layouts.admin')

@section('header', 'Media Centre Management')

@section('content')
    @php
        $user = auth()->user();
        $canNews = $user->hasPermission('manage_news');
        $canAnnouncements = $user->hasPermission('manage_announcements');
        $canMedia = $user->hasPermission('manage_media');
        $canPublications = $user->hasPermission('manage_publications');
        
        // Find first active tab
        $activeTab = 'latest';
        if ($canNews) $activeTab = 'latest';
        elseif ($canAnnouncements) $activeTab = 'announcements';
        elseif ($canMedia) $activeTab = 'photos';
        elseif ($canPublications) $activeTab = 'publications';
    @endphp

    @if(session('success'))
        <div class="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-2xl text-green-200 text-xs font-bold animate-fade-in flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>
            {{ session('success') }}
        </div>
    @endif

    @if($errors->any())
        <div class="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-2xl text-red-200 text-xs font-bold animate-fade-in">
            <div class="flex items-center gap-3 mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" /></svg>
                Please correct the following errors:
            </div>
            <ul class="list-disc list-inside ml-8 space-y-1">
                @foreach($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <div class="flex gap-4 border-b border-white/5 mb-8 flex-wrap">
        @if($canNews)
        <button onclick="showTab('latest')" id="tab-latest" class="tab-btn px-6 py-4 font-black uppercase text-[10px] tracking-[0.2em] {{ $activeTab == 'latest' ? 'border-b-2 border-tawa-gold text-tawa-gold' : 'border-transparent text-white/40' }} transition-all hover:text-white">Latest Events</button>
        <button onclick="showTab('upcoming')" id="tab-upcoming" class="tab-btn px-6 py-4 font-black uppercase text-[10px] tracking-[0.2em] border-b-2 border-transparent text-white/40 hover:text-white transition-all">Upcoming Events</button>
        @endif

        @if($canAnnouncements)
        <button onclick="showTab('announcements')" id="tab-announcements" class="tab-btn px-6 py-4 font-black uppercase text-[10px] tracking-[0.2em] border-b-2 {{ $activeTab == 'announcements' ? 'border-tawa-gold text-tawa-gold' : 'border-transparent text-white/40' }} hover:text-white transition-all">Announcements</button>
        @endif

        @if($canMedia)
        <button onclick="showTab('photos')" id="tab-photos" class="tab-btn px-6 py-4 font-black uppercase text-[10px] tracking-[0.2em] border-b-2 {{ $activeTab == 'photos' ? 'border-tawa-gold text-tawa-gold' : 'border-transparent text-white/40' }} hover:text-white transition-all">Photo Gallery</button>
        <button onclick="showTab('videos')" id="tab-videos" class="tab-btn px-6 py-4 font-black uppercase text-[10px] tracking-[0.2em] border-b-2 border-transparent text-white/40 hover:text-white transition-all">Video Gallery</button>
        @endif

        @if($canPublications)
        <button onclick="showTab('publications')" id="tab-publications" class="tab-btn px-6 py-4 font-black uppercase text-[10px] tracking-[0.2em] border-b-2 {{ $activeTab == 'publications' ? 'border-tawa-gold text-tawa-gold' : 'border-transparent text-white/40' }} hover:text-white transition-all">Publications</button>
        @endif
    </div>

    @if($canNews)
    <!-- Latest Events Tab -->
    <div id="latest-tab" class="tab-pane {{ $activeTab == 'latest' ? '' : 'hidden' }} animate-fade-up">
        <div class="bg-white/5 p-8 rounded-[2rem] shadow-2xl border border-white/5 mb-8 backdrop-blur-md">
            <h3 class="text-lg font-display font-black mb-6 flex items-center gap-3 text-white uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2v4a2 2 0 002 2h4" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h5" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12h10" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16h10" /></svg>
                Post New Event / News
            </h3>
            <form action="{{ route('admin.media-centre.news.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Article Title</label>
                            <input type="text" name="title" required class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Category</label>
                                <select name="category" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none">
                                    <option value="News" class="bg-[#1A2A1B]">News</option>
                                    <option value="Conservation" class="bg-[#1A2A1B]">Conservation</option>
                                    <option value="Community" class="bg-[#1A2A1B]">Community</option>
                                    <option value="Tourism" class="bg-[#1A2A1B]">Tourism</option>
                                    <option value="Operation" class="bg-[#1A2A1B]">Operation</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Event Date</label>
                                <input type="date" name="date" required value="{{ date('Y-m-d') }}" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                            </div>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Related Destination (Optional)</label>
                            <select name="destination_id" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none">
                                <option value="" class="bg-[#1A2A1B]">Global / Non-specific</option>
                                @foreach($destinations as $d)
                                    <option value="{{ $d->id }}" class="bg-[#1A2A1B]">{{ $d->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="space-y-4">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Visual Media & Gallery (Add as many as you need)</label>
                            
                            <div id="news-upload-zone" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                <!-- Upload Button -->
                                <label class="aspect-square rounded-2xl border-2 border-dashed border-white/10 hover:border-tawa-gold/50 bg-white/5 hover:bg-tawa-gold/5 flex flex-col items-center justify-center cursor-pointer transition-all group">
                                    <input type="file" name="image[]" multiple onchange="handleNewUpload(this, 'news-upload-zone')" class="hidden">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white/20 group-hover:text-tawa-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
                                    <span class="text-[9px] font-black text-white/20 group-hover:text-tawa-gold uppercase tracking-widest mt-2">Add Photo</span>
                                </label>
                            </div>
                            <p class="text-[9px] font-bold text-white/20 italic">The first photo will be used as the featured thumbnail.</p>
                        </div>
                        <div class="pt-4 flex flex-col gap-3">
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" name="is_featured" value="1" class="w-5 h-5 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                <span class="text-[10px] font-black text-white/40 group-hover:text-white uppercase tracking-widest transition-colors">Surface as Primary Story (Featured)</span>
                            </label>
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" name="show_on_main" value="1" checked class="w-5 h-5 rounded border-white/10 bg-white/5 text-tawa-blue focus:ring-tawa-blue/20">
                                <span class="text-[10px] font-black text-white/40 group-hover:text-white uppercase tracking-widest transition-colors">Show on Main Site (Global News)</span>
                            </label>
                        </div>
                    </div>
                        <div class="flex flex-col">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Article Content</label>
                            <textarea name="content" id="news-content-create" rows="12" class="rich-editor flex-1 w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all custom-scrollbar"></textarea>
                        </div>
                </div>
                <div class="mt-8 flex justify-end">
                    <button type="submit" class="bg-tawa-gold hover:bg-white text-tawa-green font-black px-10 py-4 rounded-xl shadow-xl transition-all active:scale-95 uppercase tracking-[0.2em] text-[10px]">Publish Article Now</button>
                </div>
            </form>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            @foreach($latestEvents as $index => $article)
                <div class="animate-fade-up delay-{{ ($index % 3) + 1 }} bg-white/5 rounded-2xl border border-white/5 shadow-2xl overflow-hidden flex flex-col md:flex-row backdrop-blur-md group">
                    <div class="w-full md:w-1/3 aspect-video md:aspect-auto overflow-hidden">
                        <img src="{{ $article->image ?? 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWExYTFhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZpbGw9IiMzMzMiIGZvbnQtc2l6ZT0iMjAiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjc1ZW0iPlRBV0EgTUVESUEgUE9SVEFMPC90ZXh0Pjwvc3ZnPg==' }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-700">
                    </div>
                    <div class="p-6 flex-1 flex flex-col justify-between">
                        <div>
                            <div class="flex justify-between items-start mb-3">
                                <span class="px-2 py-0.5 bg-tawa-gold/20 text-tawa-gold text-[9px] font-black uppercase rounded tracking-widest border border-tawa-gold/20">{{ $article->category }}</span>
                                <span class="text-[9px] font-bold text-white/30 uppercase tracking-widest">{{ $article->date->format('M d, Y') }}</span>
                            </div>
                            <h4 class="font-display font-black text-white mb-2 leading-tight group-hover:text-tawa-gold transition-colors">{{ $article->title }}</h4>
                            <p class="text-[11px] text-white/40 line-clamp-3 leading-relaxed">{{ \Illuminate\Support\Str::limit(strip_tags($article->content), 120) }}</p>
                        </div>
                        <div class="mt-6 flex flex-wrap gap-2">
                            <button 
                                onclick="openEditNews(this)" 
                                data-article="{{ json_encode($article->load('gallery')) }}"
                                class="px-3 py-2 bg-white/5 text-white/60 text-[9px] font-black uppercase rounded-lg hover:bg-white hover:text-tawa-green transition-all border border-white/10 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                Edit Content
                            </button>
                            <button 
                                onclick="openMediaVault(this)" 
                                data-article="{{ json_encode($article->load('gallery')) }}"
                                class="px-3 py-2 bg-tawa-gold/10 text-tawa-gold text-[9px] font-black uppercase rounded-lg hover:bg-tawa-gold hover:text-tawa-green transition-all border border-tawa-gold/20 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                Media Vault ({{ count($article->gallery) }})
                            </button>
                            <form action="{{ route('admin.media-centre.news.destroy', $article) }}" method="POST" onsubmit="return confirm('Delete this article?')">
                                @csrf @method('DELETE')
                                <button type="submit" class="px-3 py-2 bg-red-500/10 text-red-400 text-[9px] font-black uppercase rounded-lg hover:bg-red-500 hover:text-white transition-all border border-red-500/20">Delete</button>
                            </form>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>

    <!-- Upcoming Events Tab -->
    <div id="upcoming-tab" class="tab-pane hidden animate-fade-up">
        <div class="bg-white/5 p-8 rounded-[2rem] shadow-2xl border border-white/5 mb-8 backdrop-blur-md">
            <h3 class="text-lg font-display font-black mb-6 flex items-center gap-3 text-white uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2v4a2 2 0 002 2h4" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h5" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12h10" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16h10" /></svg>
                Post New Upcoming Event
            </h3>
            <form action="{{ route('admin.media-centre.news.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Event Title</label>
                            <input type="text" name="title" required class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Category</label>
                                <select name="category" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none">
                                    <option value="Upcoming" selected class="bg-[#1A2A1B]">Upcoming</option>
                                    <option value="Conservation" class="bg-[#1A2A1B]">Conservation</option>
                                    <option value="Community" class="bg-[#1A2A1B]">Community</option>
                                    <option value="Tourism" class="bg-[#1A2A1B]">Tourism</option>
                                    <option value="Operation" class="bg-[#1A2A1B]">Operation</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Future Event Date</label>
                                <input type="date" name="date" required class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                            </div>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Related Destination (Optional)</label>
                            <select name="destination_id" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none">
                                <option value="" class="bg-[#1A2A1B]">Global / Non-specific</option>
                                @foreach($destinations as $d)
                                    <option value="{{ $d->id }}" class="bg-[#1A2A1B]">{{ $d->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="space-y-4">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Event Media & Gallery (Add as many as you need)</label>
                            
                            <div id="upcoming-upload-zone" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                <!-- Upload Button -->
                                <label class="aspect-square rounded-2xl border-2 border-dashed border-white/10 hover:border-tawa-gold/50 bg-white/5 hover:bg-tawa-gold/5 flex flex-col items-center justify-center cursor-pointer transition-all group">
                                    <input type="file" name="image[]" multiple onchange="handleNewUpload(this, 'upcoming-upload-zone')" class="hidden">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white/20 group-hover:text-tawa-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
                                    <span class="text-[9px] font-black text-white/20 group-hover:text-tawa-gold uppercase tracking-widest mt-2">Add Photo</span>
                                </label>
                            </div>
                            <p class="text-[9px] font-bold text-white/20 italic">The first photo will be used as the featured thumbnail.</p>
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Event Details</label>
                        <textarea name="content" id="upcoming-content-create" rows="12" class="rich-editor flex-1 w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all custom-scrollbar"></textarea>
                    </div>
                </div>
                <div class="mt-8 flex justify-end">
                    <button type="submit" class="bg-tawa-gold hover:bg-white text-tawa-green font-black px-10 py-4 rounded-xl shadow-xl transition-all active:scale-95 uppercase tracking-[0.2em] text-[10px]">Publish Upcoming Event Now</button>
                </div>
            </form>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            @foreach($upcomingEvents as $article)
                <div class="bg-white/5 rounded-2xl border border-white/5 shadow-2xl overflow-hidden flex flex-col md:flex-row backdrop-blur-md group">
                    <div class="w-full md:w-1/3 aspect-video md:aspect-auto overflow-hidden">
                        <img src="{{ $article->image ?? 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWExYTFhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZpbGw9IiMzMzMiIGZvbnQtc2l6ZT0iMjAiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjc1ZW0iPlRBV0EgTUVESUEgUE9SVEFMPC90ZXh0Pjwvc3ZnPg==' }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-700">
                    </div>
                    <div class="p-6 flex-1 flex flex-col justify-between">
                        <div>
                            <div class="flex justify-between items-start mb-3">
                                <span class="px-2 py-0.5 bg-tawa-gold/20 text-tawa-gold text-[9px] font-black uppercase rounded tracking-widest border border-tawa-gold/20">{{ $article->category }}</span>
                                <span class="text-[9px] font-bold text-white/30 uppercase tracking-widest">{{ $article->date->format('M d, Y') }}</span>
                            </div>
                            <h4 class="font-display font-black text-white mb-2 leading-tight group-hover:text-tawa-gold transition-colors">{{ $article->title }}</h4>
                            <p class="text-[11px] text-white/40 line-clamp-3 leading-relaxed">{{ \Illuminate\Support\Str::limit(strip_tags($article->content), 120) }}</p>
                        </div>
                        <div class="mt-6 flex flex-wrap gap-2">
                            <button 
                                onclick="openEditNews(this)" 
                                data-article="{{ json_encode($article->load('gallery')) }}"
                                class="px-3 py-2 bg-white/5 text-white/60 text-[9px] font-black uppercase rounded-lg hover:bg-white hover:text-tawa-green transition-all border border-white/10 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                Edit Content
                            </button>
                            <button 
                                onclick="openMediaVault(this)" 
                                data-article="{{ json_encode($article->load('gallery')) }}"
                                class="px-3 py-2 bg-tawa-gold/10 text-tawa-gold text-[9px] font-black uppercase rounded-lg hover:bg-tawa-gold hover:text-tawa-green transition-all border border-tawa-gold/20 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                Media Vault ({{ count($article->gallery) }})
                            </button>
                            <form action="{{ route('admin.media-centre.news.destroy', $article) }}" method="POST" onsubmit="return confirm('Delete this event?')">
                                @csrf @method('DELETE')
                                <button type="submit" class="px-3 py-2 bg-red-500/10 text-red-400 text-[9px] font-black uppercase rounded-lg hover:bg-red-500 hover:text-white transition-all border border-red-500/20">Delete</button>
                            </form>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
    @endif

    @if($canAnnouncements)
    <!-- Announcements Tab -->
    <div id="announcements-tab" class="tab-pane {{ $activeTab == 'announcements' ? '' : 'hidden' }} animate-fade-up">
        <div class="bg-white/5 p-8 rounded-[2rem] shadow-2xl border border-white/5 mb-8 backdrop-blur-md">
            <h3 class="text-lg font-display font-black mb-6 flex items-center gap-3 text-white uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>
                Post New Announcement
            </h3>
            <form action="{{ route('admin.media-centre.announcements.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Announcement Title</label>
                            <input type="text" name="title" required class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Author / Dept</label>
                                <input type="text" name="author" placeholder="e.g. HQ Admin" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Type</label>
                                <select name="type" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none">
                                    <option value="Conservation" class="bg-[#1A2A1B]">Conservation</option>
                                    <option value="Community" class="bg-[#1A2A1B]">Community</option>
                                    <option value="Tourism" class="bg-[#1A2A1B]">Tourism</option>
                                    <option value="Operation" class="bg-[#1A2A1B]">Operation</option>
                                    <option value="Upcoming" class="bg-[#1A2A1B]">Upcoming</option>
                                    <option value="General" class="bg-[#1A2A1B]">General</option>
                                    <option value="Tender" class="bg-[#1A2A1B]">Tender</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Related Destination (Optional)</label>
                            <select name="destination_id" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none">
                                <option value="" class="bg-[#1A2A1B]">Global / Non-specific</option>
                                @foreach($destinations as $d)
                                    <option value="{{ $d->id }}" class="bg-[#1A2A1B]">{{ $d->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Banner Image (Optional)</label>
                            <input type="file" name="image" onchange="previewImage(this, 'announcement-preview')" class="w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white hover:file:bg-white/10 cursor-pointer">
                            <div id="announcement-preview" class="mt-4 hidden aspect-video rounded-xl overflow-hidden border border-white/10 bg-white/5 shadow-2xl">
                                <img src="" class="w-full h-full object-cover">
                            </div>
                        </div>
                        <div class="pt-4 flex flex-col gap-3">
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" name="is_featured" value="1" class="w-5 h-5 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                <span class="text-[10px] font-black text-white/40 group-hover:text-white uppercase tracking-widest transition-colors">Feature in Home Priority Bar (Marquee)</span>
                            </label>
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" name="show_on_main" value="1" checked class="w-5 h-5 rounded border-white/10 bg-white/5 text-tawa-blue focus:ring-tawa-blue/20">
                                <span class="text-[10px] font-black text-white/40 group-hover:text-white uppercase tracking-widest transition-colors">Show on Main Site (Global Announcement)</span>
                            </label>
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Detailed Info</label>
                        <textarea name="content" id="ann-content-create" rows="12" class="rich-editor flex-1 w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all custom-scrollbar"></textarea>
                    </div>
                </div>
                <div class="mt-8 flex justify-end">
                    <button type="submit" class="bg-tawa-gold hover:bg-white text-tawa-green font-black px-10 py-4 rounded-xl shadow-xl transition-all active:scale-95 uppercase tracking-[0.2em] text-[10px]">Post Announcement Now</button>
                </div>
            </form>
        </div>

        <div class="space-y-4">
            @foreach($announcements as $index => $item)
                <div class="animate-fade-up delay-{{ ($index % 3) + 1 }} bg-white/5 p-6 rounded-2xl border border-white/5 flex items-center justify-between hover:bg-white/[0.08] transition-all backdrop-blur-md group">
                    <div class="flex items-center gap-6">
                        <div class="w-16 h-12 bg-white/5 text-tawa-gold rounded-xl flex items-center justify-center group-hover:bg-tawa-gold group-hover:text-tawa-green transition-all overflow-hidden border border-white/10 shadow-lg">
                            @if($item->image_path)
                                <img src="{{ $item->image_path }}" class="w-full h-full object-cover">
                            @else
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                            @endif
                        </div>
                        <div>
                            <h4 class="font-display font-black text-white leading-tight group-hover:text-tawa-gold transition-colors">{{ $item->title }}</h4>
                            <div class="flex items-center gap-2 mt-1.5">
                                @if($item->is_featured)
                                <span class="px-1.5 py-0.5 bg-tawa-gold text-tawa-green text-[7px] font-black uppercase rounded tracking-tighter shadow-lg">PINNED</span>
                                @endif
                                <p class="text-[10px] font-bold text-white/30 uppercase tracking-widest">{{ $item->type }} • posted by <span class="text-white/50">{{ $item->author ?? 'Admin' }}</span></p>
                            </div>
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="openEditAnnouncement({{ json_encode($item) }})" class="w-10 h-10 rounded-xl bg-white/5 text-white/60 border border-white/10 flex items-center justify-center hover:bg-white hover:text-tawa-green transition-all shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </button>
                         <form action="{{ route('admin.media-centre.announcements.destroy', $item) }}" method="POST" onsubmit="return confirm('Remove this announcement?')">
                            @csrf @method('DELETE')
                            <button type="submit" class="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                         </form>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
    @endif

    @if($canMedia)
    <!-- Photos Tab -->
    <div id="photos-tab" class="tab-pane {{ $activeTab == 'photos' ? '' : 'hidden' }} animate-fade-up">
        <div class="bg-white/5 p-8 rounded-[2rem] shadow-2xl border border-white/5 mb-8 backdrop-blur-md">
            <h3 class="text-lg font-display font-black mb-6 flex items-center gap-3 text-white uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                Bulk Ingest Photos to Gallery
            </h3>
            <form action="{{ route('admin.media-centre.photos.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Batch Title Prefix (Optional)</label>
                        <input type="text" name="title" placeholder="e.g. Serengeti Patrol" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Gallery Category</label>
                        <select name="category" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none">
                            <option value="Conservation" class="bg-[#1A2A1B]">Conservation</option>
                            <option value="Community" class="bg-[#1A2A1B]">Community</option>
                            <option value="Tourism" class="bg-[#1A2A1B]">Tourism</option>
                            <option value="Operation" class="bg-[#1A2A1B]">Operation</option>
                            <option value="Upcoming" class="bg-[#1A2A1B]">Upcoming</option>
                            <option value="Wildlife" class="bg-[#1A2A1B]">Wildlife</option>
                        </select>
                    </div>
                    <div class="md:col-span-3">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Source Visuals (Multiple allowed)</label>
                        <input type="file" name="images[]" multiple required onchange="previewImage(this, 'photo-preview')" class="w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white hover:file:bg-white/10 cursor-pointer">
                        <div id="photo-preview" class="mt-4 hidden grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                            <!-- Populated by JS -->
                        </div>
                    </div>
                    <div class="md:col-span-3">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Description (Optional)</label>
                        <textarea name="description" id="photo-description-create" rows="4" class="rich-editor w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all custom-scrollbar"></textarea>
                    </div>
                </div>
                <div class="mt-8 flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/5">
                    <label class="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" name="is_featured" value="1" class="w-5 h-5 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20 focus:ring-offset-0 transition-all">
                        <span class="text-[10px] font-black text-white/40 group-hover:text-white uppercase tracking-widest transition-colors">Surface as Featured Asset (Homepage)</span>
                    </label>
                    <button type="submit" class="bg-tawa-gold hover:bg-white text-tawa-green font-black px-10 py-4 rounded-xl shadow-xl transition-all active:scale-95 uppercase tracking-[0.2em] text-[10px]">Ingest Asset Now</button>
                </div>
            </form>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            @foreach($photos as $index => $photo)
                <div class="animate-fade-up delay-{{ ($index % 5) + 1 }} relative aspect-square rounded-2xl overflow-hidden border border-white/5 group shadow-2xl backdrop-blur-md">
                    <img src="{{ $photo->image_path }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-700">
                    
                    @if(isset($photo->source_type) && $photo->source_type == 'news_gallery')
                        <div class="absolute top-2 left-2 z-10">
                            <span class="px-2 py-0.5 bg-tawa-gold text-tawa-green text-[7px] font-black uppercase rounded shadow-lg border border-tawa-gold/50">News Asset</span>
                        </div>
                    @endif
                    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center p-4 backdrop-blur-[2px]">
                        <p class="text-white text-[9px] font-black uppercase text-center mb-3 tracking-widest leading-tight truncate w-full">{{ $photo->title ?? 'Untitled' }}</p>
                        <div class="flex gap-2">
                            @if(!isset($photo->source_type) || $photo->source_type != 'news_gallery')
                                <button onclick="openEditPhoto({{ json_encode($photo) }})" class="w-10 h-10 rounded-xl bg-white/10 text-white border border-white/20 flex items-center justify-center hover:bg-blue-500 transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002-2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                </button>
                                <form action="{{ route('admin.media-centre.photos.destroy', $photo->id ?? 0) }}" method="POST" onsubmit="return confirm('Delete this photo?')">
                                    @csrf @method('DELETE')
                                    <button type="submit" class="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-xl">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                    </button>
                                </form>
                            @else
                                <button onclick="window.open('{{ $photo->image_path }}', '_blank')" class="px-4 py-2 bg-tawa-gold/20 text-tawa-gold text-[9px] font-black uppercase rounded-lg hover:bg-tawa-gold hover:text-tawa-green transition-all border border-tawa-gold/20 flex items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    Preview
                                </button>
                            @endif
                        </div>
                    </div>
                    @if(!empty($photo->is_featured))
                    <div class="absolute top-3 right-3 p-1.5 bg-tawa-gold rounded-full shadow-xl border border-white/20 animate-pulse">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-tawa-green" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>
                    @endif
                </div>
            @endforeach
        </div>
    </div>

    <!-- Videos Tab -->
    <div id="videos-tab" class="tab-pane {{ $activeTab == 'videos' ? '' : 'hidden' }} animate-fade-up">
        @if($errors->any())
            <div class="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-2xl mb-6 font-bold uppercase text-xs tracking-widest">
                <ul class="list-disc pl-5">
                    @foreach($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif
        <div class="bg-white/5 p-8 rounded-[2rem] shadow-2xl border border-white/5 mb-8 backdrop-blur-md">
            <h3 class="text-lg font-display font-black mb-6 flex items-center gap-3 text-white uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                Post Video Resource
            </h3>
            <form action="{{ route('admin.media-centre.videos.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Resource Title</label>
                            <input type="text" name="title" required class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">YouTube URL</label>
                                <input type="url" name="video_url" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold" placeholder="https://youtube.com/...">
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">OR File Ingestion</label>
                                <input type="file" name="video_file" class="w-full text-xs text-white/40 file:mr-2 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-[9px] file:font-black file:bg-white/5 file:text-white">
                            </div>
                        </div>
                    </div>
                    <div class="space-y-6">
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Category</label>
                                <select name="category" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none">
                                    <option value="Conservation" class="bg-[#1A2A1B]">Conservation</option>
                                    <option value="Tourism" class="bg-[#1A2A1B]">Tourism</option>
                                    <option value="Operation" class="bg-[#1A2A1B]">Operation</option>
                                    <option value="Wildlife" class="bg-[#1A2A1B]">Wildlife</option>
                                    <option value="Documentary" class="bg-[#1A2A1B]">Documentary</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Cover Poster (Thumbnail)</label>
                                <input type="file" name="thumbnail" onchange="previewImage(this, 'video-preview')" class="w-full text-xs text-white/40 file:mr-2 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-[9px] file:font-black file:bg-white/5 file:text-white">
                            </div>
                        </div>
                        <div id="video-preview" class="mt-2 hidden aspect-video rounded-xl overflow-hidden border border-white/10 bg-white/5 h-24 shadow-2xl">
                            <img src="" class="w-full h-full object-cover">
                        </div>
                    </div>
                    <div class="md:col-span-2">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Description (Optional)</label>
                        <textarea name="description" id="video-description-create" rows="4" class="rich-editor w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all custom-scrollbar"></textarea>
                    </div>
                </div>
                <div class="mt-8 flex justify-end">
                    <button type="submit" class="bg-tawa-gold hover:bg-white text-tawa-green font-black px-10 py-4 rounded-xl shadow-xl transition-all active:scale-95 uppercase tracking-[0.2em] text-[10px]">Register Asset Now</button>
                </div>
            </form>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            @foreach($videos as $index => $video)
                <div class="animate-fade-up delay-{{ ($index % 3) + 1 }} bg-white/5 rounded-2xl border border-white/5 shadow-2xl overflow-hidden group backdrop-blur-md">
                    <div class="aspect-video relative overflow-hidden bg-black/40">
                        <img src="{{ $video->thumbnail ?? 'https://via.placeholder.com/640x360.png?text=No+Thumbnail' }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100">
                        @if($video->is_youtube && !$video->getRawOriginal('thumbnail'))
                            <div class="absolute top-3 right-3 bg-red-600/90 text-[9px] font-black text-white px-3 py-1 rounded-lg uppercase tracking-widest shadow-xl border border-white/10 backdrop-blur-md">
                                YT Primary
                            </div>
                        @endif
                        <div class="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-[8px] font-black text-white px-3 py-1 rounded-lg uppercase tracking-[0.2em] border border-white/10 z-10">
                            {{ $video->is_youtube ? 'YT Link' : 'Local File' }}
                        </div>
                        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all bg-black/40 backdrop-blur-[2px]">
                             <a href="{{ $video->is_youtube ? $video->video_url : $video->video_file_path }}" target="_blank" class="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-all border border-white/20">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                             </a>
                        </div>
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-start mb-3">
                            <span class="text-[9px] font-black text-tawa-gold uppercase tracking-widest px-2 py-0.5 bg-tawa-gold/10 border border-tawa-gold/20 rounded">{{ $video->category }}</span>
                        </div>
                        <h4 class="font-display font-black text-white leading-tight mb-3 group-hover:text-tawa-gold transition-colors">{{ $video->title }}</h4>
                        @if($video->is_youtube)
                            <p class="text-[9px] text-white/30 font-bold truncate mb-5">{{ $video->video_url }}</p>
                        @else
                            <p class="text-[9px] text-tawa-gold/40 font-bold mb-5 uppercase tracking-tighter">Direct Server Ingestion</p>
                        @endif
                        <div class="flex gap-2">
                            <button onclick="openEditVideo({{ json_encode($video) }})" class="flex-1 py-3 bg-white/10 text-white text-[10px] font-black uppercase rounded-xl border border-white/10 hover:bg-white hover:text-tawa-green transition-all shadow-xl">Edit</button>
                            <form action="{{ route('admin.media-centre.videos.destroy', $video) }}" method="POST" onsubmit="return confirm('Remove this video resource?')">
                                @csrf @method('DELETE')
                                <button type="submit" class="px-4 py-3 bg-red-500/10 text-red-400 text-[10px] font-black uppercase rounded-xl border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-xl">Delete</button>
                            </form>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
    @endif

    @if($canPublications)
    <!-- Publications Tab -->
    <div id="publications-tab" class="tab-pane {{ $activeTab == 'publications' ? '' : 'hidden' }} animate-fade-up">
        <div class="bg-white/5 p-8 rounded-[2rem] shadow-2xl border border-white/5 mb-8 backdrop-blur-md">
            <h3 class="text-lg font-display font-black mb-6 flex items-center gap-3 text-white uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Upload New Publication / Technical Report
            </h3>
            <form action="{{ route('admin.media-centre.publications.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Publication Title</label>
                            <input type="text" name="title" required class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Category</label>
                                <select name="category" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none">
                                    <option value="Newsletter" class="bg-[#1A2A1B]">Newsletter</option>
                                    <option value="Brochures" class="bg-[#1A2A1B]">Brochures</option>
                                    <option value="Research Publications" class="bg-[#1A2A1B]">Research Publications</option>
                                    <option value="Statistical Reports" class="bg-[#1A2A1B]">Statistical Reports</option>
                                    <option value="Financial Reports" class="bg-[#1A2A1B]">Financial Reports</option>
                                    <option value="Other Publications" class="bg-[#1A2A1B]">Other Publications</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Fiscal Year</label>
                                <input type="number" name="year" value="{{ date('Y') }}" class="w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                            </div>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Upload Source File (PDF/DOC)</label>
                            <input type="file" name="file" required class="w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white hover:file:bg-white/10 cursor-pointer">
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Executive Summary (Optional)</label>
                        <textarea name="description" id="pub-description-create" rows="8" class="rich-editor flex-1 w-full bg-white/5 rounded-xl border-white/10 px-4 py-3 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all custom-scrollbar"></textarea>
                    </div>
                </div>
                <div class="mt-8 flex justify-end">
                    <button type="submit" class="bg-tawa-gold hover:bg-white text-tawa-green font-black px-10 py-4 rounded-xl shadow-xl transition-all active:scale-95 uppercase tracking-[0.2em] text-[10px]">Library Integration Now</button>
                </div>
            </form>
        </div>

        <div class="space-y-4">
            @foreach($publications as $index => $pub)
                <div class="animate-fade-up delay-{{ ($index % 3) + 1 }} bg-white/5 p-6 rounded-2xl border border-white/5 shadow-2xl flex items-center justify-between hover:bg-white/[0.08] transition-all group backdrop-blur-md">
                    <div class="flex items-center gap-6">
                        <div class="w-14 h-14 bg-white/5 text-tawa-gold border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-tawa-gold group-hover:text-tawa-green transition-all shadow-xl">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                        </div>
                        <div>
                            <h4 class="font-display font-black text-white leading-tight mb-1 group-hover:text-tawa-gold transition-colors">{{ $pub->title }}</h4>
                            <p class="text-[9px] font-black text-white/30 uppercase tracking-widest">{{ $pub->category }} • <span class="text-white/50">{{ $pub->year }}</span> • <span class="text-white/20">{{ $pub->file_size }}</span></p>
                        </div>
                    </div>
                    <div class="flex gap-3">
                         <a href="{{ $pub->file_path }}" target="_blank" class="w-10 h-10 rounded-xl bg-white/5 text-blue-400 border border-white/10 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                         </a>
                         <button onclick="openEditPublication({{ json_encode($pub) }})" class="w-10 h-10 rounded-xl bg-white/5 text-white/60 border border-white/10 flex items-center justify-center hover:bg-white hover:text-tawa-green transition-all shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                         </button>
                         <form action="{{ route('admin.media-centre.publications.destroy', $pub) }}" method="POST" onsubmit="return confirm('Remove this publication from library?')">
                            @csrf @method('DELETE')
                            <button type="submit" class="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                         </form>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
    @endif
</div>

{{-- EDIT MODALS --}}
<div id="edit-news-modal" class="fixed inset-0 z-[100] hidden flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
    <div class="bg-[#121812] border border-white/10 rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl relative">
        <button onclick="closeModal('edit-news-modal')" class="absolute top-8 right-8 text-white/40 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l18 18" /></svg>
        </button>
        
        <div class="p-12">
            <h3 class="text-3xl font-display font-black text-white uppercase tracking-tight mb-8">Refine News Intelligence</h3>
            <form id="edit-news-form" method="POST" enctype="multipart/form-data">
                @csrf @method('PUT')
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Headline</label>
                            <input type="text" name="title" id="edit-news-title" required class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white font-bold outline-none focus:ring-4 focus:ring-tawa-gold/20">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Category</label>
                                <select name="category" id="edit-news-category" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white font-bold appearance-none outline-none">
                                    <option value="News">News</option>
                                    <option value="Conservation">Conservation</option>
                                    <option value="Community">Community</option>
                                    <option value="Tourism">Tourism</option>
                                    <option value="Operation">Operation</option>
                                    <option value="Upcoming">Upcoming</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Date</label>
                                <input type="date" name="date" id="edit-news-date" required class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white font-bold outline-none">
                            </div>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Institutional Assignment</label>
                            <select name="destination_id" id="edit-news-destination" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white font-bold appearance-none outline-none">
                                <option value="">Global / Non-specific</option>
                                @foreach($destinations as $d)
                                    <option value="{{ $d->id }}">{{ $d->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Visual Resource (Primary + Extra)</label>
                                <input type="file" name="image[]" multiple onchange="previewImage(this, 'edit-news-preview')" class="w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white cursor-pointer">
                                <div id="edit-news-preview" class="mt-4 aspect-video rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                                    <img src="" class="w-full h-full object-cover">
                                </div>
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Gallery Resource (Additional Photos)</label>
                                <input type="file" name="gallery_images[]" multiple class="w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white hover:file:bg-white/10 cursor-pointer">
                                <div id="edit-news-gallery" class="mt-4 grid grid-cols-3 gap-2">
                                    <!-- Populated by JS -->
                                </div>
                            </div>
                        </div>
                        <div class="pt-4">
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" name="is_featured" id="edit-news-featured" value="1" class="w-5 h-5 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                <span class="text-[10px] font-black text-white/40 group-hover:text-white uppercase tracking-widest transition-colors">Surface as Primary Story (Homepage)</span>
                            </label>
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Article Body</label>
                        <textarea name="content" id="edit-news-content" rows="12" class="rich-editor flex-1 w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white font-medium outline-none focus:ring-4 focus:ring-tawa-gold/20 custom-scrollbar"></textarea>
                    </div>
                </div>
                <div class="mt-10 flex justify-end">
                    <button type="submit" class="bg-tawa-gold text-tawa-green font-black px-12 py-5 rounded-2xl shadow-2xl hover:bg-white transition-all uppercase tracking-[0.2em] text-xs">Update Intelligence</button>
                </div>
            </form>
        </div>
    </div>
</div>

<div id="edit-announcement-modal" class="fixed inset-0 z-[100] hidden flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
    <div class="bg-[#121812] border border-white/10 rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl relative">
        <button onclick="closeModal('edit-announcement-modal')" class="absolute top-8 right-8 text-white/40 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l18 18" /></svg>
        </button>
        
        <div class="p-12">
            <h3 class="text-3xl font-display font-black text-white uppercase tracking-tight mb-8">Refine Global Broadcast</h3>
            <form id="edit-announcement-form" method="POST" enctype="multipart/form-data">
                @csrf @method('PUT')
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Announcement Subject</label>
                            <input type="text" name="title" id="edit-ann-title" required class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white font-bold outline-none focus:ring-4 focus:ring-tawa-gold/20">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Broadcaster / Dept</label>
                                <input type="text" name="author" id="edit-ann-author" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white font-bold outline-none">
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Classification</label>
                                <select name="type" id="edit-ann-type" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white font-bold appearance-none outline-none">
                                    <option value="Conservation">Conservation</option>
                                    <option value="Community">Community</option>
                                    <option value="Tourism">Tourism</option>
                                    <option value="Operation">Operation</option>
                                    <option value="Upcoming">Upcoming</option>
                                    <option value="General">General</option>
                                    <option value="Tender">Tender</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Associated Property</label>
                            <select name="destination_id" id="edit-ann-destination" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white font-bold appearance-none outline-none">
                                <option value="">Global / Non-specific</option>
                                @foreach($destinations as $d)
                                    <option value="{{ $d->id }}">{{ $d->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Broadcast Banner</label>
                            <input type="file" name="image" onchange="previewImage(this, 'edit-ann-preview')" class="w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white cursor-pointer">
                            <div id="edit-ann-preview" class="mt-4 aspect-video rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                                <img src="" class="w-full h-full object-cover">
                            </div>
                        </div>
                        <div class="pt-4">
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" name="is_featured" id="edit-ann-featured" value="1" class="w-5 h-5 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                <span class="text-[10px] font-black text-white/40 group-hover:text-white uppercase tracking-widest transition-colors">Feature in Home Priority Bar (Marquee)</span>
                            </label>
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2 px-1">Broadcast Transmission Details</label>
                        <textarea name="content" id="edit-ann-content" rows="12" class="rich-editor flex-1 w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white font-medium outline-none focus:ring-4 focus:ring-tawa-gold/20 custom-scrollbar"></textarea>
                    </div>
                </div>
                <div class="mt-10 flex justify-end">
                    <button type="submit" class="bg-tawa-gold text-tawa-green font-black px-12 py-5 rounded-2xl shadow-2xl hover:bg-white transition-all uppercase tracking-[0.2em] text-xs">Authorize Broadcast Update</button>
                </div>
            </form>
        </div>
    </div>
</div>

    <!-- Edit Photo Modal -->
    <div id="edit-photo-modal" class="fixed inset-0 z-[150] hidden">
        <div class="absolute inset-0 bg-black/80 backdrop-blur-md"></div>
        <div class="absolute inset-0 flex items-center justify-center p-4">
            <div class="bg-[#121812] border border-white/10 rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl">
                <div class="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <div>
                        <h3 class="text-xl font-black text-white uppercase tracking-tight">Modify Asset</h3>
                        <p class="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mt-1">Photo Gallery Resource</p>
                    </div>
                    <button onclick="closeModal('edit-photo-modal')" class="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <form id="edit-photo-form" method="POST" enctype="multipart/form-data" class="p-8 space-y-6">
                    @csrf @method('PUT')
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Resource Title</label>
                        <input type="text" name="title" id="edit-photo-title" class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 focus:ring-4 focus:ring-tawa-gold/5 transition-all">
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Operational Category</label>
                        <select name="category" id="edit-photo-category" class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 transition-all appearance-none" style="background-color: #1A2A1B;">
                            <option value="Conservation">Conservation</option>
                            <option value="Community">Community</option>
                            <option value="Tourism">Tourism</option>
                            <option value="Operation">Operation</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Replace Image (Optional)</label>
                        <input type="file" name="image" class="w-full text-white/40 file:mr-4 file:py-2.5 file:px-6 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-tawa-gold file:text-tawa-green hover:file:bg-white hover:file:text-tawa-green cursor-pointer transition-all">
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Description (Optional)</label>
                        <textarea name="description" id="edit-photo-description" rows="4" class="rich-editor w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 transition-all custom-scrollbar"></textarea>
                    </div>
                    <label class="flex items-center gap-4 cursor-pointer group p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-tawa-gold/20 transition-all">
                        <input type="checkbox" name="is_featured" id="edit-photo-featured" value="1" class="w-6 h-6 rounded-lg border-white/10 bg-black text-tawa-gold focus:ring-tawa-gold/50">
                        <div>
                            <p class="text-sm font-black text-white group-hover:text-tawa-gold transition-colors">Surface in Home Gallery</p>
                            <p class="text-[10px] font-bold text-white/30 uppercase tracking-wider">Visible on landing page featured grid</p>
                        </div>
                    </label>
                    <button type="submit" class="w-full bg-tawa-gold text-tawa-green font-black py-5 rounded-2xl shadow-2xl shadow-tawa-gold/10 hover:shadow-tawa-gold/20 transition-all active:scale-[0.98] uppercase tracking-[0.2em] text-xs">Commit Updates</button>
                </form>
            </div>
        </div>
    </div>

    <!-- Edit Video Modal -->
    <div id="edit-video-modal" class="fixed inset-0 z-[150] hidden">
        <div class="absolute inset-0 bg-black/80 backdrop-blur-md"></div>
        <div class="absolute inset-0 flex items-center justify-center p-4">
            <div class="bg-[#121812] border border-white/10 rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl">
                <div class="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <div>
                        <h3 class="text-xl font-black text-white uppercase tracking-tight">Stream Configuration</h3>
                        <p class="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mt-1">Video Resource Management</p>
                    </div>
                    <button onclick="closeModal('edit-video-modal')" class="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <form id="edit-video-form" method="POST" enctype="multipart/form-data" class="p-8 space-y-6">
                    @csrf @method('PUT')
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Video Title</label>
                        <input type="text" name="title" id="edit-video-title" required class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 transition-all">
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Resource Category</label>
                        <select name="category" id="edit-video-category" class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 transition-all appearance-none" style="background-color: #1A2A1B;">
                            <option value="Conservation">Conservation</option>
                            <option value="Community">Community</option>
                            <option value="Tourism">Tourism</option>
                            <option value="Operation">Operation</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">YouTube URL</label>
                        <input type="url" name="video_url" id="edit-video-url" placeholder="https://youtube.com/watch?v=..." class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 transition-all">
                    </div>
                    <div class="relative">
                        <div class="flex items-center gap-4 my-4">
                            <div class="h-px flex-1 bg-white/5"></div>
                            <span class="text-[9px] font-black text-white/20 uppercase tracking-[0.3em]">Alternate Ingestion</span>
                            <div class="h-px flex-1 bg-white/5"></div>
                        </div>
                        <input type="file" name="video_file" class="w-full text-white/40 file:mr-4 file:py-2.5 file:px-6 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white hover:file:bg-white/10 cursor-pointer transition-all">
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Description (Optional)</label>
                        <textarea name="description" id="edit-video-description" rows="4" class="rich-editor w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 transition-all custom-scrollbar"></textarea>
                    </div>
                    <button type="submit" class="w-full bg-tawa-gold text-tawa-green font-black py-5 rounded-2xl shadow-2xl hover:shadow-tawa-gold/20 transition-all active:scale-[0.98] uppercase tracking-[0.2em] text-xs">Update Resource</button>
                </form>
            </div>
        </div>
    </div>

    <!-- Edit Publication Modal -->
    <div id="edit-publication-modal" class="fixed inset-0 z-[150] hidden">
        <div class="absolute inset-0 bg-black/80 backdrop-blur-md"></div>
        <div class="absolute inset-0 flex items-center justify-center p-4">
            <div class="bg-[#121812] border border-white/10 rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl">
                <div class="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <div>
                        <h3 class="text-xl font-black text-white uppercase tracking-tight">Archive Management</h3>
                        <p class="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mt-1">Publication Resource Control</p>
                    </div>
                    <button onclick="closeModal('edit-publication-modal')" class="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <form id="edit-publication-form" method="POST" enctype="multipart/form-data" class="p-8 space-y-6">
                    @csrf @method('PUT')
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="md:col-span-2">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Publication Title</label>
                            <input type="text" name="title" id="edit-pub-title" required class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 transition-all">
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Library Category</label>
                            <select name="category" id="edit-pub-category" class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 transition-all appearance-none" style="background-color: #1A2A1B;">
                                <option value="Newsletter">Newsletter</option>
                                <option value="Brochures">Brochures</option>
                                <option value="Research Publications">Research Publications</option>
                                <option value="Statistical Reports">Statistical Reports</option>
                                <option value="Financial Reports">Financial Reports</option>
                                <option value="Other Publications">Other Publications</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Fiscal/Calendar Year</label>
                            <input type="text" name="year" id="edit-pub-year" class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 transition-all">
                        </div>
                        <div class="md:col-span-2">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Executive Summary</label>
                            <textarea name="description" id="edit-pub-description" rows="4" class="rich-editor w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold outline-none focus:border-tawa-gold/50 transition-all custom-scrollbar"></textarea>
                        </div>
                        <div class="md:col-span-2">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1">Replace Source Document (Optional)</label>
                            <input type="file" name="file" class="w-full text-white/40 file:mr-4 file:py-2.5 file:px-6 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white hover:file:bg-white/10 cursor-pointer transition-all">
                        </div>
                    </div>
                    <button type="submit" class="w-full bg-tawa-gold text-tawa-green font-black py-5 rounded-2xl shadow-2xl hover:shadow-tawa-gold/20 transition-all active:scale-[0.98] uppercase tracking-[0.2em] text-xs">Update Library Resource</button>
                </form>
            </div>
        </div>
    </div>
</div>

@push('scripts')
<script src="https://cdnjs.cloudflare.com/ajax/libs/tinymce/6.8.2/tinymce.min.js" referrerpolicy="origin"></script>
<script>
tinymce.init({
    selector: '.rich-editor',
    plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount',
    toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat',
    skin: 'oxide-dark',
    content_css: 'dark',
    height: 400,
    promotion: false,
    branding: false,
    setup: function (editor) {
        editor.on('init change keyup', function () {
            editor.save();
        });
    }
});

function showTab(tab) {
    document.querySelectorAll('.tab-pane').forEach(el => el.classList.add('hidden'));
    document.getElementById(tab + '-tab').classList.remove('hidden');
    
    document.querySelectorAll('.tab-btn').forEach(el => {
        el.classList.remove('border-tawa-gold', 'text-tawa-gold');
        el.classList.add('border-transparent', 'text-white/40');
    });
    
    const activeBtn = document.getElementById('tab-' + tab);
    activeBtn.classList.remove('border-transparent', 'text-white/40');
    activeBtn.classList.add('border-tawa-gold', 'text-tawa-gold');
}

function handleNewUpload(input, zoneId) {
    const zone = document.getElementById(zoneId);
    const addButton = input.parentElement;
    
    if (input.files && input.files.length > 0) {
        // Create a wrapper for this specific batch of files
        const batchWrapper = document.createElement('div');
        batchWrapper.className = 'contents'; // Doesn't break grid layout
        
        Array.from(input.files).forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const div = document.createElement('div');
                div.className = 'relative aspect-square rounded-2xl overflow-hidden border border-white/10 group animate-fade-in';
                div.innerHTML = `
                    <img src="${e.target.result}" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer" 
                         onclick="this.closest('.batch-item').remove()">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </div>
                `;
                div.classList.add('batch-item');
                
                // If we want to support removing INDIVIDUAL files from a multi-selection input, 
                // we'd need DataTransfer. For now, removing the div will remove the whole input if it's stored inside.
                // But wait, if they select 3 files, and remove one div, we want to remove just one file.
                // That's hard with standard inputs. 
                // Better: If they remove ANY div from this batch, we remove the whole batch input.
                // Or: We only allow one file per input if we want individual removal.
                
                zone.insertBefore(div, addButton);
            }
            reader.readAsDataURL(file);
        });

        // Hide the input and keep it in the form
        input.classList.add('hidden');
        input.className = 'batch-input hidden';
        
        // Storage container for the current input
        const storage = document.createElement('div');
        storage.style.display = 'none';
        storage.appendChild(input);
        zone.appendChild(storage);

        // Create a FRESH input for the add button
        const newInput = document.createElement('input');
        newInput.type = 'file';
        newInput.name = input.name;
        newInput.multiple = true;
        newInput.className = 'hidden';
        newInput.onchange = function() { handleNewUpload(this, zoneId); };
        addButton.appendChild(newInput);
    }
}

function previewImage(input, targetId) {
    const preview = document.getElementById(targetId);
    preview.innerHTML = '';
    
    if (input.files && input.files.length > 0) {
        preview.classList.remove('hidden');
        preview.className = 'mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3';
        
        Array.from(input.files).forEach(file => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const div = document.createElement('div');
                div.className = 'aspect-video rounded-xl overflow-hidden border border-white/10 bg-white/5';
                div.innerHTML = `<img src="${e.target.result}" class="w-full h-full object-cover">`;
                preview.appendChild(div);
            }
            reader.readAsDataURL(file);
        });
    } else {
        preview.classList.add('hidden');
    }
}

function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
    document.body.style.overflow = '';
}

function openEditPublication(pub) {
    const modal = document.getElementById('edit-publication-modal');
    const form = document.getElementById('edit-publication-form');
    form.action = `/admin/media-centre/publications/${pub.id}`;
    document.getElementById('edit-pub-title').value = pub.title || '';
    document.getElementById('edit-pub-category').value = pub.category || 'Newsletter';
    document.getElementById('edit-pub-year').value = pub.year || '';
    
    // Set TinyMCE content
    if (tinymce.get('edit-pub-description')) {
        tinymce.get('edit-pub-description').setContent(pub.description || '');
    } else {
        document.getElementById('edit-pub-description').value = pub.description || '';
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function openEditNews(el) {
    const article = typeof el === 'string' ? JSON.parse(el) : JSON.parse(el.getAttribute('data-article'));
    const modal = document.getElementById('edit-news-modal');
    const form = document.getElementById('edit-news-form');
    
    form.action = `/admin/media-centre/news/${article.id}`;
    document.getElementById('edit-news-title').value = article.title;
    document.getElementById('edit-news-category').value = article.category;
    document.getElementById('edit-news-date').value = article.date.split('T')[0];
    
    // Set TinyMCE content
    if (tinymce.get('edit-news-content')) {
        tinymce.get('edit-news-content').setContent(article.content || '');
    } else {
        document.getElementById('edit-news-content').value = article.content;
    }

    document.getElementById('edit-news-destination').value = article.destination_id || '';
    document.getElementById('edit-news-featured').checked = article.is_featured;
    
    const preview = document.getElementById('edit-news-preview');
    const img = preview.querySelector('img');
    if (article.image) {
        img.src = article.image;
        preview.classList.remove('hidden');
    } else {
        preview.classList.add('hidden');
    }

    // Handle Gallery
    const galleryContainer = document.getElementById('edit-news-gallery');
    galleryContainer.innerHTML = '';
    if (article.gallery && article.gallery.length > 0) {
        article.gallery.forEach(item => {
            const div = document.createElement('div');
            div.className = 'relative aspect-square rounded-lg overflow-hidden border border-white/10 group';
            div.innerHTML = `
                <img src="${item.image_path}" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer" onclick="this.parentElement.remove()">
                    <input type="hidden" name="remove_gallery_images[]" value="${item.id}" disabled>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </div>
            `;
            // When user clicks delete, we enable the hidden input
            div.querySelector('div').addEventListener('click', () => {
                const input = div.querySelector('input');
                input.disabled = false;
                div.style.display = 'none';
                form.appendChild(input); // Move input to form to ensure it's sent
            });
            galleryContainer.appendChild(div);
        });
    }
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function openMediaVault(el) {
    const article = typeof el === 'string' ? JSON.parse(el) : JSON.parse(el.getAttribute('data-article'));
    const modal = document.getElementById('media-vault-modal');
    const container = document.getElementById('vault-container');
    
    document.getElementById('vault-title').innerText = article.title;
    container.innerHTML = '';
    
    if (article.gallery && article.gallery.length > 0) {
        article.gallery.forEach(item => {
            const div = document.createElement('div');
            div.className = 'relative aspect-square rounded-xl overflow-hidden border border-white/10 group animate-fade-in';
            div.innerHTML = `
                <img src="${item.image_path}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button onclick="window.open('${item.image_path}', '_blank')" class="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-tawa-gold transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
    } else {
        container.innerHTML = `
            <div class="col-span-full py-20 text-center">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <p class="text-white/40 text-sm">No additional photos in this vault.</p>
            </div>
        `;
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function openEditAnnouncement(item) {
    const modal = document.getElementById('edit-announcement-modal');
    const form = document.getElementById('edit-announcement-form');
    
    form.action = `/admin/media-centre/announcements/${item.id}`;
    document.getElementById('edit-ann-title').value = item.title;
    document.getElementById('edit-ann-author').value = item.author || '';
    document.getElementById('edit-ann-type').value = item.type;
    
    // Set TinyMCE content
    if (tinymce.get('edit-ann-content')) {
        tinymce.get('edit-ann-content').setContent(item.content || '');
    } else {
        document.getElementById('edit-ann-content').value = item.content;
    }

    document.getElementById('edit-ann-destination').value = item.destination_id || '';
    document.getElementById('edit-ann-featured').checked = item.is_featured;
    
    const preview = document.getElementById('edit-ann-preview');
    const img = preview.querySelector('img');
    if (item.image_path) {
        img.src = item.image_path;
        preview.classList.remove('hidden');
    } else {
        preview.classList.add('hidden');
    }
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function openEditPhoto(photo) {
    const modal = document.getElementById('edit-photo-modal');
    const form = document.getElementById('edit-photo-form');
    
    form.action = `/admin/media-centre/photos/${photo.id}`;
    document.getElementById('edit-photo-title').value = photo.title || '';
    document.getElementById('edit-photo-category').value = photo.category || '';
    document.getElementById('edit-photo-featured').checked = photo.is_featured;
    
    if (tinymce.get('edit-photo-description')) {
        tinymce.get('edit-photo-description').setContent(photo.description || '');
    } else {
        document.getElementById('edit-photo-description').value = photo.description || '';
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function openEditVideo(video) {
    const modal = document.getElementById('edit-video-modal');
    const form = document.getElementById('edit-video-form');
    
    form.action = `/admin/media-centre/videos/${video.id}`;
    document.getElementById('edit-video-title').value = video.title || '';
    document.getElementById('edit-video-category').value = video.category || '';
    document.getElementById('edit-video-url').value = video.video_url || '';
    
    if (tinymce.get('edit-video-description')) {
        tinymce.get('edit-video-description').setContent(video.description || '');
    } else {
        document.getElementById('edit-video-description').value = video.description || '';
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}
</script>
@endpush
@endsection
