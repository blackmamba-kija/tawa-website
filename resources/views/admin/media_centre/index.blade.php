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

    <div class="flex gap-4 border-b border-gray-200 mb-6 flex-wrap">
        @if($canNews)
        <button onclick="showTab('latest')" id="tab-latest" class="tab-btn px-6 py-3 font-black uppercase text-xs tracking-widest {{ $activeTab == 'latest' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500' }} transition-all">Latest Events</button>
        <button onclick="showTab('upcoming')" id="tab-upcoming" class="tab-btn px-6 py-3 font-black uppercase text-xs tracking-widest border-b-2 border-transparent text-gray-500 hover:text-blue-600 transition-all">Upcoming Events</button>
        @endif

        @if($canAnnouncements)
        <button onclick="showTab('announcements')" id="tab-announcements" class="tab-btn px-6 py-3 font-black uppercase text-xs tracking-widest border-b-2 {{ $activeTab == 'announcements' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500' }} hover:text-blue-600 transition-all">Announcements</button>
        @endif

        @if($canMedia)
        <button onclick="showTab('photos')" id="tab-photos" class="tab-btn px-6 py-3 font-black uppercase text-xs tracking-widest border-b-2 {{ $activeTab == 'photos' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500' }} hover:text-blue-600 transition-all">Photo Gallery</button>
        <button onclick="showTab('videos')" id="tab-videos" class="tab-btn px-6 py-3 font-black uppercase text-xs tracking-widest border-b-2 border-transparent text-gray-500 hover:text-blue-600 transition-all">Video Gallery</button>
        @endif

        @if($canPublications)
        <button onclick="showTab('publications')" id="tab-publications" class="tab-btn px-6 py-3 font-black uppercase text-xs tracking-widest border-b-2 {{ $activeTab == 'publications' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500' }} hover:text-blue-600 transition-all">Publications</button>
        @endif
    </div>

    @if($canNews)
    <!-- Latest Events Tab -->
    <div id="latest-tab" class="tab-pane {{ $activeTab == 'latest' ? '' : 'hidden' }}">
        <div class="bg-white p-6 rounded-2xl shadow-sm border mb-8">
            <h3 class="text-lg font-black mb-4 flex items-center gap-2 text-blue-900 uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2v4a2 2 0 002 2h4" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h5" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12h10" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16h10" /></svg>
                Post New Event / News
            </h3>
            <form action="{{ route('admin.media-centre.news.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Article Title</label>
                            <input type="text" name="title" required class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-blue-50 transition-all">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Category</label>
                                <select name="category" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-blue-50 transition-all font-bold">
                                    <option value="News">News</option>
                                    <option value="Conservation">Conservation</option>
                                    <option value="Community">Community</option>
                                    <option value="Tourism">Tourism</option>
                                    <option value="Operation">Operation</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Event Date</label>
                                <input type="date" name="date" required value="{{ date('Y-m-d') }}" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-blue-50 transition-all">
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Related Destination (Optional)</label>
                            <select name="destination_id" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-blue-50 transition-all font-bold">
                                <option value="">Global / Non-specific</option>
                                @foreach($destinations as $d)
                                    <option value="{{ $d->id }}">{{ $d->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Featured Image</label>
                            <input type="file" name="image" onchange="previewImage(this, 'latest-news-preview')" class="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer">
                            <div id="latest-news-preview" class="mt-4 hidden aspect-video rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                                <img src="" class="w-full h-full object-cover">
                            </div>
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Article Content</label>
                        <textarea name="content" rows="8" required class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-blue-50 transition-all"></textarea>
                    </div>
                </div>
                <div class="mt-6 flex justify-end">
                    <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white font-black px-8 py-3 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95 uppercase tracking-widest text-xs">Publish Article</button>
                </div>
            </form>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            @foreach($latestEvents as $article)
                <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row">
                    <div class="w-full md:w-1/3 aspect-video md:aspect-auto">
                        <img src="{{ $article->image ?? 'https://via.placeholder.com/300x200' }}" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6 flex-1 flex flex-col justify-between">
                        <div>
                            <div class="flex justify-between items-start mb-2">
                                <span class="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-black uppercase rounded text-xs">{{ $article->category }}</span>
                                <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ $article->date->format('M d, Y') }}</span>
                            </div>
                            <h4 class="font-black text-gray-900 mb-2 leading-tight">{{ $article->title }}</h4>
                            <p class="text-xs text-gray-500 line-clamp-3">{{ \Illuminate\Support\Str::limit(strip_tags($article->content), 120) }}</p>
                        </div>
                        <div class="mt-4 flex gap-2">
                            <button onclick="openEditNews({{ json_encode($article) }})" class="px-3 py-2 bg-gray-100 text-gray-600 text-[10px] font-black uppercase rounded-lg hover:bg-blue-600 hover:text-white transition-all">Edit</button>
                            <form action="{{ route('admin.media-centre.news.destroy', $article) }}" method="POST" onsubmit="return confirm('Delete this article?')">
                                @csrf @method('DELETE')
                                <button type="submit" class="px-3 py-2 bg-red-50 text-red-500 text-[10px] font-black uppercase rounded-lg hover:bg-red-600 hover:text-white transition-all">Delete</button>
                            </form>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>

    <!-- Upcoming Events Tab -->
    <div id="upcoming-tab" class="tab-pane hidden">
        <div class="bg-white p-6 rounded-2xl shadow-sm border mb-8">
            <h3 class="text-lg font-black mb-4 flex items-center gap-2 text-indigo-900 uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2v4a2 2 0 002 2h4" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h5" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12h10" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16h10" /></svg>
                Post New Upcoming Event
            </h3>
            <form action="{{ route('admin.media-centre.news.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Event Title</label>
                            <input type="text" name="title" required class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-indigo-50 transition-all">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Category</label>
                                <select name="category" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-indigo-50 transition-all font-bold">
                                    <option value="Upcoming" selected>Upcoming</option>
                                    <option value="Conservation">Conservation</option>
                                    <option value="Community">Community</option>
                                    <option value="Tourism">Tourism</option>
                                    <option value="Operation">Operation</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Future Event Date</label>
                                <input type="date" name="date" required class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-indigo-50 transition-all">
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Related Destination (Optional)</label>
                            <select name="destination_id" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-indigo-50 transition-all font-bold">
                                <option value="">Global / Non-specific</option>
                                @foreach($destinations as $d)
                                    <option value="{{ $d->id }}">{{ $d->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Event Banner</label>
                            <input type="file" name="image" onchange="previewImage(this, 'upcoming-news-preview')" class="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-indigo-600 file:text-white hover:file:bg-indigo-700 cursor-pointer">
                            <div id="upcoming-news-preview" class="mt-4 hidden aspect-video rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                                <img src="" class="w-full h-full object-cover">
                            </div>
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Event Details</label>
                        <textarea name="content" rows="8" required class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-indigo-50 transition-all"></textarea>
                    </div>
                </div>
                <div class="mt-6 flex justify-end">
                    <button type="submit" class="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-8 py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95 uppercase tracking-widest text-xs">Publish Upcoming Event</button>
                </div>
            </form>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            @foreach($upcomingEvents as $article)
                <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row">
                    <div class="w-full md:w-1/3 aspect-video md:aspect-auto">
                        <img src="{{ $article->image ?? 'https://via.placeholder.com/300x200' }}" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6 flex-1 flex flex-col justify-between">
                        <div>
                            <div class="flex justify-between items-start mb-2">
                                <span class="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase rounded text-xs">{{ $article->category }}</span>
                                <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ $article->date->format('M d, Y') }}</span>
                            </div>
                            <h4 class="font-black text-gray-900 mb-2 leading-tight">{{ $article->title }}</h4>
                            <p class="text-xs text-gray-500 line-clamp-3">{{ \Illuminate\Support\Str::limit(strip_tags($article->content), 120) }}</p>
                        </div>
                        <div class="mt-4 flex gap-2">
                            <button onclick="openEditNews({{ json_encode($article) }})" class="px-3 py-2 bg-gray-100 text-gray-600 text-[10px] font-black uppercase rounded-lg hover:bg-blue-600 hover:text-white transition-all">Edit</button>
                            <form action="{{ route('admin.media-centre.news.destroy', $article) }}" method="POST" onsubmit="return confirm('Delete this event?')">
                                @csrf @method('DELETE')
                                <button type="submit" class="px-3 py-2 bg-red-50 text-red-500 text-[10px] font-black uppercase rounded-lg hover:bg-red-600 hover:text-white transition-all">Delete</button>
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
    <div id="announcements-tab" class="tab-pane {{ $activeTab == 'announcements' ? '' : 'hidden' }}">
        <div class="bg-white p-6 rounded-2xl shadow-sm border mb-8">
            <h3 class="text-lg font-black mb-4 flex items-center gap-2 text-tawa-gold uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>
                Post New Announcement
            </h3>
            <form action="{{ route('admin.media-centre.announcements.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Announcement Title</label>
                            <input type="text" name="title" required class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-yellow-50 transition-all">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Author / Dept</label>
                                <input type="text" name="author" placeholder="e.g. HQ Admin" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-yellow-50 transition-all">
                            </div>
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Type</label>
                                <select name="type" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-yellow-50 transition-all font-bold">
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
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Related Destination (Optional)</label>
                            <select name="destination_id" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-yellow-50 transition-all font-bold">
                                <option value="">Global / Non-specific</option>
                                @foreach($destinations as $d)
                                    <option value="{{ $d->id }}">{{ $d->name }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Banner Image (Optional)</label>
                            <input type="file" name="image" onchange="previewImage(this, 'announcement-preview')" class="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-tawa-gold file:text-tawa-green hover:file:bg-yellow-600 cursor-pointer">
                            <div id="announcement-preview" class="mt-4 hidden aspect-video rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                                <img src="" class="w-full h-full object-cover">
                            </div>
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Detailed Info</label>
                        <textarea name="content" rows="8" required class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-yellow-50 transition-all"></textarea>
                    </div>
                </div>
                <div class="mt-6 flex justify-end">
                    <button type="submit" class="bg-tawa-gold hover:bg-yellow-600 text-tawa-green font-black px-8 py-3 rounded-xl shadow-lg shadow-yellow-100 transition-all active:scale-95 uppercase tracking-widest text-xs">Post Announcement</button>
                </div>
            </form>
        </div>

        <div class="space-y-4">
            @foreach($announcements as $item)
                <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between hover:bg-gray-50 transition-all group">
                    <div class="flex items-center gap-4">
                        <div class="w-16 h-12 bg-yellow-50 text-tawa-gold rounded-xl flex items-center justify-center group-hover:bg-tawa-gold group-hover:text-white transition-all overflow-hidden border">
                            @if($item->image_path)
                                <img src="{{ $item->image_path }}" class="w-full h-full object-cover">
                            @else
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                            @endif
                        </div>
                        <div>
                            <h4 class="font-black text-gray-900 leading-tight">{{ $item->title }}</h4>
                            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{{ $item->type }} • posted by {{ $item->author ?? 'Admin' }}</p>
                        </div>
                    </div>
                    <div class="flex gap-2">
                         <form action="{{ route('admin.media-centre.announcements.destroy', $item) }}" method="POST" onsubmit="return confirm('Remove this announcement?')">
                            @csrf @method('DELETE')
                            <button type="submit" class="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-600 hover:text-white transition-all">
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
    <div id="photos-tab" class="tab-pane {{ $activeTab == 'photos' ? '' : 'hidden' }}">
        <div class="bg-white p-6 rounded-2xl shadow-sm border mb-8">
            <h3 class="text-lg font-black mb-4 flex items-center gap-2 text-green-700 uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                Add Photo to Gallery
            </h3>
            <form action="{{ route('admin.media-centre.photos.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Photo Title</label>
                        <input type="text" name="title" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-green-50 transition-all">
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Gallery Category</label>
                        <select name="category" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-green-50 transition-all font-bold">
                            <option value="Conservation">Conservation</option>
                            <option value="Community">Community</option>
                            <option value="Tourism">Tourism</option>
                            <option value="Operation">Operation</option>
                            <option value="Upcoming">Upcoming</option>
                            <option value="Wildlife">Wildlife</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Select Image</label>
                        <input type="file" name="image" required onchange="previewImage(this, 'photo-preview')" class="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-green-600 file:text-white hover:file:bg-green-700 cursor-pointer">
                        <div id="photo-preview" class="mt-4 hidden aspect-square rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                            <img src="" class="w-full h-full object-cover">
                        </div>
                    </div>
                </div>
                <div class="mt-6 flex justify-between items-center">
                    <label class="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" name="is_featured" value="1" class="rounded text-green-600 focus:ring-green-500">
                        <span class="text-xs font-black text-gray-400 uppercase tracking-widest">Mark as Featured (Shown on home)</span>
                    </label>
                    <button type="submit" class="bg-green-600 hover:bg-green-700 text-white font-black px-8 py-3 rounded-xl shadow-lg shadow-green-100 transition-all active:scale-95 uppercase tracking-widest text-xs">Upload Photo</button>
                </div>
            </form>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            @foreach($photos as $photo)
                <div class="relative aspect-square rounded-2xl overflow-hidden border border-gray-100 group shadow-sm">
                    <img src="{{ $photo->image_path }}" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center p-4">
                        <p class="text-white text-[10px] font-black uppercase text-center mb-1">{{ $photo->title ?? 'Untitled' }}</p>
                        <form action="{{ route('admin.media-centre.photos.destroy', $photo) }}" method="POST" onsubmit="return confirm('Delete this photo?')">
                            @csrf @method('DELETE')
                            <button type="submit" class="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                        </form>
                    </div>
                    @if($photo->is_featured)
                    <div class="absolute top-2 right-2 p-1 bg-yellow-400 rounded-full shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>
                    @endif
                </div>
            @endforeach
        </div>
    </div>

    <!-- Videos Tab -->
    <div id="videos-tab" class="tab-pane hidden">
        @if($errors->any())
            <div class="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-2xl mb-6 font-bold uppercase text-xs tracking-widest">
                <ul class="list-disc pl-5">
                    @foreach($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif
        <div class="bg-white p-6 rounded-2xl shadow-sm border mb-8">
            <h3 class="text-lg font-black mb-4 flex items-center gap-2 text-purple-700 uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                Post Video Link
            </h3>
            <form action="{{ route('admin.media-centre.videos.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Video Title</label>
                            <input type="text" name="title" required class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-purple-50 transition-all">
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">YouTube/Vimeo URL</label>
                                <input type="url" name="video_url" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-purple-50 transition-all" placeholder="https://youtube.com/...">
                            </div>
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">OR Upload Video File</label>
                                <input type="file" name="video_file" class="w-full text-xs text-gray-500 file:mr-2 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:bg-purple-600 file:text-white">
                            </div>
                        </div>
                    </div>
                    <div class="space-y-4">
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Category</label>
                                <select name="category" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-purple-50 transition-all font-bold">
                                    <option value="Conservation">Conservation</option>
                                    <option value="Tourism">Tourism</option>
                                    <option value="Operation">Operation</option>
                                    <option value="Wildlife">Wildlife</option>
                                    <option value="Documentary">Documentary</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Custom Thumbnail</label>
                                <input type="file" name="thumbnail" onchange="previewImage(this, 'video-preview')" class="w-full text-xs text-gray-500 file:mr-2 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:bg-purple-600 file:text-white">
                            </div>
                        </div>
                        <div id="video-preview" class="mt-2 hidden aspect-video rounded-xl overflow-hidden border border-gray-100 bg-gray-50 h-24">
                            <img src="" class="w-full h-full object-cover">
                        </div>
                    </div>
                </div>
                <div class="mt-6 flex justify-end">
                    <button type="submit" class="bg-purple-600 hover:bg-purple-700 text-white font-black px-8 py-3 rounded-xl shadow-lg shadow-purple-100 transition-all active:scale-95 uppercase tracking-widest text-xs">Add Video Content</button>
                </div>
            </form>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            @foreach($videos as $video)
                <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
                    <div class="aspect-video relative overflow-hidden bg-slate-900">
                        <img src="{{ $video->thumbnail ?? 'https://via.placeholder.com/640x360.png?text=No+Thumbnail' }}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                        @if($video->is_youtube && !$video->getRawOriginal('thumbnail'))
                            <div class="absolute top-2 right-2 bg-red-600 text-[10px] font-black text-white px-2 py-1 rounded-lg uppercase tracking-widest shadow-lg">
                                YouTube Primary Thumbnail
                            </div>
                        @endif
                        <div class="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-[8px] font-black text-white px-2 py-1 rounded-lg uppercase tracking-[0.2em] border border-white/10 z-10">
                            {{ $video->is_youtube ? 'YouTube Link' : 'Local File' }}
                        </div>
                        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                             <a href="{{ $video->is_youtube ? $video->video_url : $video->video_file_path }}" target="_blank" class="w-12 h-12 bg-white rounded-full flex items-center justify-center {{ $video->is_youtube ? 'text-red-700' : 'text-purple-600' }} shadow-xl hover:scale-110 transition-all border-4 border-white">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                             </a>
                        </div>
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-start mb-2">
                            <span class="text-[10px] font-black text-purple-600 uppercase tracking-widest">{{ $video->category }}</span>
                        </div>
                        <h4 class="font-black text-gray-900 leading-tight mb-2">{{ $video->title }}</h4>
                        @if($video->is_youtube)
                            <p class="text-[9px] text-gray-400 font-bold truncate mb-3">{{ $video->video_url }}</p>
                        @else
                            <p class="text-[9px] text-purple-400 font-bold mb-3 uppercase tracking-tighter">Direct Server Upload</p>
                        @endif
                        <form action="{{ route('admin.media-centre.videos.destroy', $video) }}" method="POST" onsubmit="return confirm('Remove this video?')">
                            @csrf @method('DELETE')
                            <button type="submit" class="w-full py-2 bg-red-50 text-red-500 text-[10px] font-black uppercase rounded-lg hover:bg-red-600 hover:text-white transition-all text-center">Delete Video</button>
                        </form>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
    @endif

    @if($canPublications)
    <!-- Publications Tab -->
    <div id="publications-tab" class="tab-pane {{ $activeTab == 'publications' ? '' : 'hidden' }}">
        <div class="bg-white p-6 rounded-2xl shadow-sm border mb-8">
            <h3 class="text-lg font-black mb-4 flex items-center gap-2 text-rose-800 uppercase tracking-tight">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Upload New Publication / Report
            </h3>
            <form action="{{ route('admin.media-centre.publications.store') }}" method="POST" enctype="multipart/form-data">
                @csrf
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-4">
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Publication Title</label>
                            <input type="text" name="title" required class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-rose-50 transition-all">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Category</label>
                                <select name="category" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-rose-50 transition-all font-bold">
                                    <option value="Newsletter">Newsletter</option>
                                    <option value="Brochures">Brochures</option>
                                    <option value="Research Publications">Research Publications</option>
                                    <option value="Statistical Reports">Statistical Reports</option>
                                    <option value="Financial Reports">Financial Reports</option>
                                    <option value="Other Publications">Other Publications</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Year</label>
                                <input type="number" name="year" value="{{ date('Y') }}" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-rose-50 transition-all font-bold">
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Upload File (PDF/DOC)</label>
                            <input type="file" name="file" required class="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-rose-800 file:text-white hover:file:bg-rose-900 cursor-pointer">
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 px-1">Description (Optional)</label>
                        <textarea name="description" rows="6" class="w-full rounded-xl border-gray-200 px-4 py-3 border outline-none focus:ring-4 focus:ring-rose-50 transition-all"></textarea>
                    </div>
                </div>
                <div class="mt-6 flex justify-end">
                    <button type="submit" class="bg-rose-800 hover:bg-rose-900 text-white font-black px-8 py-3 rounded-xl shadow-lg shadow-rose-100 transition-all active:scale-95 uppercase tracking-widest text-xs">Publish Publication</button>
                </div>
            </form>
        </div>

        <div class="space-y-4">
            @foreach($publications as $pub)
                <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between hover:bg-gray-50 transition-all group">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 bg-rose-50 text-rose-800 rounded-xl flex items-center justify-center group-hover:bg-rose-800 group-hover:text-white transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                        </div>
                        <div>
                            <h4 class="font-black text-gray-900 leading-tight">{{ $pub->title }}</h4>
                            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{{ $pub->category }} • {{ $pub->year }} • {{ $pub->file_size }}</p>
                        </div>
                    </div>
                    <div class="flex gap-2">
                         <a href="{{ $pub->file_path }}" target="_blank" class="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                         </a>
                         <form action="{{ route('admin.media-centre.publications.destroy', $pub) }}" method="POST" onsubmit="return confirm('Remove this publication?')">
                            @csrf @method('DELETE')
                            <button type="submit" class="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-600 hover:text-white transition-all">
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

<script>
function showTab(tab) {
    document.querySelectorAll('.tab-pane').forEach(el => el.classList.add('hidden'));
    document.getElementById(tab + '-tab').classList.remove('hidden');
    
    document.querySelectorAll('.tab-btn').forEach(el => {
        el.classList.remove('border-blue-600', 'text-blue-600');
        el.classList.add('border-transparent', 'text-gray-500');
    });
    
    document.getElementById('tab-' + tab).classList.add('border-blue-600', 'text-blue-600');
}

function previewImage(input, targetId) {
    const preview = document.getElementById(targetId);
    const img = preview.querySelector('img');
    const file = input.files[0];
    const reader = new FileReader();

    reader.onloadend = function () {
        img.src = reader.result;
        preview.classList.remove('hidden');
    }

    if (file) {
        reader.readAsDataURL(file);
    } else {
        img.src = "";
        preview.classList.add('hidden');
    }
}

function openEditNews(article) {
    alert("Edit feature for: " + article.title + " coming soon as a modal!");
}
</script>
@endsection
