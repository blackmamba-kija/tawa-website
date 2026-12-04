@extends('layouts.admin')
@section('header', 'Edit Section & Fee Rates')

@section('content')
@php
    $isVisitorHub = request()->routeIs('admin.visitor-hub.*');
    $indexRoute = $isVisitorHub ? 'admin.visitor-hub.index' : 'admin.tourism.index';
    $updateRoute = $isVisitorHub ? 'admin.visitor-hub.update' : 'admin.tourism.update';
    
    // Fee calculator rates matrix
    $currentRates = $page->rates ?: \App\Models\TourismPage::defaultRates();
    $r = $currentRates['rates'] ?? \App\Models\TourismPage::defaultRates()['rates'];
    $vr = $currentRates['vehicle_rates'] ?? \App\Models\TourismPage::defaultRates()['vehicle_rates'];
    $usdRate = $currentRates['usd_to_tzs'] ?? 2650;
@endphp
<div class="animate-fade-up">

    {{-- Header --}}
    <div class="flex items-center gap-4 mb-8">
        <a href="{{ route($indexRoute) }}" class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 hover:text-tawa-gold hover:bg-white/10 border border-white/10 transition-all group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
        </a>
        <div>
            <h2 class="text-3xl font-black text-white uppercase tracking-tight">Edit <span class="text-tawa-gold">{{ $page->title }}</span></h2>
            <p class="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mt-1">Live preview updates as you type · Fee Calculator follows rates set here</p>
        </div>
    </div>

    <form action="{{ route($updateRoute, $page->id ?? $page) }}" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')

        {{-- Two-column split layout --}}
        <div class="grid xl:grid-cols-2 gap-8 items-start">

            {{-- LEFT: Editor --}}
            <div class="space-y-6">
                <div class="bg-white/[0.03] rounded-[2.5rem] border border-white/5 p-8 space-y-6 shadow-2xl">

                    {{-- Title --}}
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Page Title</label>
                        <input type="text" name="title" id="liveTitle" value="{{ old('title', $page->title) }}"
                               class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all" required />
                    </div>

                    {{-- Hero Image --}}
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Hero Image</label>
                        <div class="relative h-48 bg-white/5 border-2 border-dashed border-white/10 rounded-[2rem] flex items-center justify-center group cursor-pointer hover:border-tawa-gold/50 transition-all overflow-hidden">
                            @if($page->image)
                                <img id="imagePreview" src="/storage/{{ $page->image }}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                            @else
                                <img id="imagePreview" class="absolute inset-0 w-full h-full object-cover hidden">
                            @endif
                            <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center z-20">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                <span class="text-[10px] font-black uppercase tracking-widest text-white">Replace Image</span>
                            </div>
                            <input type="file" name="image" id="imageInput" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30" accept="image/*" />
                            @if(!$page->image)
                            <div id="imagePlaceholder" class="text-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-white/10 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                <span class="text-[10px] font-black uppercase tracking-widest text-white/20">Upload Hero Image</span>
                            </div>
                            @endif
                        </div>
                    </div>

                    {{-- OFFICIAL TARIFF PHOTOS & SCHEDULE ATTACHMENTS (only for tariff/fee-calc pages) --}}
                    @if(in_array($page->slug, ['tariffs', 'fee-calculator']))
                    <div class="bg-gradient-to-br from-emerald-500/10 via-white/[0.02] to-transparent rounded-[2rem] border border-emerald-500/30 p-6 space-y-6 shadow-xl">
                        <div class="flex items-center justify-between border-b border-white/10 pb-4">
                            <div class="flex items-center gap-3">
                                <span class="text-2xl">📸</span>
                                <div>
                                    <h3 class="text-base font-black text-white uppercase tracking-tight font-display">
                                        Official Tariff Photos & Documents
                                    </h3>
                                    <p class="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                                        Upload photos showing tariffs, gazette charts, price posters, and flyers
                                    </p>
                                </div>
                            </div>
                            <span class="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                {{ count($page->photos ?? []) }} Photo(s) Active
                            </span>
                        </div>

                        {{-- Existing Uploaded Photos --}}
                        @php $existingPhotos = $page->photos ?? []; @endphp
                        @if(!empty($existingPhotos) && count($existingPhotos) > 0)
                        <div>
                            <div class="flex items-center justify-between mb-3">
                                <label class="text-[11px] font-black uppercase tracking-wider text-white flex items-center gap-2">
                                    <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                                    Current Tariff Photos ({{ count($existingPhotos) }})
                                </label>
                                <span class="text-[9px] text-white/40">Edit labels/notes or click ✕ to delete</span>
                            </div>

                            <div class="grid sm:grid-cols-2 gap-4">
                                @foreach($existingPhotos as $idx => $photo)
                                @php
                                    $photoId = $photo['id'] ?? ('p-'.$idx);
                                    $photoUrl = $photo['url'] ?? '';
                                    $isRemote = str_starts_with($photoUrl, 'http') || str_starts_with($photoUrl, '/images/');
                                    $displaySrc = $isRemote ? $photoUrl : asset('storage/' . $photoUrl);
                                @endphp
                                <div id="card-photo-{{ $photoId }}" class="bg-black/40 border border-white/10 rounded-2xl p-3 flex flex-col justify-between group hover:border-white/20 transition-all relative">
                                    <div class="relative h-36 rounded-xl overflow-hidden bg-black/60 mb-3 border border-white/5">
                                        <img src="{{ $displaySrc }}" alt="{{ $photo['title'] ?? 'Tariff' }}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                                        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                        <div class="absolute top-2 right-2 flex items-center gap-1.5 z-20">
                                            <a href="{{ $displaySrc }}" target="_blank" title="Open Full Size" class="w-7 h-7 rounded-lg bg-black/70 backdrop-blur-md text-white/80 hover:text-white flex items-center justify-center text-xs border border-white/10">
                                                ↗
                                            </a>
                                            <button type="button" onclick="toggleRemovePhoto('{{ $photoId }}')" class="w-7 h-7 rounded-lg bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white flex items-center justify-center text-xs border border-red-500/30 transition-all" title="Delete Photo">
                                                ✕
                                            </button>
                                        </div>
                                        <div class="absolute bottom-2 left-2 text-[9px] font-mono font-bold text-white/70 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
                                            #{{ $idx + 1 }}
                                        </div>
                                    </div>

                                    {{-- Photo details inputs --}}
                                    <div class="space-y-2">
                                        <div>
                                            <label class="block text-[8px] font-black uppercase tracking-widest text-white/40 mb-1">Photo Title / Label</label>
                                            <input type="text" name="existing_photos[{{ $photoId }}][title]" value="{{ $photo['title'] ?? ('Tariff Schedule ' . ($idx + 1)) }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white font-bold focus:border-emerald-400 outline-none" placeholder="e.g. Conservation Fee Schedule">
                                        </div>
                                        <div>
                                            <label class="block text-[8px] font-black uppercase tracking-widest text-white/40 mb-1">Caption / Description</label>
                                            <input type="text" name="existing_photos[{{ $photoId }}][caption]" value="{{ $photo['caption'] ?? '' }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white/80 focus:border-emerald-400 outline-none" placeholder="e.g. Official gazetted rates">
                                        </div>
                                    </div>

                                    {{-- Hidden removal input (checked when removed) --}}
                                    <input type="checkbox" name="remove_photos[]" id="remove-input-{{ $photoId }}" value="{{ $photoId }}" class="hidden">
                                    <div id="remove-badge-{{ $photoId }}" class="hidden absolute inset-0 bg-red-950/90 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center p-4 border border-red-500 z-30 text-center">
                                        <span class="text-xl mb-1">🗑️</span>
                                        <p class="text-xs font-black uppercase tracking-wider text-red-300">Marked for Deletion</p>
                                        <p class="text-[9px] text-white/50 mb-3">Will be deleted upon saving</p>
                                        <button type="button" onclick="undoRemovePhoto('{{ $photoId }}')" class="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[10px] font-black uppercase tracking-wider">
                                            Undo
                                        </button>
                                    </div>
                                </div>
                                @endforeach
                            </div>
                        </div>
                        @else
                        <div class="p-6 rounded-2xl bg-black/20 border border-white/5 text-center">
                            <span class="text-3xl block mb-2 opacity-50">🖼️</span>
                            <p class="text-xs font-bold text-white/70 uppercase tracking-wider">No tariff photo schedules uploaded yet</p>
                            <p class="text-[10px] text-white/40 mt-1">Upload high-resolution scans, infographics, or posters below so visitors can zoom in and inspect the official rates.</p>
                        </div>
                        @endif

                        {{-- Upload New Tariff Photos Box --}}
                        <div class="pt-2 border-t border-white/10">
                            <label class="text-[11px] font-black uppercase tracking-wider text-white flex items-center justify-between mb-2">
                                <span class="flex items-center gap-2">
                                    <span class="w-2 h-2 rounded-full bg-tawa-gold"></span>
                                    Upload New Tariff Photos (Select Multiple)
                                </span>
                                <span class="text-[9px] font-mono text-tawa-gold">JPG, PNG, WEBP • Up to 10MB each</span>
                            </label>

                            <div class="relative border-2 border-dashed border-white/15 hover:border-emerald-400/50 rounded-2xl p-6 text-center transition-all bg-black/30 group">
                                <input type="file" name="tariff_photos[]" id="newTariffPhotosInput" multiple accept="image/*"
                                       class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" onchange="handleNewTariffPhotos(this)">
                                <div class="flex flex-col items-center justify-center pointer-events-none">
                                    <div class="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform border border-emerald-500/20">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                                    </div>
                                    <p class="text-xs font-black uppercase tracking-wider text-white group-hover:text-emerald-300 transition-colors">
                                        Click or Drag Tariff Photos Here
                                    </p>
                                    <p class="text-[9px] text-white/40 mt-1">Select one or more photos that show the tariff schedule</p>
                                </div>
                            </div>

                            {{-- Dynamic Instant Preview of Newly Selected Files --}}
                            <div id="newPhotosPreviewContainer" class="grid sm:grid-cols-2 gap-4 mt-4 hidden"></div>
                        </div>
                    </div>
                    @endif

                    {{-- FEE CALCULATOR & TARIFFS RATE CONFIGURATION MATRIX --}}
                    @if(in_array($page->slug, ['tariffs', 'fee-calculator']))
                    <div class="bg-gradient-to-br from-tawa-gold/10 via-white/[0.02] to-transparent rounded-[2rem] border border-tawa-gold/30 p-6 space-y-6 shadow-xl">
                        <div class="flex items-center justify-between border-b border-white/10 pb-4">
                            <div class="flex items-center gap-3">
                                <span class="text-2xl">💰</span>
                                <div>
                                    <h3 class="text-base font-black text-white uppercase tracking-tight font-display">
                                        Fee Calculator & Entrance Rates Matrix
                                    </h3>
                                    <p class="text-[10px] font-bold text-tawa-gold uppercase tracking-widest">
                                        Live Synchronization: The public Fee Calculator will follow these amounts
                                    </p>
                                </div>
                            </div>
                            <span class="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-tawa-gold text-tawa-green shadow">
                                Live Sync
                            </span>
                        </div>

                        {{-- 1. PARK ENTRY / CONSERVATION FEES --}}
                        <div class="space-y-3">
                            <div class="flex items-center justify-between">
                                <label class="text-[11px] font-black uppercase tracking-wider text-white flex items-center gap-2">
                                    <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                                    1. Park Entry / Conservation Fees (Per Person / Day)
                                </label>
                                <span class="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">Required in Calculator</span>
                            </div>

                            <div class="grid md:grid-cols-3 gap-4">
                                {{-- Tanzanian Citizen --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="flex items-center justify-between border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white flex items-center gap-1.5">
                                            🇹🇿 Tanzanian Citizen
                                        </span>
                                        <span class="text-[9px] font-bold text-tawa-gold uppercase font-mono">TZS (Tsh)</span>
                                    </div>
                                    <div>
                                        <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Adult (18+)</label>
                                        <input type="number" step="any" min="0" name="rates[rates][entry][citizen][adult]"
                                               value="{{ $r['entry']['citizen']['adult'] ?? 2360 }}"
                                               class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-sm focus:border-tawa-gold outline-none" required />
                                    </div>
                                    <div>
                                        <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Child (5–17)</label>
                                        <input type="number" step="any" min="0" name="rates[rates][entry][citizen][child]"
                                               value="{{ $r['entry']['citizen']['child'] ?? 1180 }}"
                                               class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-sm focus:border-tawa-gold outline-none" required />
                                    </div>
                                </div>

                                {{-- EAC Member / Resident --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="flex items-center justify-between border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white flex items-center gap-1.5">
                                            🌍 EAC / Resident
                                        </span>
                                        <span class="text-[9px] font-bold text-emerald-400 uppercase font-mono">USD ($)</span>
                                    </div>
                                    <div>
                                        <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Adult (18+)</label>
                                        <input type="number" step="any" min="0" name="rates[rates][entry][eac][adult]"
                                               value="{{ $r['entry']['eac']['adult'] ?? 11.8 }}"
                                               class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-sm focus:border-tawa-gold outline-none" required />
                                    </div>
                                    <div>
                                        <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Child (5–17)</label>
                                        <input type="number" step="any" min="0" name="rates[rates][entry][eac][child]"
                                               value="{{ $r['entry']['eac']['child'] ?? 5.9 }}"
                                               class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-sm focus:border-tawa-gold outline-none" required />
                                    </div>
                                </div>

                                {{-- International Visitor --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="flex items-center justify-between border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white flex items-center gap-1.5">
                                            🌐 International Visitor
                                        </span>
                                        <span class="text-[9px] font-bold text-blue-400 uppercase font-mono">USD ($)</span>
                                    </div>
                                    <div>
                                        <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Adult (18+)</label>
                                        <input type="number" step="any" min="0" name="rates[rates][entry][non_resident][adult]"
                                               value="{{ $r['entry']['non_resident']['adult'] ?? 23.6 }}"
                                               class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-sm focus:border-tawa-gold outline-none" required />
                                    </div>
                                    <div>
                                        <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Child (5–17)</label>
                                        <input type="number" step="any" min="0" name="rates[rates][entry][non_resident][child]"
                                               value="{{ $r['entry']['non_resident']['child'] ?? 11.8 }}"
                                               class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-sm focus:border-tawa-gold outline-none" required />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- 2. CAMPING FEES --}}
                        <div class="space-y-3 pt-2">
                            <label class="text-[11px] font-black uppercase tracking-wider text-white flex items-center gap-2">
                                <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                                2. Camping Fees (Per Person / Night)
                            </label>

                            <div class="grid md:grid-cols-3 gap-4">
                                {{-- Tanzanian Citizen --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="flex items-center justify-between border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white">🇹🇿 Citizen Camping</span>
                                        <span class="text-[9px] font-bold text-tawa-gold font-mono">TZS</span>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Adult</label>
                                            <input type="number" step="any" min="0" name="rates[rates][camping][citizen][adult]"
                                                   value="{{ $r['camping']['citizen']['adult'] ?? 5900 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Child</label>
                                            <input type="number" step="any" min="0" name="rates[rates][camping][citizen][child]"
                                                   value="{{ $r['camping']['citizen']['child'] ?? 2360 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                    </div>
                                </div>

                                {{-- EAC Member --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="flex items-center justify-between border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white">🌍 EAC Camping</span>
                                        <span class="text-[9px] font-bold text-emerald-400 font-mono">USD</span>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Adult</label>
                                            <input type="number" step="any" min="0" name="rates[rates][camping][eac][adult]"
                                                   value="{{ $r['camping']['eac']['adult'] ?? 35.4 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Child</label>
                                            <input type="number" step="any" min="0" name="rates[rates][camping][eac][child]"
                                                   value="{{ $r['camping']['eac']['child'] ?? 17.7 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                    </div>
                                </div>

                                {{-- International --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="flex items-center justify-between border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white">🌐 Foreign Camping</span>
                                        <span class="text-[9px] font-bold text-blue-400 font-mono">USD</span>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Adult</label>
                                            <input type="number" step="any" min="0" name="rates[rates][camping][non_resident][adult]"
                                                   value="{{ $r['camping']['non_resident']['adult'] ?? 35.4 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Child</label>
                                            <input type="number" step="any" min="0" name="rates[rates][camping][non_resident][child]"
                                                   value="{{ $r['camping']['non_resident']['child'] ?? 17.7 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- 3. WALKING SAFARI --}}
                        <div class="space-y-3 pt-2">
                            <label class="text-[11px] font-black uppercase tracking-wider text-white flex items-center gap-2">
                                <span class="w-2 h-2 rounded-full bg-blue-400"></span>
                                3. Walking Safari (One-Time Guided Walk Fee)
                            </label>

                            <div class="grid md:grid-cols-3 gap-4">
                                {{-- Tanzanian Citizen --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="flex items-center justify-between border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white">🇹🇿 Citizen Walk</span>
                                        <span class="text-[9px] font-bold text-tawa-gold font-mono">TZS</span>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Adult</label>
                                            <input type="number" step="any" min="0" name="rates[rates][walking][citizen][adult]"
                                                   value="{{ $r['walking']['citizen']['adult'] ?? 11800 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Child</label>
                                            <input type="number" step="any" min="0" name="rates[rates][walking][citizen][child]"
                                                   value="{{ $r['walking']['citizen']['child'] ?? 5900 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                    </div>
                                </div>

                                {{-- EAC Member --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="flex items-center justify-between border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white">🌍 EAC Walk</span>
                                        <span class="text-[9px] font-bold text-emerald-400 font-mono">USD</span>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Adult</label>
                                            <input type="number" step="any" min="0" name="rates[rates][walking][eac][adult]"
                                                   value="{{ $r['walking']['eac']['adult'] ?? 23.6 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Child</label>
                                            <input type="number" step="any" min="0" name="rates[rates][walking][eac][child]"
                                                   value="{{ $r['walking']['eac']['child'] ?? 11.8 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                    </div>
                                </div>

                                {{-- International --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="flex items-center justify-between border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white">🌐 Foreign Walk</span>
                                        <span class="text-[9px] font-bold text-blue-400 font-mono">USD</span>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Adult</label>
                                            <input type="number" step="any" min="0" name="rates[rates][walking][non_resident][adult]"
                                                   value="{{ $r['walking']['non_resident']['adult'] ?? 23.6 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-white/50 mb-1">Child</label>
                                            <input type="number" step="any" min="0" name="rates[rates][walking][non_resident][child]"
                                                   value="{{ $r['walking']['non_resident']['child'] ?? 11.8 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- 4. VEHICLE ENTRY (OPTIONAL) --}}
                        <div class="space-y-3 pt-2">
                            <label class="text-[11px] font-black uppercase tracking-wider text-white flex items-center gap-2">
                                <span class="w-2 h-2 rounded-full bg-purple-400"></span>
                                4. Vehicle Entry Tariffs (Per Vehicle / Entry)
                            </label>

                            <div class="grid md:grid-cols-3 gap-4">
                                {{-- Light Vehicle --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white block">🚙 Light Vehicle (&lt;2t)</span>
                                        <span class="text-[9px] text-white/40">Saloon, SUV, Pickup</span>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-tawa-gold mb-1">Local (TZS)</label>
                                            <input type="number" step="any" min="0" name="rates[vehicle_rates][small][local]"
                                                   value="{{ $vr['small']['local'] ?? 11800 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-emerald-400 mb-1">Foreign ($)</label>
                                            <input type="number" step="any" min="0" name="rates[vehicle_rates][small][foreign]"
                                                   value="{{ $vr['small']['foreign'] ?? 47.2 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                    </div>
                                </div>

                                {{-- Safari Truck --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white block">🚐 Safari Truck (2t–7t)</span>
                                        <span class="text-[9px] text-white/40">Converted 4x4, Minibus</span>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-tawa-gold mb-1">Local (TZS)</label>
                                            <input type="number" step="any" min="0" name="rates[vehicle_rates][medium][local]"
                                                   value="{{ $vr['medium']['local'] ?? 23600 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-emerald-400 mb-1">Foreign ($)</label>
                                            <input type="number" step="any" min="0" name="rates[vehicle_rates][medium][foreign]"
                                                   value="{{ $vr['medium']['foreign'] ?? 118.0 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                    </div>
                                </div>

                                {{-- Heavy Bus --}}
                                <div class="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-3">
                                    <div class="border-b border-white/5 pb-2">
                                        <span class="text-xs font-black text-white block">🚌 Heavy Bus (&gt;7t)</span>
                                        <span class="text-[9px] text-white/40">Large Tour Bus</span>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-tawa-gold mb-1">Local (TZS)</label>
                                            <input type="number" step="any" min="0" name="rates[vehicle_rates][heavy][local]"
                                                   value="{{ $vr['heavy']['local'] ?? 59000 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                        <div>
                                            <label class="block text-[9px] font-bold uppercase text-emerald-400 mb-1">Foreign ($)</label>
                                            <input type="number" step="any" min="0" name="rates[vehicle_rates][heavy][foreign]"
                                                   value="{{ $vr['heavy']['foreign'] ?? 236.0 }}"
                                                   class="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white font-bold text-xs focus:border-tawa-gold outline-none" required />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- 5. EXCHANGE RATE REFERENCE & SYNC BUTTON --}}
                        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10 bg-black/20 p-4 rounded-2xl">
                            <div class="flex items-center gap-3">
                                <span class="text-lg">💱</span>
                                <div>
                                    <span class="text-[10px] font-black uppercase tracking-wider text-white block">Currency Exchange Reference</span>
                                    <div class="flex items-center gap-2 mt-1">
                                        <span class="text-xs font-bold text-emerald-400">1 USD ($) =</span>
                                        <input type="number" step="any" name="rates[usd_to_tzs]" value="{{ $usdRate }}"
                                               class="w-24 bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-white font-mono font-bold text-xs focus:border-tawa-gold outline-none text-center" />
                                        <span class="text-xs font-bold text-tawa-gold">TZS (Tsh)</span>
                                    </div>
                                </div>
                            </div>

                            <button type="button" onclick="generateTariffsHtmlTable()"
                                    class="px-4 py-2 bg-white/10 hover:bg-tawa-gold hover:text-tawa-green text-white text-[9px] font-black uppercase tracking-widest rounded-xl border border-white/10 transition-all flex items-center gap-2 shadow">
                                <span>⚡ Sync Rates to Content Table Below</span>
                            </button>
                        </div>
                    </div>
                    @endif

                    {{-- Content Textarea with Helper Snippets --}}
                    <div>
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 px-1">
                            <div>
                                <label class="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 block">Content Description & Guidelines</label>
                                <span class="text-[9px] font-bold text-white/20 uppercase tracking-widest">Formatted public text, rules, and notes</span>
                            </div>
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <button type="button" onclick="insertContentSnippet('fee_table')" class="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-white/70 text-[9px] font-black uppercase tracking-wider border border-white/10 transition-all" title="Insert Standard Fee Table">
                                    + Fee Table
                                </button>
                                <button type="button" onclick="insertContentSnippet('gepg_payment')" class="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-white/70 text-[9px] font-black uppercase tracking-wider border border-white/10 transition-all" title="Insert GePG Payment Guide">
                                    + GePG Payment
                                </button>
                                <button type="button" onclick="insertContentSnippet('vat_notice')" class="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-white/70 text-[9px] font-black uppercase tracking-wider border border-white/10 transition-all" title="Insert VAT Notice">
                                    + 18% VAT Note
                                </button>
                                <button type="button" onclick="insertContentSnippet('activities_list')" class="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-tawa-gold hover:text-tawa-green text-white/70 text-[9px] font-black uppercase tracking-wider border border-white/10 transition-all" title="Insert Activity Tariffs">
                                    + Activities
                                </button>
                            </div>
                        </div>
                        <textarea name="content" id="liveContent" rows="18"
                                  class="rich-editor w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-mono text-white/80 focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all custom-scrollbar resize-none leading-relaxed">{{ old('content', $page->content) }}</textarea>
                    </div>

                    {{-- Meta row --}}
                    <div class="grid md:grid-cols-3 gap-6">
                        <div>
                            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Slug</label>
                            <select name="slug" class="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white font-bold text-xs focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all appearance-none">
                                <option value="tariffs" {{ $page->slug==='tariffs' ? 'selected':'' }} class="bg-zinc-900">Visitor: Tariffs & Fees</option>
                                <option value="park-rules" {{ $page->slug==='park-rules' ? 'selected':'' }} class="bg-zinc-900">Visitor: Park Rules</option>
                                <option value="permits-visas" {{ $page->slug==='permits-visas' ? 'selected':'' }} class="bg-zinc-900">Visitor: Permits & Visas</option>
                                <option value="fee-calculator" {{ $page->slug==='fee-calculator' ? 'selected':'' }} class="bg-zinc-900">Visitor: Fee Calculator</option>
                                <option value="plan-visit" {{ $page->slug==='plan-visit' ? 'selected':'' }} class="bg-zinc-900">Visitor: Plan Your Travel (Master)</option>
                                <option value="overview" {{ $page->slug==='overview' ? 'selected':'' }} class="bg-zinc-900">Tourism Overview</option>
                                <option value="activities" {{ $page->slug==='activities' ? 'selected':'' }} class="bg-zinc-900">Tourism Activities</option>
                                <option value="products" {{ $page->slug==='products' ? 'selected':'' }} class="bg-zinc-900">Tourism Products</option>
                                <option value="hunting" {{ $page->slug==='hunting' ? 'selected':'' }} class="bg-zinc-900">Hunting Tourism</option>
                                <option value="photographic" {{ $page->slug==='photographic' ? 'selected':'' }} class="bg-zinc-900">Photographic Tourism</option>
                                <option value="{{ $page->slug }}" {{ !in_array($page->slug,['overview','activities','products','hunting','photographic', 'tariffs', 'park-rules', 'permits-visas', 'fee-calculator', 'plan-visit'])?'selected':'' }} class="bg-zinc-900">Custom: {{ $page->slug }}</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Status</label>
                            <select name="status" class="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white font-bold text-xs focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all appearance-none">
                                <option value="published" {{ $page->status==='published' ? 'selected':'' }} class="bg-zinc-900">Published</option>
                                <option value="draft" {{ $page->status==='draft' ? 'selected':'' }} class="bg-zinc-900">Draft</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Meta Description</label>
                            <input type="text" name="meta_description" value="{{ old('meta_description', $page->meta_description) }}"
                                   class="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white font-bold text-xs focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all" placeholder="SEO description..." />
                        </div>
                    </div>
                </div>

                {{-- Save --}}
                <div class="flex justify-between items-center px-2">
                    <p class="text-[9px] font-black text-white/20 uppercase tracking-widest">Last saved: {{ $page->updated_at->format('d M Y · H:i') }}</p>
                    <button type="submit" class="px-10 py-4 bg-tawa-gold text-tawa-green font-black text-[11px] uppercase tracking-[0.3em] rounded-2xl hover:bg-white transition-all shadow-2xl flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                        Save & Publish
                    </button>
                </div>
            </div>

            {{-- RIGHT: Live Preview --}}
            <div class="sticky top-6">
                <div class="bg-[#0d1a0f] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl">

                    {{-- Preview browser bar --}}
                    <div class="flex items-center gap-3 px-6 py-4 bg-white/5 border-b border-white/5">
                        <div class="flex gap-1.5">
                            <div class="w-3 h-3 rounded-full bg-red-500/40"></div>
                            <div class="w-3 h-3 rounded-full bg-amber-500/40"></div>
                            <div class="w-3 h-3 rounded-full bg-green-500/40"></div>
                        </div>
                        <div class="flex-1 bg-white/5 rounded-lg py-1.5 px-4 text-[10px] text-white/30 font-mono">
                            tawa.go.tz/tourism/<span id="previewSlugBar">{{ $page->slug }}</span>
                        </div>
                        <span class="text-[9px] text-tawa-gold font-black uppercase tracking-widest">Live Preview</span>
                    </div>

                    {{-- Preview Hero --}}
                    <div class="relative h-40 overflow-hidden bg-gradient-to-br from-[#1a2e1a] to-[#0d1a0f]">
                        <img id="previewHero" src="{{ $page->image ? '/storage/'.$page->image : '' }}"
                             class="w-full h-full object-cover opacity-60 {{ $page->image ? '' : 'hidden' }}">
                        <div class="absolute inset-0 bg-gradient-to-t from-[#0d1a0f] via-black/30 to-transparent"></div>
                        <div class="absolute bottom-4 left-6 right-6">
                            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-[9px] font-black uppercase tracking-widest mb-2">
                                ✦ Visitor Handbook & Rates
                            </div>
                            <h1 id="previewTitle" class="text-2xl font-black text-white uppercase tracking-tight leading-tight">{{ $page->title }}</h1>
                        </div>
                    </div>

                    {{-- Preview Content --}}
                    <div class="p-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
                        <div id="livePreview" class="space-y-6 text-sm"></div>
                    </div>
                </div>
            </div>
        </div>
    </form>
</div>

@include('admin.partials.preview-engine')
@push('scripts')
<script src="https://cdnjs.cloudflare.com/ajax/libs/tinymce/6.8.2/tinymce.min.js" referrerpolicy="origin"></script>
<script>
tinymce.init({
    selector: '.rich-editor',
    plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount',
    toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat',
    skin: 'oxide-dark',
    content_css: 'dark',
    height: 450,
    promotion: false,
    branding: false,
    setup: function (editor) {
        editor.on('change', function () {
            tinymce.triggerSave();
        });
    }
});

function generateTariffsHtmlTable() {
    const citAdult = document.querySelector('input[name="rates[rates][entry][citizen][adult]"]')?.value || '2360';
    const citChild = document.querySelector('input[name="rates[rates][entry][citizen][child]"]')?.value || '1180';
    const eacAdult = document.querySelector('input[name="rates[rates][entry][eac][adult]"]')?.value || '11.8';
    const eacChild = document.querySelector('input[name="rates[rates][entry][eac][child]"]')?.value || '5.9';
    const forAdult = document.querySelector('input[name="rates[rates][entry][non_resident][adult]"]')?.value || '23.6';
    const forChild = document.querySelector('input[name="rates[rates][entry][non_resident][child]"]')?.value || '11.8';

    const campCitAdult = document.querySelector('input[name="rates[rates][camping][citizen][adult]"]')?.value || '5900';
    const campForAdult = document.querySelector('input[name="rates[rates][camping][non_resident][adult]"]')?.value || '35.4';

    const vehSmallLoc = document.querySelector('input[name="rates[vehicle_rates][small][local]"]')?.value || '11800';
    const vehSmallFor = document.querySelector('input[name="rates[vehicle_rates][small][foreign]"]')?.value || '47.2';
    const vehMedLoc = document.querySelector('input[name="rates[vehicle_rates][medium][local]"]')?.value || '23600';
    const vehMedFor = document.querySelector('input[name="rates[vehicle_rates][medium][foreign]"]')?.value || '118';

    const html = `<table class="w-full text-left border-collapse">
    <thead>
        <tr class="bg-muted/50 border-b border-border">
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">Category</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">Tanzanian Citizen (TZS)</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">EAC / Resident (USD)</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">International Visitor (USD)</th>
        </tr>
    </thead>
    <tbody>
        <tr class="border-b border-border/50 hover:bg-muted/20 transition-colors">
            <td class="p-4 font-bold text-foreground">Adult (Above 18 years)</td>
            <td class="p-4 font-semibold">${Number(citAdult).toLocaleString()} TZS</td>
            <td class="p-4 font-semibold">$${Number(eacAdult).toFixed(2)}</td>
            <td class="p-4 font-semibold">$${Number(forAdult).toFixed(2)}</td>
        </tr>
        <tr class="border-b border-border/50 hover:bg-muted/20 transition-colors">
            <td class="p-4 font-bold text-foreground">Child (Between 5 - 17 years)</td>
            <td class="p-4 font-semibold">${Number(citChild).toLocaleString()} TZS</td>
            <td class="p-4 font-semibold">$${Number(eacChild).toFixed(2)}</td>
            <td class="p-4 font-semibold">$${Number(forChild).toFixed(2)}</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
            <td class="p-4 font-bold text-foreground">Children (Below 5 years)</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
        </tr>
    </tbody>
</table>
<br>
1. Camping Fees: Public campsite: ${Number(campCitAdult).toLocaleString()} TZS (Citizen) / $${Number(campForAdult).toFixed(2)} (Foreigner) per person/night.
2. Vehicle Entry: Light vehicles (&lt;2 tonnes): ${Number(vehSmallLoc).toLocaleString()} TZS (Local) / $${Number(vehSmallFor).toFixed(2)} (Foreign). Safari trucks (2-7 tonnes): ${Number(vehMedLoc).toLocaleString()} TZS / $${Number(vehMedFor).toFixed(2)}.
<br>
<p><strong>Conservation Fees:</strong> All rates are subject to 18% statutory VAT where applicable.</p>`;

    if (window.tinymce && tinymce.get('liveContent')) {
        tinymce.get('liveContent').setContent(html);
        tinymce.triggerSave();
    } else {
        const textarea = document.getElementById('liveContent');
        if (textarea) textarea.value = html;
    }

    // Trigger input event for live preview engine
    const event = new Event('input', { bubbles: true });
    document.getElementById('liveContent')?.dispatchEvent(event);

    alert('Rates table generated and synced into Content editor!');
}

// Toggle photo removal
function toggleRemovePhoto(id) {
    const input = document.getElementById('remove-input-' + id);
    const badge = document.getElementById('remove-badge-' + id);
    if (input && badge) {
        input.checked = true;
        badge.classList.remove('hidden');
    }
}

function undoRemovePhoto(id) {
    const input = document.getElementById('remove-input-' + id);
    const badge = document.getElementById('remove-badge-' + id);
    if (input && badge) {
        input.checked = false;
        badge.classList.add('hidden');
    }
}

// Client-side instant preview of newly selected tariff photos
function handleNewTariffPhotos(input) {
    const container = document.getElementById('newPhotosPreviewContainer');
    if (!container) return;
    container.innerHTML = '';

    if (!input.files || input.files.length === 0) {
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');
    const files = Array.from(input.files);

    files.forEach((file, index) => {
        const reader = new FileReader();
        const card = document.createElement('div');
        card.className = 'bg-black/50 border border-emerald-500/30 rounded-2xl p-3 flex flex-col justify-between';

        reader.onload = function(e) {
            const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
            card.innerHTML = `
                <div class="relative h-32 rounded-xl overflow-hidden bg-black/60 mb-2 border border-white/10">
                    <img src="${e.target.result}" class="w-full h-full object-cover">
                    <div class="absolute top-2 left-2 bg-emerald-500 text-tawa-green text-[8px] font-black uppercase px-2 py-0.5 rounded">
                        New Photo #${index + 1}
                    </div>
                    <div class="absolute bottom-1 right-2 text-[8px] text-white/60 font-mono bg-black/60 px-1.5 py-0.5 rounded">
                        ${(file.size / (1024 * 1024)).toFixed(2)} MB
                    </div>
                </div>
                <div class="space-y-2">
                    <div>
                        <label class="block text-[8px] font-black uppercase tracking-widest text-emerald-400 mb-1">Title / Label</label>
                        <input type="text" name="tariff_photo_titles[]" value="${cleanName}"
                               class="w-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white font-bold focus:border-emerald-400 outline-none" placeholder="e.g. Schedule of Conservation Fees">
                    </div>
                    <div>
                        <label class="block text-[8px] font-black uppercase tracking-widest text-white/40 mb-1">Caption / Description</label>
                        <input type="text" name="tariff_photo_captions[]" value=""
                               class="w-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white/80 focus:border-emerald-400 outline-none" placeholder="e.g. Official gazetted fee sheet">
                    </div>
                </div>
            `;
        };

        if (file.type.startsWith('image/')) {
            reader.readAsDataURL(file);
        } else {
            card.innerHTML = `
                <div class="h-32 rounded-xl bg-black/60 mb-2 flex items-center justify-center text-white/40 border border-white/10">
                    <span class="text-xs font-mono font-bold">${file.name}</span>
                </div>
                <div>
                    <input type="text" name="tariff_photo_titles[]" value="${file.name}" class="w-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white">
                </div>
            `;
        }

        container.appendChild(card);
    });
}

// Insert ready-to-use content snippet into editor
function insertContentSnippet(type) {
    let snippet = '';
    if (type === 'fee_table') {
        snippet = `
<table class="w-full text-left border-collapse">
    <thead>
        <tr class="bg-muted/50 border-b border-border">
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground">Category</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground">Citizen (TZS)</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground">EAC / Resident ($)</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground">Non-Citizen ($)</th>
        </tr>
    </thead>
    <tbody>
        <tr class="border-b border-border/50">
            <td class="p-4 font-bold">Conservation Entry (Adult 18+)</td>
            <td class="p-4 font-semibold">10,000 TZS</td>
            <td class="p-4 font-semibold">$15.00</td>
            <td class="p-4 font-semibold">$30.00</td>
        </tr>
        <tr class="border-b border-border/50">
            <td class="p-4 font-bold">Conservation Entry (Child 5-17)</td>
            <td class="p-4 font-semibold">2,000 TZS</td>
            <td class="p-4 font-semibold">$5.00</td>
            <td class="p-4 font-semibold">$10.00</td>
        </tr>
        <tr>
            <td class="p-4 font-bold">Children Below 5 Years</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
        </tr>
    </tbody>
</table><br>`;
    } else if (type === 'gepg_payment') {
        snippet = `
<p><strong>Official Payment Methods & Control Numbers:</strong> All TAWA conservation tariffs and activity charges must be remitted exclusively via the Government Electronic Payment Gateway (<strong>GePG</strong>) control numbers. Cash payments are not accepted at reserve entry gates. Accepted electronic channels include:</p>
<ul>
    <li>Mobile Money (M-Pesa, Airtel Money, Tigo Pesa, Halopesa)</li>
    <li>Commercial Bank Branches and Internet/Mobile Banking</li>
    <li>Visa and Mastercard at designated park entry terminals</li>
</ul><br>`;
    } else if (type === 'vat_notice') {
        snippet = `<p><strong>Statutory Taxes & Regulations:</strong> All conservation entry fees, camping, walking safaris, and vehicle tariffs are subject to 18% statutory Value Added Tax (VAT) where applicable. Entry permits are valid for a single 24-hour entry cycle unless extended in writing by the Zonal Conservation Commander.</p><br>`;
    } else if (type === 'activities_list') {
        snippet = `
1. Guided Walking Safaris: TZS 11,800 (Citizen) / $23.60 (Foreigner) per person per walk accompanied by an armed ranger.
2. Boat Safaris & Canoeing: TZS 15,000 (Citizen) / $35.00 (Foreigner) per hour in designated water bodies.
3. Special Night Game Drives: TZS 25,000 (Citizen) / $50.00 (Foreigner) per person, subject to prior booking and zonal permit.
4. Commercial Filming & Drone Flights: Subject to official clearance from the Director General and Ministry of Information prior to entry.<br>`;
    }

    if (window.tinymce && tinymce.get('liveContent')) {
        tinymce.get('liveContent').insertContent(snippet);
        tinymce.triggerSave();
    } else {
        const textarea = document.getElementById('liveContent');
        if (textarea) {
            textarea.value += '\n' + snippet;
        }
    }

    const event = new Event('input', { bubbles: true });
    document.getElementById('liveContent')?.dispatchEvent(event);
}
</script>
@endpush
@endsection
