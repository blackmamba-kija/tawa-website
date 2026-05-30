@extends('layouts.admin')

@section('header', 'Hero Visual Systems')

@section('content')
@if(session('success'))
<div class="animate-fade-up mb-8 px-8 py-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-black text-xs uppercase tracking-widest shadow-xl">
    ✓ System Authenticated: {{ session('success') }}
</div>
@endif

<div class="animate-fade-up mb-10 flex flex-col md:flex-row items-center justify-between gap-8 p-10 bg-white/5 border border-white/5 rounded-[2.5rem] shadow-2xl backdrop-blur-md relative overflow-hidden">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-gold/5 blur-3xl rounded-full"></div>
    <div>
        <h2 class="text-3xl font-display font-black text-white uppercase tracking-tight">Main Atmosphere Control</h2>
        <p class="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mt-3">Orchestrate the primary cinematic narrative for the digital gateway.</p>
    </div>
    <div class="px-8 py-5 bg-tawa-gold/10 rounded-2xl border border-tawa-gold/20 text-center backdrop-blur-xl">
        <span class="text-[9px] font-black text-tawa-gold uppercase tracking-[0.2em] block mb-1">Active Visuals</span>
        <div class="text-3xl font-display font-black {{ $sliders->count() >= 5 ? 'text-orange-400' : 'text-white' }}">
            {{ str_pad($sliders->count(), 2, '0', STR_PAD_LEFT) }}
        </div>
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-5 gap-10">
    {{-- ─── INGESTION TERMINAL ─── --}}
    <div class="lg:col-span-2">
        <div class="bg-white/5 p-10 rounded-[2.5rem] border border-white/5 shadow-2xl backdrop-blur-md sticky top-6">
            <h3 class="text-sm font-black text-white uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                <span class="w-2 h-2 rounded-full bg-tawa-gold animate-pulse"></span>
                Asset Ingestion
            </h3>

            {{-- Type Command Toggle --}}
            <div class="flex p-1 bg-black/40 rounded-2xl border border-white/5 mb-10" id="typeToggle">
                <button type="button" onclick="switchType('image')" id="btn-image" class="flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl bg-tawa-gold text-tawa-green shadow-xl">
                    Photo
                </button>
                <button type="button" onclick="switchType('video')" id="btn-video" class="flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl text-white/40 hover:text-white">
                    Video
                </button>
                <button type="button" onclick="switchType('youtube')" id="btn-youtube" class="flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl text-white/40 hover:text-white">
                    YouTube
                </button>
            </div>

            <form action="{{ route('admin.sliders.store') }}" method="POST" enctype="multipart/form-data" class="space-y-8">
                @csrf
                <input type="hidden" name="type" id="typeInput" value="image">

                <div class="space-y-6">
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Primary Headline</label>
                        <input type="text" name="title" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold placeholder-white/10" placeholder="e.g. WILDERNESS REBORN">
                    </div>

                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Supportive Subtitle</label>
                        <input type="text" name="subtitle" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold placeholder-white/10" placeholder="e.g. JOURNEY INTO THE CORE">
                    </div>

                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Linked Destination (Protected Area)</label>
                        <select name="destination_id" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none cursor-pointer">
                            <option value="" class="bg-[#1A2A1B]">-- Global Intro --</option>
                            @foreach($destinations as $d)
                                <option value="{{ $d->id }}" class="bg-[#1A2A1B]">{{ $d->name }}</option>
                            @endforeach
                        </select>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Primary Button Text</label>
                            <input type="text" name="link_text" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold placeholder-white/10" placeholder="e.g. Explore Now">
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Primary Button Link</label>
                            <input type="text" name="link" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold placeholder-white/10" placeholder="e.g. /destinations">
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Secondary Button Text</label>
                            <input type="text" name="link_2_text" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold placeholder-white/10" placeholder="e.g. Watch Video">
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Secondary Button Link</label>
                            <input type="text" name="link_2" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold placeholder-white/10" placeholder="e.g. #video">
                        </div>
                    </div>

                    {{-- Local Asset Loaders --}}
                    <div id="imageField">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Visual Ingestion (Photo)</label>
                        <label class="relative group flex flex-col items-center justify-center h-48 rounded-[2rem] bg-black/40 border-2 border-dashed border-white/10 hover:border-tawa-gold/40 hover:bg-white/5 cursor-pointer transition-all shadow-inner overflow-hidden">
                            <svg class="w-12 h-12 text-white/20 group-hover:text-tawa-gold transition-all duration-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span class="text-[10px] font-black text-white/20 group-hover:text-tawa-gold uppercase tracking-[0.2em]" id="uploadLabel">Upload Static Frame</span>
                            <input type="file" name="image_path" id="imageInput" accept="image/*" class="absolute inset-0 opacity-0 cursor-pointer" onchange="document.getElementById('uploadLabel').textContent = this.files[0]?.name ?? 'Upload Static Frame'">
                        </label>
                    </div>

                    <div id="videoField" class="hidden">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Visual Ingestion (Local MP4)</label>
                        <label class="relative group flex flex-col items-center justify-center h-48 rounded-[2rem] bg-black/40 border-2 border-dashed border-white/10 hover:border-blue-500/40 hover:bg-white/5 cursor-pointer transition-all shadow-inner overflow-hidden">
                            <svg class="w-12 h-12 text-white/20 group-hover:text-blue-500 transition-all duration-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            <span class="text-[10px] font-black text-white/20 group-hover:text-blue-500 uppercase tracking-[0.2em]" id="uploadVideoLabel">Upload Motion Asset</span>
                            <input type="file" name="video_path" id="videoInput" accept="video/mp4,video/webm,video/quicktime,video/x-msvideo" class="absolute inset-0 opacity-0 cursor-pointer" onchange="document.getElementById('uploadVideoLabel').textContent = this.files[0]?.name ?? 'Upload Motion Asset'">
                        </label>
                    </div>

                    <div id="youtubeField" class="hidden">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Network Stream (YouTube)</label>
                        <input type="url" name="youtube_url" id="youtubeInput" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-red-500/10 transition-all font-bold placeholder-white/10" placeholder="https://www.youtube.com/watch?v=...">
                        <p class="text-[9px] text-white/20 mt-4 font-black uppercase tracking-[0.1em]">System will extract stream ID for background autoplay.</p>
                    </div>
                </div>

                <div class="pt-6">
                    <button type="submit" class="w-full py-5 bg-tawa-gold text-tawa-green font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-white transition-all shadow-xl shadow-gold/10 active:scale-95">
                        Initialize Asset
                    </button>
                </div>
            </form>
        </div>
    </div>

    {{-- ─── ATMOSPHERE ARRAY ─── --}}
    <div class="lg:col-span-3 space-y-10">
        @forelse($sliders as $index => $slider)
        <div class="animate-fade-up delay-{{ ($index % 5) + 1 }} bg-white/5 rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden flex flex-col md:flex-row group backdrop-blur-md">
            {{-- Preview Terminal --}}
            <div class="w-full md:w-2/5 h-64 md:h-auto relative bg-black/40 overflow-hidden border-r border-white/5">
                @if($slider->type === 'youtube' && $slider->youtube_url)
                    @php
                        preg_match('/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/', $slider->youtube_url, $m);
                        $ytId = $m[1] ?? null;
                    @endphp
                    @if($ytId)
                        <img src="https://img.youtube.com/vi/{{ $ytId }}/hqdefault.jpg" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 opacity-60 group-hover:opacity-100">
                        <div class="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[1px]">
                            <div class="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all">
                                <svg class="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                            </div>
                        </div>
                    @endif
                @elseif($slider->type === 'video' && $slider->video_path)
                    <video class="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all" muted loop playsinline autoplay>
                        <source src="{{ $slider->video_path }}" type="video/mp4">
                    </video>
                @else
                    <img src="{{ $slider->image_path }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 opacity-60 group-hover:opacity-100">
                @endif

                <span class="absolute top-5 left-5 px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] shadow-2xl border border-white/20 backdrop-blur-xl
                    {{ $slider->type === 'youtube' ? 'bg-red-600 text-white' : ($slider->type === 'video' ? 'bg-blue-600 text-white' : 'bg-tawa-gold text-tawa-green') }}">
                    {{ $slider->type }}
                </span>
            </div>

            {{-- Asset Data --}}
            <div class="w-full md:w-3/5 p-10 flex flex-col justify-between">
                <div>
                    <h4 class="text-2xl font-display font-black text-white leading-tight mb-2 group-hover:text-tawa-gold transition-colors">{{ $slider->title ?? 'INTELLIGENCE FRAME' }}</h4>
                    <p class="text-[10px] text-white/40 font-black uppercase tracking-widest leading-loose line-clamp-2">{{ $slider->subtitle ?? 'Narrative data point not defined.' }}</p>
                    @if($slider->type === 'youtube' && $slider->youtube_url)
                        <p class="text-[9px] text-red-400 font-bold mt-4 uppercase tracking-tighter truncate opacity-60">{{ $slider->youtube_url }}</p>
                    @elseif($slider->type === 'video' && $slider->video_path)
                        <p class="text-[9px] text-blue-400 font-bold mt-4 uppercase tracking-tighter truncate opacity-60">{{ basename($slider->video_path) }}</p>
                    @endif
                    @if($slider->destination_id)
                        <div class="mt-4 flex items-center gap-2">
                             <div class="w-2 h-2 rounded-full bg-tawa-gold"></div>
                             <span class="text-[10px] font-black text-tawa-gold uppercase tracking-widest">Linked to {{ $slider->destination->name }}</span>
                        </div>
                    @endif
                    <div class="mt-4 flex flex-wrap gap-3">
                        @if($slider->link)
                            <span class="px-3 py-1 bg-white/10 rounded-lg text-[9px] font-bold text-white/60 uppercase tracking-widest border border-white/10">Link 1: {{ $slider->link_text ?? 'Action' }}</span>
                        @endif
                        @if($slider->link_2)
                            <span class="px-3 py-1 bg-white/10 rounded-lg text-[9px] font-bold text-white/60 uppercase tracking-widest border border-white/10">Link 2: {{ $slider->link_2_text ?? 'Action' }}</span>
                        @endif
                    </div>
                </div>
                <div class="mt-10 flex items-center justify-between">
                    <div class="flex gap-2">
                        <button onclick="openEditSlider({{ json_encode($slider) }})" class="px-8 py-4 bg-white/5 text-white/60 font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-tawa-gold hover:text-tawa-green transition-all border border-white/10 shadow-xl">
                            Edit Slide
                        </button>
                        <form action="{{ route('admin.sliders.destroy', $slider) }}" method="POST" onsubmit="return confirm('Secure confirmation required: Purge visual asset?')">
                            @csrf @method('DELETE')
                            <button class="px-8 py-4 bg-red-500/10 text-red-400 font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-red-500 hover:text-white transition-all border border-red-500/20 shadow-xl shadow-red-500/5">
                                Purge Asset
                            </button>
                        </form>
                    </div>
                    <div class="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center opacity-40 group-hover:opacity-100 transition-all">
                        <span class="text-[10px] font-black text-white/20">ID#{{ $slider->id }}</span>
                    </div>
                </div>
            </div>
        </div>
        @empty
        <div class="py-32 bg-white/5 rounded-[2.5rem] border border-white/5 text-center shadow-2xl backdrop-blur-md">
            <div class="w-24 h-24 mx-auto rounded-full bg-white/5 flex items-center justify-center text-white/10 mb-8 border border-white/10 shadow-inner">
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            </div>
            <p class="font-black text-white/20 uppercase tracking-[0.3em] text-xs">Atmospheric data zero. Visual field empty.</p>
        </div>
        @endforelse
    </div>
