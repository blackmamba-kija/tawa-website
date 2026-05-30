@extends('layouts.admin')

@section('header', 'Property Intelligence')

@section('content')
<div class="max-w-[1600px] mx-auto">
    <!-- Main Form Controller -->
    <form action="{{ route('admin.destinations.update', $destination) }}" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            <!-- LEFT WING: Active Workstation (8 Cols) -->
            <div class="lg:col-span-8 space-y-8">
                
                <!-- Terminal Tab Switcher -->
                <div class="flex items-center gap-1 bg-white/[0.03] p-1.5 rounded-full border border-white/5 backdrop-blur-xl sticky top-4 z-50 shadow-2xl">
                    <button type="button" onclick="switchTab('tab-identity')" id="btn-tab-identity" class="tab-btn flex-1 py-3.5 px-6 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all bg-tawa-gold text-tawa-green shadow-xl">01. General Info</button>
                    <button type="button" onclick="switchTab('tab-safari')" id="btn-tab-safari" class="tab-btn flex-1 py-3.5 px-6 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all text-white/60 hover:text-white">02. Safari & Tours</button>
                    <button type="button" onclick="switchTab('tab-library')" id="btn-tab-library" class="tab-btn flex-1 py-3.5 px-6 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all text-white/60 hover:text-white">03. Photos & News</button>
                </div>

                <!-- ZONE 01: IDENTITY ARCHITECTURE -->
                <div id="tab-identity" class="tab-content space-y-8 animate-fade-up">
                    <div class="bg-white/[0.04] p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="md:col-span-2 border-b border-white/10 pb-6">
                                <h3 class="text-xs font-black text-white/60 uppercase tracking-[0.4em]">Property Overview</h3>
                            </div>
                            
                            <div class="space-y-3">
                                <label class="text-[9px] font-black text-white/70 uppercase tracking-widest px-1">Property Name</label>
                                <input type="text" name="name" value="{{ old('name', $destination->name) }}" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:border-tawa-gold outline-none transition-all" required>
                            </div>

                            <div class="space-y-3">
                                <label class="text-[9px] font-black text-white/70 uppercase tracking-widest px-1">Property Category</label>
                                <input type="text" name="category" value="{{ old('category', $destination->category) }}" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:border-tawa-gold outline-none transition-all" placeholder="e.g. Game Reserve">
                            </div>

                            <div class="md:col-span-2 space-y-3">
                                <label class="text-[9px] font-black text-white/70 uppercase tracking-widest px-1">Brief Description</label>
                                <textarea name="description" rows="3" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:border-tawa-gold outline-none transition-all resize-none">{{ old('description', $destination->description) }}</textarea>
                            </div>

                            <div class="md:col-span-2 space-y-3">
                                <label class="text-[9px] font-black text-white/70 uppercase tracking-widest px-1">Full About / History Content</label>
                                <textarea name="about_content" rows="12" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:border-tawa-gold outline-none transition-all custom-scrollbar">{{ old('about_content', $destination->about_content) }}</textarea>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="tab-safari" class="tab-content space-y-8 hidden animate-fade-up">
                    <div class="bg-white/[0.04] p-10 rounded-[3rem] border border-white/5 shadow-2xl">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="md:col-span-2 border-b border-white/10 pb-6 mb-2">
                                <h3 class="text-xs font-black text-white/50 uppercase tracking-[0.4em]">Safari Tour Packages</h3>
                            </div>

                            <div class="md:col-span-2 space-y-6">
                                <div id="tours-deck" class="grid grid-cols-1 gap-6">
                                    @foreach(($destination->tours ?: []) as $index => $tour)
                                        <div class="bg-white/5 p-8 rounded-[2rem] border border-white/5 group/tour relative">
                                            <input type="hidden" name="tours[{{ $index }}][id]" value="{{ $tour['id'] ?? '' }}">
                                            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div class="space-y-4">
                                                    <label class="text-[9px] font-black text-white/70 uppercase tracking-widest px-1">Package Title</label>
                                                    <input type="text" name="tours[{{ $index }}][name]" value="{{ $tour['name'] ?? '' }}" class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-white outline-none focus:border-tawa-gold">
                                                    
                                                    <div class="grid grid-cols-3 gap-2">
                                                        <input type="text" name="tours[{{ $index }}][domestic_price]" value="{{ $tour['domestic_price'] ?? '' }}" placeholder="Tsh" class="bg-white/5 rounded-xl border border-white/5 px-4 py-3 text-[10px] text-white" title="Domestic Price">
                                                        <input type="text" name="tours[{{ $index }}][international_price]" value="{{ $tour['international_price'] ?? '' }}" placeholder="USD" class="bg-white/5 rounded-xl border border-white/5 px-4 py-3 text-[10px] text-white" title="USD Price">
                                                        <input type="text" name="tours[{{ $index }}][children_price]" value="{{ $tour['children_price'] ?? '' }}" placeholder="Child" class="bg-white/5 rounded-xl border border-white/5 px-4 py-3 text-[10px] text-white">
                                                    </div>
                                                </div>
                                                <div class="space-y-4">
                                                    <label class="text-[9px] font-black text-white/70 uppercase tracking-widest px-1">Tour Image</label>
                                                    <div class="relative h-24 rounded-xl overflow-hidden border border-white/5">
                                                        <input type="hidden" name="tours[{{ $index }}][existing_image]" value="{{ $tour['image'] ?? '' }}">
                                                        <img src="{{ !empty($tour['image']) ? url('assets-media/' . ltrim(preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $tour['image']), '/')) : '' }}" class="w-full h-full object-cover opacity-50">
                                                        <input type="file" name="tours[{{ $index }}][photo]" onchange="this.previousElementSibling.src = URL.createObjectURL(this.files[0]); this.previousElementSibling.classList.remove('opacity-50')" class="absolute inset-0 opacity-0 cursor-pointer">
                                                    </div>
                                                    <label class="flex items-center gap-2 px-1">
                                                        <input type="checkbox" name="tours[{{ $index }}][is_exclusive]" value="1" {{ !empty($tour['is_exclusive']) ? 'checked' : '' }} class="w-4 h-4 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                                        <span class="text-[10px] font-black text-white/30 uppercase tracking-widest">Premium Package</span>
                                                    </label>
                                                </div>
                                                <div class="md:col-span-2 space-y-2">
                                                    <label class="text-[9px] font-black text-white/50 uppercase tracking-widest px-1">Tour Description</label>
                                                    <textarea name="tours[{{ $index }}][description]" rows="3" class="w-full bg-white/5 rounded-xl border border-white/5 px-5 py-3 text-[11px] font-bold text-white/80 outline-none focus:border-tawa-gold resize-none">{{ $tour['description'] ?? '' }}</textarea>
                                                </div>
                                            </div>
                                            <button type="button" onclick="this.parentElement.remove()" class="absolute top-4 right-4 text-white/10 hover:text-red-400 p-2 text-xl">×</button>
                                        </div>
                                    @endforeach
                                </div>
                                <button type="button" onclick="addTour()" class="w-full py-4 bg-white/5 border border-dashed border-white/10 rounded-2xl text-[10px] font-black text-white/50 uppercase tracking-[0.3em] hover:bg-white/10 transition-all">+ Add New Tour Package</button>
                            </div>
                        </div>
                    </div>

                    <div class="bg-white/[0.04] p-10 rounded-[3rem] border border-white/5 shadow-2xl">
                        <div class="border-b border-white/10 pb-6 mb-8">
                            <h3 class="text-xs font-black text-white/50 uppercase tracking-[0.4em]">Property Attractions</h3>
                        </div>
                        <div id="attractions-deck" class="space-y-4">
                            @foreach(old('attractions', $destination->attractions ?? ['']) as $item)
                                <div class="flex items-center gap-4 group/attr">
                                    <div class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[10px] font-black text-white/20 border border-white/5 group-hover/attr:text-tawa-gold transition-all">ID</div>
                                    <input type="text" name="attractions[]" value="{{ $item }}" class="flex-1 bg-white/5 rounded-xl border border-white/10 px-6 py-4 text-xs font-bold text-white outline-none focus:border-tawa-gold/40 transition-all shadow-inner">
                                    <button type="button" onclick="this.parentElement.remove()" class="text-white/10 hover:text-red-400 transition-colors p-2 text-2xl">×</button>
                                </div>
                            @endforeach
                        </div>
                        <button type="button" onclick="addAttraction()" class="mt-8 px-8 py-4 bg-white/5 border border-dashed border-white/10 rounded-2xl text-[10px] font-black text-white/30 uppercase tracking-[0.2em] hover:bg-white/10 transition-all">+ Add Property Attraction</button>
                    </div>

                    <div class="bg-white/[0.04] p-10 rounded-[3rem] border border-white/5">
                        <h3 class="text-xs font-black text-white/80 uppercase tracking-[0.4em] mb-8">Assigned Staff Members</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[300px] overflow-y-auto custom-scrollbar p-2">
                            @php $assignedIds = $destination->users->pluck('id')->toArray(); @endphp
                            @foreach($users as $u)
                                @if(!$u->isAdmin())
                                <label class="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-tawa-gold/30 cursor-pointer transition-all group">
                                    <input type="checkbox" name="assigned_users[]" value="{{ $u->id }}" {{ in_array($u->id, $assignedIds) ? 'checked' : '' }} class="w-4 h-4 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                    <div class="min-w-0">
                                        <p class="text-[11px] font-black text-white group-hover:text-tawa-gold transition-all">{{ $u->name }}</p>
                                        <p class="text-[9px] text-white/40 uppercase tracking-tighter truncate">{{ $u->zone_slug ?? 'Field Ops' }}</p>
                                    </div>
                                </label>
                                @endif
                            @endforeach
                        </div>
                    </div>
                </div>

                <!-- ZONE 03: MEDIA & LIBRARY -->
                <div id="tab-library" class="tab-content space-y-8 hidden animate-fade-up">
                    <!-- Photo Gallery -->
                    <div class="bg-white/[0.04] p-10 rounded-[3rem] border border-white/5 shadow-2xl">
                        <div class="flex items-center justify-between mb-8">
                            <div>
                                <h3 class="text-xs font-black text-white/90 uppercase tracking-widest">Photo Gallery</h3>
                                <p class="text-[9px] font-bold text-white/30 uppercase mt-1">Property Visual Collection</p>
                            </div>
                            <input type="file" name="gallery_new[]" multiple class="hidden" id="gallery-input" accept="image/*" onchange="previewGalleryImages(this)">
                            <button type="button" onclick="document.getElementById('gallery-input').click()" class="px-8 py-3 bg-tawa-gold text-tawa-green text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-xl shadow-tawa-gold/20">Add Photos</button>
                        </div>
                        
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4" id="gallery-grid">
                            @foreach($destination->gallery as $g)
                                <div class="group relative aspect-square rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
                                    <img src="{{ $g->image_path }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-700">
                                    <div class="absolute top-3 right-3 flex items-center gap-2 z-10">
                                        <button type="button" onclick="if(confirm('Delete Photo?')) document.getElementById('wipe-photo-{{ $g->id }}').submit()" class="w-8 h-8 rounded-full bg-black/40 border border-white/10 text-white hover:text-red-400 hover:bg-black/80 hover:border-red-500/50 flex items-center justify-center backdrop-blur shadow-xl transition-all">
                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                        </button>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    </div>

                    <!-- Simplified Media Modules -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <!-- News & Events -->
                        <div class="bg-white/[0.04] p-10 rounded-[3rem] border border-white/5 shadow-xl">
                            <h4 class="text-xs font-black text-white/50 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
                                Latest News & Events
                            </h4>
                            <div class="space-y-4 max-h-[200px] overflow-y-auto pr-4 mb-4 custom-scrollbar">
                                @forelse($destination->news as $news)
                                    <div class="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group">
                                        <div class="min-w-0 flex-1 pr-4">
                                            <p class="text-[11px] font-black text-white truncate">{{ $news->title }}</p>
                                            <p class="text-[8px] text-white/40 uppercase tracking-widest mt-1">{{ $news->date ? $news->date->format('d M Y') : 'N/A' }}</p>
                                        </div>
                                        <button type="button" onclick="if(confirm('Delete News?')) document.getElementById('delete-news-{{ $news->id }}').submit()" class="text-white/10 hover:text-red-400 p-2 text-xl">×</button>
                                    </div>
                                @empty
                                    <p class="text-[10px] text-white/20 uppercase italic text-center py-8">No news found</p>
                                @endforelse
                            </div>
                            <!-- Quick News Post -->
                            <div class="pt-6 border-t border-white/10 space-y-4">
                                <div class="grid grid-cols-2 gap-3">
                                    <input type="text" name="news_title" placeholder="News Headline..." class="w-full bg-white/5 rounded-xl border border-white/10 px-4 py-3 text-[11px] text-white outline-none focus:border-tawa-gold">
                                    <select name="news_category" class="bg-white/5 rounded-xl border border-white/10 px-4 py-3 text-[10px] text-white outline-none focus:border-tawa-gold">
                                        <option value="News" class="bg-[#0A0F0A]">News Update</option>
                                        <option value="Event" class="bg-[#0A0F0A]">Upcoming Event</option>
                                    </select>
                                </div>
                                <div class="grid grid-cols-2 gap-3">
                                    <input type="date" name="news_date" class="bg-white/5 rounded-xl border border-white/10 px-4 py-3 text-[10px] text-white/50 outline-none">
                                    <div class="relative group/newsf">
                                        <input type="file" name="news_image" class="absolute inset-0 opacity-0 cursor-pointer z-10">
                                        <div class="w-full h-full flex items-center justify-center bg-white/5 border border-dashed border-white/10 rounded-xl text-[8px] font-black text-white/20 uppercase group-hover/newsf:bg-white/10 transition-all">Upload Photo</div>
                                    </div>
                                </div>
                                <textarea name="news_content" rows="2" placeholder="Brief story content..." class="w-full bg-white/5 rounded-xl border border-white/10 px-4 py-3 text-[11px] text-white outline-none focus:border-tawa-gold resize-none"></textarea>
                                <div class="flex items-center gap-2 px-2">
                                    <input type="checkbox" name="news_show_on_main" value="1" class="w-4 h-4 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                    <span class="text-[9px] font-black text-white/50 uppercase tracking-widest">Allow on Main Site News</span>
                                </div>
                                <div class="relative group/newsf">
                                    <input type="file" name="news_image" class="absolute inset-0 opacity-0 cursor-pointer z-10">
                                    <div class="w-full py-2 bg-white/5 border border-dashed border-white/10 rounded-xl text-center text-[8px] font-black text-white/20 uppercase group-hover/newsf:bg-white/10 transition-all">Upload Photo</div>
                                </div>
                                <button type="submit" class="w-full py-3.5 bg-tawa-gold text-tawa-green text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-white transition-all shadow-xl shadow-tawa-gold/10">Post News Now</button>
                            </div>
                        </div>

                        <!-- Announcements / Broadcasts -->
                        <div class="bg-white/[0.04] p-10 rounded-[3rem] border border-white/5 shadow-xl">
                            <h4 class="text-xs font-black text-white/50 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>
                                Property Announcements
                            </h4>
                            <div class="space-y-4 max-h-[200px] overflow-y-auto pr-4 mb-4 custom-scrollbar">
                                @forelse($destination->broadcasts ?? [] as $bc)
                                    <div class="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group">
                                        <div class="min-w-0 flex-1 pr-4">
                                            <p class="text-[11px] font-black text-white truncate">{{ $bc->message }}</p>
                                            <p class="text-[8px] text-white/40 uppercase tracking-widest mt-1">{{ $bc->created_at->format('d M Y') }}</p>
                                        </div>
                                        <button type="button" class="text-white/10 hover:text-red-400 p-2 text-xl">×</button>
                                    </div>
                                @empty
                                    <p class="text-[10px] text-white/20 uppercase italic text-center py-8">No announcements found</p>
                                @endforelse
                            </div>
                            <!-- Quick Announcement -->
                            <div class="pt-6 border-t border-white/10 space-y-4">
                                <input type="text" name="broadcast_title" placeholder="Broadcast Subject/Title..." class="w-full bg-white/5 rounded-xl border border-white/10 px-4 py-3 text-[11px] text-white outline-none focus:border-tawa-gold">
                                <textarea name="broadcast_message" rows="3" placeholder="Tape message for instant broadcast..." class="w-full bg-white/5 rounded-xl border border-white/10 px-4 py-3 text-[11px] text-white outline-none focus:border-tawa-gold resize-none"></textarea>
                                <div class="flex items-center gap-2 px-2">
                                    <input type="checkbox" name="broadcast_show_on_main" value="1" class="w-4 h-4 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                    <span class="text-[9px] font-black text-white/50 uppercase tracking-widest">Allow on Main Site Board</span>
                                </div>
                                <button type="submit" class="w-full py-3.5 bg-tawa-green/40 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-white hover:text-tawa-green transition-all shadow-xl">Quick Broadcast</button>
                            </div>
                        </div>

                        <!-- Books & Guides -->
                        <div class="bg-white/[0.04] p-10 rounded-[3rem] border border-white/5 shadow-xl md:col-span-2">
                            <h4 class="text-xs font-black text-white/50 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168 0.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332 0.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332 0.477-4.5 1.253" /></svg>
                                Books & Publications
                            </h4>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div class="space-y-4 max-h-[220px] overflow-y-auto pr-4 custom-scrollbar">
                                    @forelse($destination->publications ?? [] as $pub)
                                        <div class="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group">
                                            <div class="min-w-0 flex-1 pr-4">
                                                <p class="text-[11px] font-black text-white truncate">{{ $pub->title }}</p>
                                                <p class="text-[8px] text-white/20 uppercase tracking-widest mt-1">{{ $pub->type }}</p>
                                            </div>
                                            <button type="button" onclick="if(confirm('Delete Publication?')) document.getElementById('delete-pub-{{ $pub->id }}').submit()" class="text-white/10 hover:text-red-400 p-2 text-xl">×</button>
                                        </div>
                                    @empty
                                        <div class="text-center py-6">
                                            <p class="text-[10px] text-white/20 uppercase italic font-black">No manuals found</p>
                                        </div>
                                    @endforelse
                                </div>
                                <div class="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-4">
                                    <p class="text-[9px] font-black text-white/30 uppercase tracking-widest">Upload Publication</p>
                                    <input type="text" name="publication_title" placeholder="Document Title..." class="w-full bg-white/5 rounded-xl border border-white/10 px-4 py-3 text-[11px] text-white outline-none focus:border-tawa-gold">
                                    <div class="flex items-center justify-between">
                                        <div class="relative group/pubf flex-1">
                                            <input type="file" name="publication_file" class="absolute inset-0 opacity-0 cursor-pointer z-10">
                                            <div class="w-full py-3 bg-white/5 border border-dashed border-white/10 rounded-xl text-center text-[8px] font-black text-white/20 uppercase group-hover/pubf:bg-white/10 transition-all">Select File</div>
                                        </div>
                                        <label class="flex items-center gap-2 px-4 whitespace-nowrap">
                                            <input type="checkbox" name="publication_show_on_main" value="1" class="w-4 h-4 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                            <span class="text-[9px] font-black text-white/50 uppercase tracking-widest">Show on Main</span>
                                        </label>
                                    </div>
                                    <button type="submit" class="w-full py-4 bg-white/10 border border-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-white hover:text-tawa-green transition-all shadow-xl">Archive Document</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="h-10"></div> <!-- Floating Spacer -->
        </div>

        <!-- RIGHT WING: Command Center (4 Cols) -->
        <div class="lg:col-span-4 sticky top-4 space-y-8">
            <!-- Main Photo Control -->
            <div class="bg-white/[0.04] p-8 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden backdrop-blur-xl">
                <p class="text-[9px] font-black text-white/70 uppercase tracking-[0.3em] mb-4">Main Profile Photo</p>
                <div class="relative w-full aspect-[4/5] rounded-[2rem] bg-black/20 overflow-hidden group/id border border-white/5 shadow-2xl cursor-pointer" onclick="document.querySelector('[name=profile_image]').click()">
                    <img id="id-preview-img" src="{{ $destination->image ?: '' }}" class="w-full h-full object-cover group-hover/id:scale-110 transition-all duration-1000 {{ $destination->getRawOriginal('image') ? '' : 'hidden' }}">
                    @if(!$destination->getRawOriginal('image'))
                        <div id="no-photo-overlay" class="absolute inset-0 w-full h-full flex items-center justify-center text-white/5 font-black text-[10px] italic">NO_PHOTO</div>
                    @endif
                    <div class="absolute inset-0 bg-black/60 opacity-0 group-hover/id:opacity-100 transition-all flex items-center justify-center backdrop-blur-sm">
                        <span class="text-[9px] font-black text-white uppercase tracking-widest px-5 py-2.5 border border-white/30 rounded-full bg-white/10">Change Photo</span>
                    </div>
                </div>
                <input type="file" name="profile_image" onchange="document.getElementById('id-preview-img').src = URL.createObjectURL(this.files[0]); document.getElementById('id-preview-img').classList.remove('hidden'); if(document.getElementById('no-photo-overlay')) document.getElementById('no-photo-overlay').classList.add('hidden');" class="hidden">
            </div>

            <!-- Terminal Controls -->
            <div class="bg-white/[0.04] p-8 rounded-[3rem] border border-white/5 shadow-2xl space-y-6">
                <div class="space-y-4">
                    <label class="block text-[10px] font-black text-white/70 uppercase tracking-widest">Connect to Zone</label>
                    <select name="zone_slug" class="w-full bg-white/5 rounded-2xl border border-white/10 px-5 py-3.5 text-xs text-white outline-none focus:border-tawa-gold transition-all cursor-pointer">
                        <option value="" class="bg-[#0A0F0A]">-- Select Zone --</option>
                        @foreach($zones as $z)
                            <option value="{{ $z->slug }}" {{ old('zone_slug', $destination->zone_slug) === $z->slug ? 'selected' : '' }} class="bg-[#0A0F0A]">{{ $z->name }}</option>
                        @endforeach
                    </select>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                        <p class="text-[8px] font-black text-white/50 uppercase tracking-widest mb-2">Show Online</p>
                        <input type="hidden" name="is_active" value="0">
                        <input type="checkbox" name="is_active" value="1" {{ $destination->is_active ? 'checked' : '' }} class="w-10 h-5 rounded-full bg-white/10 border-0 focus:ring-0 text-tawa-green cursor-pointer">
                    </div>
                    <div class="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                        <p class="text-[8px] font-black text-white/50 uppercase tracking-widest mb-2">Feature Post</p>
                        <input type="hidden" name="is_featured" value="0">
                        <input type="checkbox" name="is_featured" value="1" {{ $destination->is_featured ? 'checked' : '' }} class="w-10 h-5 rounded-full bg-white/10 border-0 focus:ring-0 text-tawa-gold cursor-pointer">
                    </div>
                </div>

                <button type="submit" class="w-full bg-tawa-gold hover:bg-white text-tawa-green px-8 py-5 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.3em] shadow-2xl transition-all border border-tawa-gold flex items-center justify-center gap-4 group">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:rotate-180 transition-transform duration-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                    Save Updates
                </button>
            </div>

            <!-- Audited Disclosure -->
            <div class="bg-tawa-gold p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                <div class="absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:scale-125 transition-transform duration-1000"></div>
                <h5 class="text-[9px] font-black text-tawa-green uppercase tracking-widest mb-2 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    Data Governance
                </h5>
                <p class="text-[10px] font-black text-tawa-green/80 leading-relaxed uppercase tracking-tighter">Terminal modifications are recorded. Accuracy is mandatory for global synchronization.</p>
            </div>
        </div>
    </div>
