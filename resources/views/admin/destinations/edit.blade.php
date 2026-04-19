@extends('layouts.admin')

@section('header', 'Content Architecture')

@section('content')
<div class="animate-fade-up mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white/5 border border-white/5 rounded-[2rem] shadow-2xl relative overflow-hidden backdrop-blur-md">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-green/5 blur-3xl rounded-full"></div>
    <div class="relative z-10 flex items-center gap-6">
        <div class="w-16 h-16 rounded-3xl bg-tawa-green/10 flex items-center justify-center text-tawa-green border border-white/5 shadow-inner">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
        </div>
        <div>
            <h2 class="text-3xl font-display font-black text-white tracking-tight">Property Intelligence</h2>
            <p class="text-sm font-semibold text-white/40 mt-1">Refine and structure property metrics for <span class="text-tawa-gold">{{ $destination->name }}</span>.</p>
        </div>
    </div>
    <div class="flex items-center gap-3 relative z-10">
        <a href="{{ route('admin.destinations.index') }}" class="px-6 py-3 bg-white/5 text-white/60 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-white hover:text-tawa-green transition-all flex items-center gap-2 border border-white/10 shadow-xl">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Exit Terminal
        </a>
    </div>
</div>

<form action="{{ route('admin.destinations.update', $destination) }}" method="POST" enctype="multipart/form-data">
    @csrf
    @method('PUT')
    
    @if($errors->any())
        <div class="mb-8 p-6 bg-red-500/10 border border-red-500/20 rounded-3xl animate-shake">
            <h4 class="text-red-400 font-black text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                Synchronisation Failed
            </h4>
            <ul class="space-y-1">
                @foreach($errors->all() as $error)
                    <li class="text-[10px] font-bold text-red-300/60 uppercase tracking-widest">• {{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif
    
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <!-- Dashboard Main Wing (Col 8) -->
        <div class="lg:col-span-8">
            <!-- Content Tab Switcher -->
            <div class="flex items-center gap-1 bg-white/5 p-1.5 rounded-[1.5rem] border border-white/5 mb-8 backdrop-blur-md">
                <button type="button" onclick="switchTab('tab-core')" id="btn-tab-core" class="tab-btn flex-1 py-3 px-6 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all bg-tawa-gold text-tawa-green shadow-xl">01. Identity</button>
                <button type="button" onclick="switchTab('tab-safari')" id="btn-tab-safari" class="tab-btn flex-1 py-3 px-6 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all text-white/40 hover:text-white">02. Safari Deck</button>
                <button type="button" onclick="switchTab('tab-media')" id="btn-tab-media" class="tab-btn flex-1 py-3 px-6 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all text-white/40 hover:text-white">03. Library</button>
            </div>

            <!-- Tab: Core Identity -->
            <div id="tab-core" class="tab-content space-y-8 animate-fade-in">
                <div class="bg-white/[0.04] p-10 rounded-[2.5rem] shadow-2xl border border-white/5 relative overflow-hidden">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div class="md:col-span-2 border-b border-white/5 pb-4 mb-2">
                            <h3 class="text-xs font-black text-white/20 uppercase tracking-[0.3em]">Institutional DNA</h3>
                        </div>
                    
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Institutional Name</label>
                        <input type="text" name="name" value="{{ old('name', $destination->name) }}" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" required>
                    </div>
                    
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Classification</label>
                        <input type="text" name="category" value="{{ old('category', $destination->category) }}" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. Game Reserve">
                    </div>

                    <div class="md:col-span-2">
                        <div class="bg-white/5 p-8 rounded-[2rem] border border-white/10 shadow-inner group transition-all">
                            <label class="flex items-start justify-between cursor-pointer mb-6">
                                <div class="flex-1">
                                    <p class="text-xs font-black text-white uppercase tracking-widest">Featured Area Status</p>
                                    <p class="text-[10px] text-white/30 font-bold uppercase tracking-widest mt-0.5 leading-relaxed">Surface this property on the Homepage global carousel.</p>
                                </div>
                                <div class="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" name="is_featured" value="1" {{ old('is_featured', $destination->is_featured) ? 'checked' : '' }} class="sr-only peer">
                                    <div class="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tawa-gold"></div>
                                </div>
                            </label>
                            
                            <div class="flex flex-col md:flex-row items-center gap-6 pt-6 border-t border-white/5">
                                    <p class="text-[9px] text-white/20 italic mt-3">High-resolution landscape photos (1920x1080) are recommended for the homepage terminal.</p>
                                </div>
                            </div>
                        </div>

                        <script>
                            function previewFeatImage(input) {
                                if (input.files && input.files[0]) {
                                    const reader = new FileReader();
                                    reader.onload = function(e) {
                                        const preview = document.getElementById('feat-preview');
                                        const placeholder = document.getElementById('feat-placeholder');
                                        preview.src = e.target.result;
                                        preview.classList.remove('hidden');
                                        if (placeholder) placeholder.classList.add('hidden');
                                    }
                                    reader.readAsDataURL(input.files[0]);
                                }
                            }
                        </script>
                    </div>

                    <div class="md:col-span-2">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Zone Assignment</label>
                        <select name="zone_slug" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner appearance-none cursor-pointer">
                            <option value="" class="bg-[#1A2A1B]">-- Independent or Unassigned --</option>
                            @foreach($zones as $z)
                                <option value="{{ $z->slug }}" {{ old('zone_slug', $destination->zone_slug) === $z->slug ? 'selected' : '' }} class="bg-[#1A2A1B]">
                                    {{ $z->name }}
                                </option>
                            @endforeach
                        </select>
                        <p class="mt-2 text-[10px] text-white/20 italic">Assigning to a zone allows the respective Zone Commander to manage this property.</p>
                    </div>

                    <div class="md:col-span-2">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Executive Summary (Brief Description)</label>
                        <textarea name="description" rows="3" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner resize-none">{{ old('description', $destination->description) }}</textarea>
                    </div>
                    
                    <div class="md:col-span-2">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Comprehensive History & Environment</label>
                        <textarea name="about_content" rows="8" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner custom-scrollbar">{{ old('about_content', $destination->about_content) }}</textarea>
                    </div>
                </div>
            </div>
            
            <div class="flex items-center gap-6 bg-tawa-green/40 backdrop-blur-md rounded-3xl p-10 shadow-2xl border border-white/5 relative overflow-hidden group">
                <div class="absolute top-0 right-0 w-32 h-32 bg-tawa-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-tawa-gold/20 transition-all"></div>
                <div class="relative z-10 flex-1">
                    <h4 class="text-xl font-display font-black text-white tracking-tight uppercase">Update Architecture</h4>
                    <p class="text-sm font-medium text-white/40 leading-relaxed">Finalize changes and synchronize with main website database.</p>
                </div>
                <div class="relative z-10">
                    <button type="submit" class="px-10 py-5 bg-tawa-gold text-tawa-green font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-xl shadow-black/20 transform active:scale-95">Synchronize Now</button>
                </div>
            </div>
        </div>

        <!-- Dashboard Command Center (Col 4) -->
        <div class="lg:col-span-4 space-y-8">
            <div class="bg-white/[0.04] p-8 rounded-[2.5rem] shadow-2xl border border-white/5 backdrop-blur-md relative overflow-hidden">
                <div class="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-tawa-gold/40 to-transparent"></div>
                
                <p class="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mb-4">Core Identity Preview</p>
                <div class="space-y-6">
                    <!-- Photo Control -->
                    <div class="relative w-full aspect-[4/3] rounded-2xl bg-black/20 overflow-hidden group/id border border-white/5 shadow-inner cursor-pointer" onclick="document.querySelector('[name=featured_image]').click()">
                        @if($destination->getRawOriginal('image'))
                            <img id="id-visual" src="{{ $destination->image }}" class="w-full h-full object-cover group-hover/id:scale-110 transition-all duration-1000">
                        @else
                            <div class="w-full h-full flex items-center justify-center text-white/5 font-black text-[10px] italic">NO_VISUAL_SET</div>
                        @endif
                        <div class="absolute inset-0 bg-black/60 opacity-0 group-hover/id:opacity-100 transition-all flex items-center justify-center backdrop-blur-sm">
                            <span class="text-[9px] font-black text-white uppercase tracking-widest px-4 py-2 border border-white/20 rounded-full bg-white/10 italic">Modify Console Visual</span>
                        </div>
                    </div>
                    <input type="file" name="featured_image" onchange="document.getElementById('id-visual').src = URL.createObjectURL(this.files[0])" class="hidden">

                    <!-- Metric Toggle Deck -->
                    <div class="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                        <div class="bg-white/5 p-4 rounded-2xl border border-white/5">
                            <p class="text-[8px] font-black text-white/20 uppercase tracking-widest mb-2">Unit Status</p>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_active" value="1" {{ $destination->is_active ? 'checked' : '' }} class="sr-only peer">
                                <div class="w-10 h-5 bg-white/10 rounded-full peer peer-checked:bg-tawa-green after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
                            </label>
                        </div>
                        <div class="bg-white/5 p-4 rounded-2xl border border-white/5">
                            <p class="text-[8px] font-black text-white/20 uppercase tracking-widest mb-2">Promote</p>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_featured" value="1" {{ $destination->is_featured ? 'checked' : '' }} class="sr-only peer">
                                <div class="w-10 h-5 bg-white/10 rounded-full peer peer-checked:bg-tawa-gold after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5"></div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <div class="sticky top-10 space-y-4">
                <button type="submit" class="w-full bg-tawa-gold hover:bg-white text-tawa-green px-8 py-5 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.3em] shadow-2xl transition-all transform hover:scale-[1.02] active:scale-95 border border-tawa-gold flex items-center justify-center gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                    Commit Changes
                </button>
                <div class="p-6 bg-tawa-green/30 border border-white/5 rounded-[2rem] backdrop-blur-md">
                    <p class="text-[9px] font-black text-white/40 uppercase tracking-widest leading-relaxed italic text-center">Finalize console parameters to synchronize with the Global Terminal.</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Tab Script System -->
    <script>
        function switchTab(tabId) {
            document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
            document.getElementById(tabId).classList.remove('hidden');
            document.querySelectorAll('.tab-btn').forEach(b => {
                b.classList.remove('bg-tawa-gold', 'text-tawa-green', 'shadow-xl');
                b.classList.add('text-white/40');
            });
            const activeBtn = document.getElementById('btn-' + tabId);
            activeBtn.classList.add('bg-tawa-gold', 'text-tawa-green', 'shadow-xl');
            activeBtn.classList.remove('text-white/40');
        }
    </script>

                <div class="space-y-8 mb-8">
                    <!-- Carousel Portrait Preview -->
                    <div class="space-y-3">
                        <label class="block text-[9px] font-black text-white/40 uppercase tracking-widest px-1">Homepage Slider (Portrait Preview)</label>
                        <div class="relative w-48 h-64 mx-auto rounded-[2rem] bg-black/20 overflow-hidden border border-white/10 group/feat shadow-2xl transition-all hover:border-tawa-gold/50">
                            @if($destination->getRawOriginal('image'))
                                <img id="feat-preview" src="{{ $destination->image }}" class="w-full h-full object-cover object-center group-hover/feat:scale-110 transition-all duration-700">
                            @else
                                <div id="feat-placeholder" class="w-full h-full flex items-center justify-center text-[10px] font-black text-white/5 uppercase italic">No Visual</div>
                                <img id="feat-preview" src="" class="w-full h-full object-cover object-center hidden">
                            @endif
                            <div class="absolute inset-0 bg-black/60 opacity-0 group-hover/feat:opacity-100 transition-all flex items-center justify-center backdrop-blur-[2px] cursor-pointer" onclick="document.querySelector('[name=featured_image]').click()">
                                <span class="bg-tawa-gold text-tawa-green px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest shadow-xl">Update</span>
                            </div>
                        </div>
                        <input type="file" name="featured_image" onchange="previewFeatImage(this)" class="hidden">
                        <p class="text-[8px] text-white/20 text-center italic mt-1">Recommended: 1920x1080 (Landscape)</p>
                    </div>
                </div>

                <div class="border-b border-white/5 pb-4 mb-6 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <h3 class="text-xs font-black text-white/30 tracking-[0.2em] uppercase">Operational Metrics</h3>
                </div>
                
                <div class="space-y-6">
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">Conservation Area Metric</label>
                        <input type="text" name="area" value="{{ old('area', $destination->area) }}" class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs font-black text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. 50,000 km²">
                    </div>

                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">Primary Highlight</label>
                        <input type="text" name="highlight" value="{{ old('highlight', $destination->highlight) }}" class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs font-black text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. Africa's Largest">
                    </div>

                    <div class="pt-6 border-t border-white/5">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Zonal Contact Phone</label>
                        <input type="text" name="contact_phone" value="{{ old('contact_phone', $destination->contact_phone) }}" class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs font-black text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. +255 23 ...">
                    </div>

                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">Zonal Contact Email</label>
                        <input type="text" name="contact_email" value="{{ old('contact_email', $destination->contact_email) }}" class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs font-black text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. cc@tawa.go.tz">
                    </div>

                    <div class="pt-6 border-t border-white/5">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-4">Prime Attractions</label>
                        <div id="attractions-container" class="space-y-3">
                            @php $attractions = old('attractions', $destination->attractions ?? []); @endphp
                            @foreach($attractions as $item)
                                <div class="flex items-center gap-2 group/field">
                                    <input type="text" name="attractions[]" value="{{ $item }}" class="flex-1 bg-white/5 rounded-lg border border-white/10 px-4 py-2 text-[10px] font-bold text-white outline-none focus:border-tawa-gold/40 transition-all">
                                    <button type="button" onclick="this.parentElement.remove()" class="text-white/20 hover:text-red-400 transition-colors">×</button>
                                </div>
                            @endforeach
                            @if(empty($attractions))
                                <div class="flex items-center gap-2">
                                    <input type="text" name="attractions[]" value="" class="flex-1 bg-white/5 rounded-lg border border-white/10 px-4 py-2 text-[10px] font-bold text-white outline-none focus:border-tawa-gold/40 transition-all" placeholder="e.g. Rare Wildlife">
                                </div>
                            @endif
                        </div>
                        <button type="button" onclick="addInput('attractions-container', 'attractions[]')" class="mt-3 w-full py-2 bg-white/5 text-[10px] font-black text-tawa-gold uppercase tracking-widest rounded-lg border border-dashed border-white/10 hover:bg-white/10 transition-all">+ Add Attraction</button>
                    </div>

                    <div class="pt-6 border-t border-white/5">
                        <div class="flex items-center justify-between mb-4">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest">Available Tours & Safaris</label>
                            <span class="text-[9px] font-bold text-tawa-gold/40 italic uppercase tracking-tighter">Maps to "Exclusive Safaris" in Frontend</span>
                        </div>
                        <div id="tours-container" class="space-y-3">
                            @php 
                                $tours = old('tours', $destination->tours ?? []); 
                            @endphp
                            @foreach($tours as $index => $item)
                                @php
                                    $tourName = is_array($item) ? ($item['name'] ?? '') : $item;
                                    $isExclusive = is_array($item) ? ($item['is_exclusive'] ?? false) : false;
                                    $tourImage = is_array($item) ? ($item['image'] ?? '') : '';
                                    $domestic = is_array($item) ? ($item['domestic_price'] ?? '') : '';
                                    $intl = is_array($item) ? ($item['international_price'] ?? '') : '';
                                    $children = is_array($item) ? ($item['children_price'] ?? '') : '';
                                    $bestTime = is_array($item) ? ($item['best_time'] ?? '') : '';
                                    $groupSize = is_array($item) ? ($item['group_size'] ?? '') : '';
                                    $desc = is_array($item) ? ($item['description'] ?? '') : '';
                                @endphp
                                <div class="flex flex-col gap-3 p-4 bg-white/5 rounded-2xl border border-white/10 group/field animate-fade-up">
                                    <div class="flex items-center gap-2">
                                        <input type="text" name="tours[{{ $index }}][name]" value="{{ $tourName }}" placeholder="Tour Name" class="flex-1 bg-white/5 rounded-lg border border-white/10 px-4 py-2 text-[10px] font-bold text-white outline-none focus:border-tawa-gold/40 transition-all" required>
                                        <button type="button" onclick="this.closest('.group\\/field').remove()" class="text-white/20 hover:text-red-400 transition-colors px-2">×</button>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <label class="text-[8px] font-black text-white/20 uppercase tracking-widest px-1">Safari Visual Asset</label>
                                        <div class="flex items-center gap-3">
                                            @if($tourImage)
                                                <div class="w-10 h-10 rounded-lg overflow-hidden border border-white/10 flex-shrink-0">
                                                    <img src="{{ asset('storage/' . $tourImage) }}" class="w-full h-full object-cover">
                                                </div>
                                            @endif
                                            <input type="file" name="tours[{{ $index }}][photo]" class="flex-1 bg-white/5 rounded-lg border border-white/10 px-4 py-1.5 text-[8px] font-black text-white/40 outline-none file:bg-tawa-gold/20 file:border-0 file:text-tawa-gold file:text-[8px] file:font-black file:uppercase file:tracking-widest file:px-3 file:py-1 file:rounded-md file:mr-4 hover:file:bg-tawa-gold transition-all">
                                            <input type="hidden" name="tours[{{ $index }}][existing_image]" value="{{ $tourImage }}">
                                        </div>
                                    </div>
                                    <div class="grid grid-cols-3 gap-2">
                                        <input type="text" name="tours[{{ $index }}][domestic_price]" value="{{ $domestic }}" placeholder="Domestic Price" class="bg-white/5 rounded-lg border border-white/5 px-2 py-1.5 text-[8px] text-white">
                                        <input type="text" name="tours[{{ $index }}][international_price]" value="{{ $intl }}" placeholder="Intl Price" class="bg-white/5 rounded-lg border border-white/5 px-2 py-1.5 text-[8px] text-white">
                                        <input type="text" name="tours[{{ $index }}][children_price]" value="{{ $children }}" placeholder="Child Price" class="bg-white/5 rounded-lg border border-white/5 px-2 py-1.5 text-[8px] text-white">
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <input type="text" name="tours[{{ $index }}][best_time]" value="{{ $bestTime }}" placeholder="Best Time (e.g. Jun-Oct)" class="bg-white/5 rounded-lg border border-white/5 px-2 py-1.5 text-[8px] text-white">
                                        <input type="text" name="tours[{{ $index }}][group_size]" value="{{ $groupSize }}" placeholder="Group Size" class="bg-white/5 rounded-lg border border-white/5 px-2 py-1.5 text-[8px] text-white">
                                    </div>
                                    <textarea name="tours[{{ $index }}][description]" placeholder="Simple Description" class="w-full bg-white/5 rounded-lg border border-white/5 px-3 py-2 text-[8px] text-white/60 resize-none h-16">{{ $desc }}</textarea>
                                    <label class="flex items-center gap-2 px-1 cursor-pointer">
                                        <input type="checkbox" name="tours[{{ $index }}][is_exclusive]" value="1" {{ $isExclusive ? 'checked' : '' }} class="w-3 h-3 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                        <span class="text-[9px] font-black text-white/30 uppercase tracking-widest">Exclusive Package</span>
                                    </label>
                                </div>
                            @endforeach
                        </div>
                        <button type="button" onclick="addTourInput()" class="mt-3 w-full py-2 bg-white/5 text-[10px] font-black text-tawa-gold uppercase tracking-widest rounded-lg border border-dashed border-white/10 hover:bg-white/10 transition-all">+ Add Safari Module</button>
                    </div>

                    <script>
                        let tourCount = {{ count($tours) }};
                        function addInput(containerId, name) {
                            const container = document.getElementById(containerId);
                            const div = document.createElement('div');
                            div.className = 'flex items-center gap-2 group/field animate-fade-up';
                            div.innerHTML = `
                                <input type="text" name="${name}" value="" class="flex-1 bg-white/5 rounded-lg border border-white/10 px-4 py-2 text-[10px] font-bold text-white outline-none focus:border-tawa-gold/40 transition-all">
                                <button type="button" onclick="this.parentElement.remove()" class="text-white/20 hover:text-red-400 transition-colors">×</button>
                            `;
                            container.appendChild(div);
                        }

                        function addTourInput() {
                            const container = document.getElementById('tours-container');
                            const div = document.createElement('div');
                            div.className = 'flex flex-col gap-2 p-3 bg-white/5 rounded-xl border border-white/5 group/field animate-fade-up';
                            div.innerHTML = `
                                <div class="flex items-center gap-2">
                                    <input type="text" name="tours[${tourCount}][name]" value="" placeholder="Tour Name" class="flex-1 bg-white/5 rounded-lg border border-white/10 px-4 py-2 text-[10px] font-bold text-white outline-none focus:border-tawa-gold/40 transition-all" required>
                                    <button type="button" onclick="this.closest('.group\\\\/field').remove()" class="text-white/20 hover:text-red-400 transition-colors px-2">×</button>
                                </div>
                                <div class="flex flex-col gap-1">
                                    <label class="text-[8px] font-black text-white/20 uppercase tracking-widest px-1">Safari Visual Asset</label>
                                    <input type="file" name="tours[${tourCount}][photo]" class="flex-1 bg-white/5 rounded-lg border border-white/10 px-4 py-1.5 text-[8px] font-black text-white/40 outline-none file:bg-tawa-gold/20 file:border-0 file:text-tawa-gold file:text-[8px] file:font-black file:uppercase file:tracking-widest file:px-3 file:py-1 file:rounded-md file:mr-4 hover:file:bg-tawa-gold transition-all">
                                </div>
                                <div class="grid grid-cols-3 gap-2">
                                    <input type="text" name="tours[${tourCount}][domestic_price]" placeholder="Domestic Price" class="bg-white/5 rounded-lg border border-white/5 px-2 py-1.5 text-[8px] text-white">
                                    <input type="text" name="tours[${tourCount}][international_price]" placeholder="Intl Price" class="bg-white/5 rounded-lg border border-white/5 px-2 py-1.5 text-[8px] text-white">
                                    <input type="text" name="tours[${tourCount}][children_price]" placeholder="Child Price" class="bg-white/5 rounded-lg border border-white/5 px-2 py-1.5 text-[8px] text-white">
                                </div>
                                <div class="grid grid-cols-2 gap-2">
                                    <input type="text" name="tours[${tourCount}][best_time]" placeholder="Best Time" class="bg-white/5 rounded-lg border border-white/5 px-2 py-1.5 text-[8px] text-white">
                                    <input type="text" name="tours[${tourCount}][group_size]" placeholder="Group Size" class="bg-white/5 rounded-lg border border-white/5 px-2 py-1.5 text-[8px] text-white">
                                </div>
                                <textarea name="tours[${tourCount}][description]" placeholder="Simple Description" class="w-full bg-white/5 rounded-lg border border-white/5 px-3 py-2 text-[8px] text-white/60 resize-none h-16"></textarea>
                                <label class="flex items-center gap-2 px-1 cursor-pointer">
                                    <input type="checkbox" name="tours[${tourCount}][is_exclusive]" value="1" class="w-3 h-3 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                    <span class="text-[9px] font-black text-white/30 uppercase tracking-widest">Exclusive Package</span>
                                </label>
                            `;
                            container.appendChild(div);
                            tourCount++;
                        }
                    </script>


                    <div class="pt-6 border-t border-white/5">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-4">Assigned Personnel (Wardens/Managers)</label>
                        <div class="bg-white/5 rounded-2xl p-4 border border-white/5 max-h-48 overflow-y-auto custom-scrollbar">
                            <div class="space-y-2">
                                @php $assignedIds = $destination->users->pluck('id')->toArray(); @endphp
                                @foreach($users as $u)
                                    @if(!$u->isAdmin())
                                    <label class="flex items-center gap-3 p-2 hover:bg-white/5 rounded-xl cursor-pointer transition-colors group">
                                        <input type="checkbox" name="assigned_users[]" value="{{ $u->id }}" 
                                            {{ in_array($u->id, $assignedIds) ? 'checked' : '' }}
                                            class="w-4 h-4 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                        <div class="flex-1">
                                            <p class="text-[10px] font-bold text-white group-hover:text-tawa-gold transition-colors">{{ $u->name }}</p>
                                            <p class="text-[8px] text-white/40 uppercase tracking-widest">{{ $u->email }} • {{ $u->zone_slug ?? 'Global' }}</p>
                                        </div>
                                    </label>
                                    @endif
                                @endforeach
                            </div>
                        </div>
                        <p class="mt-3 text-[9px] text-white/20 leading-relaxed italic font-medium">Assigned users will have management privileges for this specific destination profile.</p>
                    </div>

                    <!-- Gallery Management -->
                    <div class="pt-6 border-t border-white/5">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-4">Gallery Assets</label>
                        
                        <div class="grid grid-cols-3 gap-2 mb-4">
                            @foreach($destination->gallery as $g)
                                <div class="relative aspect-square rounded-lg overflow-hidden border border-white/5 group shadow-inner">
                                    <img src="{{ $g->image_path }}" class="w-full h-full object-cover">
                                    <div class="absolute inset-0 bg-red-500/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                                        {{-- We use a simple button here and handle the delete via a specialized link to avoid nested form issues --}}
                                        <a href="javascript:void(0)" onclick="if(confirm('Wipe this SPECIFIC photo?')) { document.getElementById('wipe-photo-{{ $g->id }}').submit(); }" 
                                           class="text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border border-white hover:bg-white hover:text-red-600 transition-all flex items-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            Wipe Photo
                                        </a>
                                    </div>
                                </div>
                            @endforeach
                        </div>


                        <div class="space-y-3">
                            <label class="block text-[10px] font-bold text-white/20 uppercase tracking-widest">Integrate New Images</label>
                            <input type="file" name="gallery_new[]" multiple class="w-full text-[10px] text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white hover:file:bg-white/10" accept="image/*">
                        </div>
                    </div>
                </div>
            </div>

            <!-- Context Info -->
            <div class="bg-tawa-gold p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                <div class="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-xl group-hover:scale-110 transition-transform"></div>
                <h4 class="text-xs font-black text-tawa-green uppercase tracking-widest mb-3 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    Data Governance
                </h4>
                <p class="text-[11px] font-bold text-tawa-green/70 leading-relaxed italic">Changes made to this terminal will be audited. Please ensure factual accuracy before synchronization.</p>
            </div>
        </div>
    </div>
</form>

{{-- ===== DEDICATED CONTENT MANAGEMENT PANELS ===== --}}
<div class="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
    
    {{-- News & Events Management --}}
    <div class="bg-white/5 p-8 rounded-[2.5rem] shadow-2xl border border-white/5 backdrop-blur-md">
        <h3 class="text-xl font-display font-black text-white tracking-tight uppercase mb-6 flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
            Associated News / Events
        </h3>
        
        <div class="space-y-4 mb-8 custom-scrollbar max-h-64 overflow-y-auto">
            @forelse($destination->news as $news)
                <div class="flex items-center justify-between p-4 bg-white/[0.03] rounded-2xl border border-white/5">
                    <div>
                        <p class="text-sm font-bold text-white">{{ $news->title }}</p>
                        <p class="text-[10px] text-white/40 uppercase tracking-widest mt-1">{{ $news->date }}</p>
                    </div>
                    <form method="POST" action="{{ route('admin.media-centre.news.destroy', $news) }}">
                        @csrf @method('DELETE')
                        <button class="text-[10px] font-black text-red-400 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition-colors">REMOVE</button>
                    </form>
                </div>
            @empty
                <div class="text-center py-6 text-white/20 text-xs font-bold uppercase tracking-widest italic">No news published for this unit.</div>
            @endforelse
        </div>

        <form action="{{ route('admin.media-centre.news.store') }}" method="POST" enctype="multipart/form-data" class="space-y-4 border-t border-white/5 pt-6">
            @csrf
            <input type="hidden" name="destination_id" value="{{ $destination->id }}">
            <input type="hidden" name="category" value="Unit Specific">
            
            <input type="text" name="title" placeholder="News Headline..." class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-sm font-bold text-white focus:border-tawa-gold outline-none" required>
            <textarea name="content" rows="2" placeholder="Brief story content..." class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs font-medium text-white focus:border-tawa-gold outline-none" required></textarea>
            <div class="flex gap-4">
                <input type="date" name="date" class="bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs text-white flex-1 outline-none" required>
                <input type="file" name="image" class="bg-white/5 rounded-xl border border-white/10 px-2 py-3 text-[10px] text-white/60 flex-1 outline-none" accept="image/*">
            </div>
            <button class="w-full py-3 bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-tawa-gold font-black text-xs uppercase tracking-[0.2em] rounded-xl transition-all border border-white/5">Publish Local News</button>
        </form>
    </div>

    {{-- Publications / Books Management --}}
    <div class="bg-white/5 p-8 rounded-[2.5rem] shadow-2xl border border-white/5 backdrop-blur-md">
        <h3 class="text-xl font-display font-black text-white tracking-tight uppercase mb-6 flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168 0.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332 0.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332 0.477-4.5 1.253" /></svg>
            Associated Books / Guides
        </h3>
        
        <div class="space-y-4 mb-8 custom-scrollbar max-h-64 overflow-y-auto">
            @forelse($destination->publications as $pub)
                <div class="flex items-center justify-between p-4 bg-white/[0.03] rounded-2xl border border-white/5">
                    <div>
                        <p class="text-sm font-bold text-white">{{ $pub->title }}</p>
                        <p class="text-[10px] text-white/40 uppercase tracking-widest mt-1">{{ $pub->type }} • {{ $pub->file_size }}</p>
                    </div>
                    <form method="POST" action="{{ route('admin.media-centre.publications.destroy', $pub) }}">
                        @csrf @method('DELETE')
                        <button class="text-[10px] font-black text-red-400 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition-colors">REMOVE</button>
                    </form>
                </div>
            @empty
                <div class="text-center py-6 text-white/20 text-xs font-bold uppercase tracking-widest italic">No books or guides linked to this unit.</div>
            @endforelse
        </div>

        <form action="{{ route('admin.media-centre.publications.store') }}" method="POST" enctype="multipart/form-data" class="space-y-4 border-t border-white/5 pt-6">
            @csrf
            <input type="hidden" name="destination_id" value="{{ $destination->id }}">
            <input type="hidden" name="category" value="Guide Book">
            
            <input type="text" name="title" placeholder="Book / Publication Title..." class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-sm font-bold text-white focus:border-tawa-gold outline-none" required>
            <div class="flex gap-4">
                <input type="text" name="year" placeholder="Year" class="bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs text-white max-w-[100px] outline-none">
                <input type="file" name="file" class="bg-white/5 rounded-xl border border-white/10 px-2 py-3 text-[10px] text-white/60 flex-1 outline-none" accept=".pdf,.doc,.docx" required>
            </div>
            <button class="w-full py-3 bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-tawa-gold font-black text-xs uppercase tracking-[0.2em] rounded-xl transition-all border border-white/5">Upload Document</button>
        </form>
    </div>

    {{-- Associated Announcements --}}
    <div class="lg:col-span-2 bg-white/5 p-8 rounded-[2.5rem] shadow-2xl border border-white/5 backdrop-blur-md">
        <h3 class="text-xl font-display font-black text-white tracking-tight uppercase mb-6 flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>
            Property Announcements / Broadcasts
        </h3>

        <div class="space-y-4 mb-8 custom-scrollbar max-h-64 overflow-y-auto">
             @php 
                $announcements = \App\Models\Announcement::where('destination_id', $destination->id)->latest()->get();
             @endphp
             @forelse($announcements as $ann)
                <div class="flex items-center justify-between p-4 bg-white/[0.03] rounded-2xl border border-white/5">
                    <div>
                        <p class="text-sm font-bold text-white">{{ $ann->title }}</p>
                        <p class="text-[10px] text-white/40 uppercase tracking-widest mt-1">{{ $ann->type }} • {{ $ann->author }}</p>
                    </div>
                    <form method="POST" action="{{ route('admin.media-centre.announcements.destroy', $ann) }}">
                        @csrf @method('DELETE')
                        <button class="text-[10px] font-black text-red-400 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition-colors">REMOVE</button>
                    </form>
                </div>
            @empty
                <div class="text-center py-6 text-white/20 text-xs font-bold uppercase tracking-widest italic">No broadcasts recorded for this unit.</div>
            @endforelse
        </div>

        <form action="{{ route('admin.media-centre.announcements.store') }}" method="POST" enctype="multipart/form-data" class="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/5 pt-6">
            @csrf
            <input type="hidden" name="destination_id" value="{{ $destination->id }}">
            <div class="space-y-4">
                <input type="text" name="title" placeholder="Announcement Title..." class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-sm font-bold text-white focus:border-tawa-gold outline-none" required>
                <div class="flex gap-4">
                    <input type="text" name="author" placeholder="Author" class="bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs text-white flex-1 outline-none">
                    <select name="type" class="bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs text-white flex-1 outline-none cursor-pointer">
                        <option value="General" class="bg-[#1A2A1B]">General</option>
                        <option value="Operation" class="bg-[#1A2A1B]">Operation</option>
                        <option value="Conservation" class="bg-[#1A2A1B]">Conservation</option>
                        <option value="Tourism" class="bg-[#1A2A1B]">Tourism</option>
                    </select>
                </div>
                <input type="file" name="image" class="w-full bg-white/5 rounded-xl border border-white/10 px-2 py-3 text-[10px] text-white/60 outline-none" accept="image/*">
            </div>
            <div class="flex flex-col gap-4">
                <textarea name="content" rows="4" placeholder="Announcement details..." class="flex-1 w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs font-medium text-white focus:border-tawa-gold outline-none" required></textarea>
                <button class="py-3 bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-tawa-gold font-black text-xs uppercase tracking-[0.2em] rounded-xl transition-all border border-white/5">Broadcast Now</button>
            </div>
        </form>
    </div>
</div>
@endsection

{{-- Hidden Forms Area (Safety Zone - Outside all other forms) --}}
<div class="hidden">
    @foreach($destination->gallery as $g)
        <form id="wipe-photo-{{ $g->id }}" action="{{ route('admin.destinations.gallery.destroy', ['id' => $g->id]) }}" method="POST">
            @csrf
            @method('DELETE')
        </form>
    @endforeach
</div>