</div>

{{-- EDIT MODAL --}}
<div id="edit-slider-modal" class="fixed inset-0 z-[100] hidden flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
    <div class="bg-[#121812] border border-white/10 rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl relative">
        <button onclick="closeModal('edit-slider-modal')" class="absolute top-8 right-8 text-white/40 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        <div class="p-12">
            <h3 class="text-3xl font-display font-black text-white uppercase tracking-tight mb-8">Refine Atmosphere Intelligence</h3>
            <form id="edit-slider-form" method="POST" enctype="multipart/form-data">
                @csrf @method('PUT')
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Primary Headline</label>
                            <input type="text" name="title" id="edit-slider-title" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Supportive Subtitle</label>
                            <input type="text" name="subtitle" id="edit-slider-subtitle" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                        </div>
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Linked Destination</label>
                            <select name="destination_id" id="edit-slider-destination" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold appearance-none">
                                <option value="" class="bg-[#1A2A1B]">-- Global Intro --</option>
                                @foreach($destinations as $d)
                                    <option value="{{ $d->id }}" class="bg-[#1A2A1B]">{{ $d->name }}</option>
                                @endforeach
                            </select>
                        </div>
                    </div>
                    <div class="space-y-6">
                        <div id="edit-youtube-container" class="hidden">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">YouTube URL</label>
                            <input type="url" name="youtube_url" id="edit-slider-youtube" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-red-500/10 transition-all font-bold">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Link 1 Text</label>
                                <input type="text" name="link_text" id="edit-slider-link-text" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Link 1 URL</label>
                                <input type="text" name="link" id="edit-slider-link" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                            </div>
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Link 2 Text</label>
                                <input type="text" name="link_2_text" id="edit-slider-link-2-text" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                            </div>
                            <div>
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5 px-1">Link 2 URL</label>
                                <input type="text" name="link_2" id="edit-slider-link-2" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold">
                            </div>
                        </div>
                        <div class="pt-4">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-4" id="edit-visual-label">Replace Visual (Optional)</label>
                            <input type="file" name="image_path" id="edit-image-input" class="w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white" accept="image/*">
                            <input type="file" name="video_path" id="edit-video-input-file" class="hidden w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white" accept="video/*">
                        </div>
                    </div>
                </div>
                <div class="mt-10 flex justify-end">
                    <button type="submit" class="bg-tawa-gold text-tawa-green font-black px-12 py-5 rounded-2xl shadow-2xl hover:bg-white transition-all uppercase tracking-[0.2em] text-xs">Update Asset Intelligence</button>
                </div>
            </form>
        </div>
    </div>