</form>

{{-- Safety Zone: Individual Photo Wipe Forms --}}
<div class="hidden">
    @foreach($destination->gallery as $g)
        <form id="wipe-photo-{{ $g->id }}" action="{{ route('admin.destinations.gallery.destroy', ['id' => $g->id]) }}" method="POST">
            @csrf @method('DELETE')
        </form>
    @endforeach

    @foreach($destination->news as $news)
        <form id="delete-news-{{ $news->id }}" action="{{ route('admin.media-centre.news.destroy', $news) }}" method="POST">
            @csrf @method('DELETE')
        </form>
    @endforeach

    @foreach($destination->publications as $pub)
        <form id="delete-pub-{{ $pub->id }}" action="{{ route('admin.media-centre.publications.destroy', $pub) }}" method="POST">
            @csrf @method('DELETE')
        </form>
    @endforeach
</div>

<script>
    function switchTab(tabId) {
        // Save state to browser memory
        localStorage.setItem('tawa_active_tab', tabId);
        
        document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
        document.getElementById(tabId).classList.remove('hidden');
        document.querySelectorAll('.tab-btn').forEach(b => {
            b.classList.remove('bg-tawa-gold', 'text-tawa-green', 'shadow-xl');
            b.classList.add('text-white/60');
        });
        const activeBtn = document.getElementById('btn-' + tabId);
        activeBtn.classList.add('bg-tawa-gold', 'text-tawa-green', 'shadow-xl');
        activeBtn.classList.remove('text-white/60');
    }

    // Auto-restore last active tab on reload or via URL
    window.onload = function() {
        const urlParams = new URLSearchParams(window.location.search);
        const urlTab = urlParams.get('tab');
        
        if (urlTab === 'safari') {
            switchTab('tab-safari');
        } else {
            const lastTab = localStorage.getItem('tawa_active_tab');
            if (lastTab && document.getElementById(lastTab)) {
                switchTab(lastTab);
            }
        }
    };

    function addTour() {
        const deck = document.getElementById('tours-deck');
        const count = deck.children.length;
        const div = document.createElement('div');
        div.className = 'bg-white/5 p-8 rounded-[2rem] border border-white/5 animate-fade-in group/tour relative mt-6';
        div.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-4">
                    <label class="text-[9px] font-black text-white/70 uppercase tracking-widest px-1">Package Title</label>
                    <input type="text" name="tours[${count}][name]" value="" class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-white outline-none focus:border-tawa-gold">
                    
                    <div class="grid grid-cols-3 gap-2">
                        <input type="text" name="tours[${count}][domestic_price]" value="" placeholder="Tsh" class="bg-white/5 rounded-xl border border-white/5 px-4 py-3 text-[10px] text-white">
                        <input type="text" name="tours[${count}][international_price]" value="" placeholder="USD" class="bg-white/5 rounded-xl border border-white/5 px-4 py-3 text-[10px] text-white">
                        <input type="text" name="tours[${count}][children_price]" value="" placeholder="Child" class="bg-white/5 rounded-xl border border-white/5 px-4 py-3 text-[10px] text-white">
                    </div>
                </div>
                <div class="space-y-4">
                    <label class="text-[9px] font-black text-white/70 uppercase tracking-widest px-1">Tour Image</label>
                    <div class="relative h-24 rounded-xl overflow-hidden border border-white/5 bg-black/20 flex items-center justify-center">
                        <span class="text-[8px] font-black text-white/10 italic font-black">IMAGE_REQUIRED</span>
                        <input type="file" name="tours[${count}][photo]" class="absolute inset-0 opacity-0 cursor-pointer">
                    </div>
                    <label class="flex items-center gap-2 px-1">
                        <input type="checkbox" name="tours[${count}][is_exclusive]" value="1" class="w-4 h-4 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                        <span class="text-[10px] font-black text-white/50 uppercase tracking-widest">Premium Package</span>
                    </label>
                </div>
                <div class="md:col-span-2 space-y-2">
                    <label class="text-[9px] font-black text-white/60 uppercase tracking-widest px-1">Tour Description</label>
                    <textarea name="tours[${count}][description]" rows="3" class="w-full bg-white/5 rounded-xl border border-white/5 px-5 py-3 text-[11px] font-bold text-white/80 outline-none focus:border-tawa-gold resize-none" placeholder="Enter tour itinerary..."></textarea>
                </div>
            </div>
            <button type="button" onclick="this.parentElement.remove()" class="absolute top-4 right-4 text-white/10 hover:text-red-400 p-2 text-xl">×</button>
        `;
        deck.appendChild(div);
    }

    function addAttraction() {
        const deck = document.getElementById('attractions-deck');
        const div = document.createElement('div');
        div.className = 'flex items-center gap-4 animate-fade-in group/attr';
        div.innerHTML = `
            <div class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[10px] font-black text-white/20 border border-white/5 group-hover/attr:text-tawa-gold transition-all">ID</div>
            <input type="text" name="attractions[]" value="" class="flex-1 bg-white/5 rounded-xl border border-white/10 px-6 py-4 text-xs font-bold text-white outline-none focus:border-tawa-gold/40 transition-all shadow-inner" placeholder="Enter attraction name...">
            <button type="button" onclick="this.parentElement.remove()" class="text-white/10 hover:text-red-400 transition-colors p-2 text-2xl">×</button>
        `;
        deck.appendChild(div);
    }

    function previewGalleryImages(input) {
        const grid = document.getElementById('gallery-grid');
        if (!input.files || input.files.length === 0) return;
        
        // Clear old previews
        document.querySelectorAll('.is-new-preview').forEach(el => el.remove());
        
        Array.from(input.files).forEach(file => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const div = document.createElement('div');
                div.className = 'group relative aspect-square rounded-3xl overflow-hidden border-2 border-tawa-gold/50 shadow-[0_0_20px_rgba(255,215,0,0.15)] is-new-preview animate-fade-in';
                div.innerHTML = `
                    <img src="${e.target.result}" class="w-full h-full object-cover opacity-60">
                    <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span class="bg-black/70 backdrop-blur-md text-tawa-gold border border-tawa-gold/30 px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest shadow-2xl">Pending Save</span>
                    </div>
                `;
                grid.appendChild(div);
            }
            reader.readAsDataURL(file);
        });
    }
</script>

@endsection
