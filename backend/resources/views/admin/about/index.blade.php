@extends('layouts.admin')

@section('header', 'Homepage Intelligence Section')

@section('content')
<div class="animate-fade-up">
    <!-- Header Summary Card -->
    <div class="bg-white/5 p-8 rounded-[2rem] border border-white/5 shadow-2xl backdrop-blur-md mb-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
                <h2 class="text-2xl font-display font-black text-white uppercase tracking-tight mb-2">Institutional Narrative</h2>
                <p class="text-xs text-white/40 font-bold uppercase tracking-widest leading-relaxed">System parameters for the homepage "About" section and media grid.</p>
            </div>
            <div class="flex items-center gap-4">
                <div class="px-4 py-2 bg-tawa-gold/10 border border-tawa-gold/20 rounded-xl">
                    <span class="text-[10px] font-black text-tawa-gold uppercase tracking-widest">Target: Homepage</span>
                </div>
            </div>
        </div>
    </div>

    <form action="{{ route('admin.about.update') }}" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Textual Config -->
            <div class="lg:col-span-2 space-y-8">
                <div class="bg-white/5 p-8 rounded-[2rem] border border-white/5 shadow-2xl backdrop-blur-md">
                    <h3 class="text-sm font-black text-white uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                        <span class="w-8 h-8 rounded-lg bg-tawa-gold/10 flex items-center justify-center text-tawa-gold">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </span>
                        Narrative Configuration
                    </h3>
                    
                    <div class="space-y-8">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Institutional Headline</label>
                            <input type="text" name="title" value="{{ old('title', $about->title ?? "Guardians of Tanzania's Wild Legacy") }}" class="w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-bold text-lg">
                        </div>

                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3 px-1">Mission Statement / Core Message</label>
                            <textarea name="content" rows="6" class="rich-editor w-full bg-white/5 rounded-2xl border-white/10 px-6 py-4 border text-white outline-none focus:ring-4 focus:ring-tawa-gold/10 transition-all font-medium leading-relaxed custom-scrollbar">{{ old('content', $about->content ?? "The Tanzania Wildlife Management Authority (TAWA) is entrusted with the management and conservation of wildlife resources outside national parks. We oversee game reserves, game controlled areas, and wildlife management areas — protecting one of Africa's greatest natural treasures.") }}</textarea>
                        </div>
                    </div>
                </div>

                <!-- Media Array Config -->
                <div class="bg-white/5 p-8 rounded-[2rem] border border-white/5 shadow-2xl backdrop-blur-md">
                    <h3 class="text-sm font-black text-white uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                        <span class="w-8 h-8 rounded-lg bg-tawa-gold/10 flex items-center justify-center text-tawa-gold">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        </span>
                        Primary Media Array (Slider)
                    </h3>

                    <div class="space-y-6">
                        @if($about->image_1_slider && count($about->image_1_slider) > 0)
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                @foreach($about->image_1_slider as $index => $img)
                                    <div class="relative group aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                                        <img src="{{ $img }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                                        <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center backdrop-blur-[2px] transition-all">
                                            <span class="text-[9px] font-black text-white uppercase tracking-widest">Frame {{ $index + 1 }}</span>
                                        </div>
                                    </div>
                                @endforeach
                            </div>
                        @elseif($about->image_1)
                            <div class="mb-6 aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl max-w-md">
                                <img src="{{ $about->image_1 }}" class="w-full h-full object-cover">
                            </div>
                        @endif

                        <div class="bg-black/20 p-6 rounded-2xl border border-white/5 border-dashed">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-4 px-1">Ingest New Cluster Media</label>
                            <input type="file" name="image_1_slider[]" multiple class="w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-6 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-tawa-gold file:text-tawa-green hover:file:bg-white transition-all cursor-pointer">
                            <p class="text-[9px] text-tawa-gold/40 font-bold mt-4 italic">Select multiple assets to initialize the primary slider cluster. This replaces existing cluster data.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Sidemedia Config -->
            <div class="space-y-8">
                <div class="bg-white/5 p-8 rounded-[2rem] border border-white/5 shadow-2xl backdrop-blur-md">
                    <h3 class="text-sm font-black text-white uppercase tracking-[0.2em] mb-8">Secondary Assets</h3>
                    
                    <div class="space-y-10">
                        <!-- Image 2 -->
                        <div class="space-y-4">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest px-1">Asset 2: Field Ops / Wildlife</label>
                            @if($about->image_2)
                            <div class="aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl mb-4 group">
                                <img src="{{ $about->image_2 }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                            </div>
                            @endif
                            <input type="file" name="image_2" class="w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white hover:file:bg-white/10 transition-all cursor-pointer">
                        </div>

                        <!-- Image 3 -->
                        <div class="space-y-4">
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest px-1">Asset 3: Landscape / Wilderness</label>
                            @if($about->image_3)
                            <div class="aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl mb-4 group">
                                <img src="{{ $about->image_3 }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                            </div>
                            @endif
                            <input type="file" name="image_3" class="w-full text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white hover:file:bg-white/10 transition-all cursor-pointer">
                        </div>
                    </div>
                </div>

                <!-- Submit Terminal -->
                <div class="bg-tawa-gold p-8 rounded-[2rem] shadow-2xl shadow-tawa-gold/10 group">
                    <button type="submit" class="w-full flex flex-col items-center justify-center gap-4 text-tawa-green active:scale-95 transition-all">
                        <span class="w-16 h-16 rounded-2xl bg-tawa-green/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
                        </span>
                        <span class="font-display font-black text-lg uppercase tracking-widest">Deploy Changes</span>
                        <span class="text-[9px] font-black uppercase opacity-60 tracking-[0.3em]">Commit to Live Server</span>
                    </button>
                </div>
            </div>
        </div>
    </form>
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
    height: 300,
    promotion: false,
    branding: false,
    setup: function (editor) {
        editor.on('change', function () {
            tinymce.triggerSave();
        });
    }
});
</script>
@endpush
@endsection
