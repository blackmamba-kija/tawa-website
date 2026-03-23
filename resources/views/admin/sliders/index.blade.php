@extends('layouts.admin')

@section('header', 'Hero Sliders')

@section('content')
@if(session('success'))
<div class="mb-6 px-6 py-4 rounded-2xl bg-green-50 border border-green-200 text-green-700 font-bold text-sm">
    ✓ {{ session('success') }}
</div>
@endif

<div class="mb-8 flex flex-col md:flex-row items-center justify-between gap-4 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
    <div>
        <h2 class="text-2xl font-black text-tawa-green">Hero Sliders</h2>
        <p class="text-sm text-gray-500 mt-1">Add photo slides, local videos, or YouTube videos to play in the hero section.</p>
    </div>
    <div class="px-5 py-3 bg-tawa-cream rounded-xl border border-gray-200 text-center">
        <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Slides</span>
        <div class="text-2xl font-black {{ $sliders->count() >= 5 ? 'text-orange-500' : 'text-tawa-green' }}">
            {{ $sliders->count() }}
        </div>
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-5 gap-8">

    {{-- ─── ADD FORM ─── --}}
    <div class="lg:col-span-2">
        <div class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-6">
            <h3 class="text-lg font-black text-tawa-green mb-6">Add New Slide</h3>

            {{-- Type Toggle --}}
            <div class="flex rounded-xl overflow-hidden border border-gray-200 mb-6" id="typeToggle">
                <button type="button" onclick="switchType('image')"
                    id="btn-image"
                    class="flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all bg-tawa-green text-white">
                    📷 Photo
                </button>
                <button type="button" onclick="switchType('video')"
                    id="btn-video"
                    class="flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all bg-gray-50 text-gray-500 hover:bg-gray-100 border-x border-gray-200">
                    🎬 Video
                </button>
                <button type="button" onclick="switchType('youtube')"
                    id="btn-youtube"
                    class="flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all bg-gray-50 text-gray-500 hover:bg-gray-100">
                    ▶ YouTube
                </button>
            </div>

            <form action="{{ route('admin.sliders.store') }}" method="POST" enctype="multipart/form-data" class="space-y-5">
                @csrf
                <input type="hidden" name="type" id="typeInput" value="image">

                <div>
                    <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Title (Optional)</label>
                    <input type="text" name="title" class="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-tawa-gold/30 focus:border-tawa-gold outline-none" placeholder="e.g. Explore Serengeti">
                </div>

                <div>
                    <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Subtitle (Optional)</label>
                    <input type="text" name="subtitle" class="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-tawa-gold/30 focus:border-tawa-gold outline-none" placeholder="e.g. Wildlife awaits">
                </div>

                {{-- Image Upload --}}
                <div id="imageField">
                    <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Photo (Max 10MB)</label>
                    <label class="relative group flex flex-col items-center justify-center h-40 rounded-xl bg-gray-50 border-2 border-dashed border-gray-200 hover:border-tawa-gold hover:bg-tawa-gold/5 cursor-pointer transition-all">
                        <svg class="w-10 h-10 text-gray-300 group-hover:text-tawa-gold transition-colors mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span class="text-[10px] font-black text-gray-400 group-hover:text-tawa-gold uppercase tracking-widest" id="uploadLabel">Click to select photo</span>
                        <input type="file" name="image_path" id="imageInput" accept="image/*" class="absolute inset-0 opacity-0 cursor-pointer"
                            onchange="document.getElementById('uploadLabel').textContent = this.files[0]?.name ?? 'Click to select photo'">
                    </label>
                </div>

                {{-- Video Upload --}}
                <div id="videoField" class="hidden">
                    <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Video (Max 100MB)</label>
                    <label class="relative group flex flex-col items-center justify-center h-40 rounded-xl bg-gray-50 border-2 border-dashed border-gray-200 hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all">
                        <svg class="w-10 h-10 text-gray-300 group-hover:text-blue-500 transition-colors mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <span class="text-[10px] font-black text-gray-400 group-hover:text-blue-500 uppercase tracking-widest" id="uploadVideoLabel">Click to select video</span>
                        <input type="file" name="video_path" id="videoInput" accept="video/mp4,video/webm,video/quicktime,video/x-msvideo" class="absolute inset-0 opacity-0 cursor-pointer"
                            onchange="document.getElementById('uploadVideoLabel').textContent = this.files[0]?.name ?? 'Click to select video'">
                    </label>
                </div>

                {{-- YouTube URL --}}
                <div id="youtubeField" class="hidden">
                    <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">YouTube URL</label>
                    <input type="url" name="youtube_url" id="youtubeInput"
                        class="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-red-200 focus:border-red-400 outline-none"
                        placeholder="https://www.youtube.com/watch?v=...">
                    <p class="text-[10px] text-gray-400 mt-2 font-medium">Paste any YouTube video or shorts link. It will autoplay muted in the background.</p>
                </div>

                <button type="submit" class="w-full py-4 bg-tawa-green text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-tawa-green-light transition-all shadow-md mt-2">
                    Add Slide
                </button>
            </form>
        </div>
    </div>

    {{-- ─── EXISTING SLIDERS ─── --}}
    <div class="lg:col-span-3 space-y-6">
        @forelse($sliders as $slider)
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row group">

            {{-- Preview --}}
            <div class="w-full md:w-2/5 h-52 md:h-auto relative bg-gray-100 overflow-hidden">
                @if($slider->type === 'youtube' && $slider->youtube_url)
                    {{-- YouTube thumbnail from video ID --}}
                    @php
                        preg_match('/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/', $slider->youtube_url, $m);
                        $ytId = $m[1] ?? null;
                    @endphp
                    @if($ytId)
                        <img src="https://img.youtube.com/vi/{{ $ytId }}/hqdefault.jpg" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                        <div class="absolute inset-0 bg-black/30 flex items-center justify-center">
                            <div class="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-xl">
                                <svg class="w-5 h-5 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                            </div>
                        </div>
                    @endif
                @elseif($slider->type === 'video' && $slider->video_path)
                    <video class="w-full h-full object-cover" muted>
                        <source src="{{ $slider->video_path }}" type="video/mp4">
                    </video>
                    <div class="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div class="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center shadow-xl">
                            <svg class="w-5 h-5 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        </div>
                    </div>
                @else
                    <img src="{{ $slider->image_path }}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                @endif

                <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest
                    {{ $slider->type === 'youtube' ? 'bg-red-600 text-white' : ($slider->type === 'video' ? 'bg-blue-500 text-white' : 'bg-tawa-green text-white') }}">
                    @if($slider->type === 'youtube') ▶ YouTube
                    @elseif($slider->type === 'video') 🎬 Video
                    @else 📷 Photo
                    @endif
                </span>
            </div>

            {{-- Info + Actions --}}
            <div class="w-full md:w-3/5 p-6 flex flex-col justify-between">
                <div>
                    <h4 class="text-lg font-black text-tawa-green line-clamp-1">{{ $slider->title ?? 'Untitled Slide' }}</h4>
                    <p class="text-xs text-gray-400 font-medium mt-1 line-clamp-2">{{ $slider->subtitle ?? 'No subtitle provided.' }}</p>
                    @if($slider->type === 'youtube' && $slider->youtube_url)
                        <a href="{{ $slider->youtube_url }}" target="_blank" class="text-[10px] text-red-500 font-bold mt-2 block truncate hover:underline">{{ $slider->youtube_url }}</a>
                    @elseif($slider->type === 'video' && $slider->video_path)
                        <a href="{{ $slider->video_path }}" target="_blank" class="text-[10px] text-blue-500 font-bold mt-2 block truncate hover:underline">{{ basename($slider->video_path) }}</a>
                    @endif
                </div>
                <div class="mt-4">
                    <form action="{{ route('admin.sliders.destroy', $slider) }}" method="POST" onsubmit="return confirm('Remove this slide?')">
                        @csrf @method('DELETE')
                        <button class="px-5 py-2.5 bg-red-50 text-red-600 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-red-500 hover:text-white transition-all border border-red-100">
                            Remove Slide
                        </button>
                    </form>
                </div>
            </div>
        </div>
        @empty
        <div class="py-20 bg-white rounded-2xl border border-gray-100 text-center shadow-sm">
            <div class="w-16 h-16 mx-auto rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            </div>
            <p class="font-black text-gray-400">No slides yet. Add a photo or YouTube video above.</p>
        </div>
        @endforelse
    </div>
</div>

<script>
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

    // Reset all inputs & buttons
    imgField.classList.add('hidden');
    vidField.classList.add('hidden');
    ytField.classList.add('hidden');
    imgInput.required = false;
    vidInput.required = false;
    ytInput.required  = false;

    btnImg.className = "flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all bg-gray-50 text-gray-500 hover:bg-gray-100";
    btnVid.className = "flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all bg-gray-50 text-gray-500 hover:bg-gray-100 border-x border-gray-200";
    btnYt.className  = "flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all bg-gray-50 text-gray-500 hover:bg-gray-100";

    if (type === 'image') {
        imgField.classList.remove('hidden');
        imgInput.required = true;
        btnImg.className = "flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all bg-tawa-green text-white";
    } else if (type === 'video') {
        vidField.classList.remove('hidden');
        vidInput.required = true;
        btnVid.className = "flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all bg-blue-500 text-white border-x border-blue-600";
    } else {
        ytField.classList.remove('hidden');
        ytInput.required = true;
        btnYt.className = "flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all bg-red-600 text-white";
    }
}
</script>
@endsection