</div>

<script>
function openEditSlider(slider) {
    const modal = document.getElementById('edit-slider-modal');
    const form  = document.getElementById('edit-slider-form');
    form.action = `/admin/sliders/${slider.id}`;
    
    document.getElementById('edit-slider-title').value = slider.title || '';
    document.getElementById('edit-slider-subtitle').value = slider.subtitle || '';
    document.getElementById('edit-slider-destination').value = slider.destination_id || '';
    
    document.getElementById('edit-slider-link').value = slider.link || '';
    document.getElementById('edit-slider-link-text').value = slider.link_text || '';
    document.getElementById('edit-slider-link-2').value = slider.link_2 || '';
    document.getElementById('edit-slider-link-2-text').value = slider.link_2_text || '';
    
    const ytCont = document.getElementById('edit-youtube-container');
    const ytInput = document.getElementById('edit-slider-youtube');
    const imgInp = document.getElementById('edit-image-input');
    const vidInp = document.getElementById('edit-video-input-file');
    const visLab = document.getElementById('edit-visual-label');

    if (slider.type === 'youtube') {
        ytCont.classList.remove('hidden');
        ytInput.value = slider.youtube_url || '';
        imgInp.classList.remove('hidden');
        vidInp.classList.add('hidden');
        visLab.textContent = 'Replace Poster Image (Optional)';
    } else if (slider.type === 'video') {
        ytCont.classList.add('hidden');
        imgInp.classList.add('hidden');
        vidInp.classList.remove('hidden');
        visLab.textContent = 'Replace Video File (Optional)';
    } else {
        ytCont.classList.add('hidden');
        imgInp.classList.remove('hidden');
        vidInp.classList.add('hidden');
        visLab.textContent = 'Replace Photo (Optional)';
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
    document.body.style.overflow = '';
}

function switchType(type) {
    document.getElementById('typeInput').value = type;
    const imgField = document.getElementById('imageField');
    const vidField = document.getElementById('videoField');
    const ytField  = document.getElementById('youtubeField');
    
    const imgInput = document.getElementById('imageInput');
    const vidInput = document.getElementById('videoInput');
    const ytInput  = document.getElementById('youtubeInput');
    
    const btnImg   = document.getElementById('btn-image');
    const btnVid   = document.getElementById('btn-video');
    const btnYt    = document.getElementById('btn-youtube');

    // Reset all
    imgField.classList.add('hidden');
    vidField.classList.add('hidden');
    ytField.classList.add('hidden');
    imgInput.required = false;
    vidInput.required = false;
    ytInput.required  = false;

    // Standard Buttons Reset
    [btnImg, btnVid, btnYt].forEach(btn => {
        btn.classList.remove('bg-tawa-gold', 'text-tawa-green', 'bg-blue-600', 'bg-red-600', 'shadow-xl');
        btn.classList.add('text-white/40');
    });

    if (type === 'image') {
        imgField.classList.remove('hidden');
        imgInput.required = true;
        btnImg.classList.add('bg-tawa-gold', 'text-tawa-green', 'shadow-xl');
        btnImg.classList.remove('text-white/40');
    } else if (type === 'video') {
        vidField.classList.remove('hidden');
        vidInput.required = true;
        btnVid.classList.add('bg-blue-600', 'text-white', 'shadow-xl');
        btnVid.classList.remove('text-white/40');
    } else {
        ytField.classList.remove('hidden');
        ytInput.required = true;
        btnYt.classList.add('bg-red-600', 'text-white', 'shadow-xl');
        btnYt.classList.remove('text-white/40');
    }
}
</script>
@endsection
