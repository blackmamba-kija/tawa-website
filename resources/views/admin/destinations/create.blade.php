@extends('layouts.admin')

@section('header', 'Content Integration')

@section('content')
<div class="animate-fade-up mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white/5 border border-white/5 rounded-[2rem] shadow-2xl relative overflow-hidden backdrop-blur-md">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-gold/5 blur-3xl rounded-full"></div>
    <div class="relative z-10 flex items-center gap-6">
        <div class="w-16 h-16 rounded-3xl bg-tawa-gold/10 flex items-center justify-center text-tawa-gold border border-white/5 shadow-inner">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        </div>
        <div>
            <h2 class="text-3xl font-display font-black text-white tracking-tight">Integrate Unit</h2>
            <p class="text-sm font-semibold text-white/40 mt-1">Register a new conservation unit into the central management ecosystem.</p>
        </div>
    </div>
    <div class="flex items-center gap-3 relative z-10">
        <a href="{{ route('admin.destinations.index') }}" class="px-6 py-3 bg-white/5 text-white/60 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-white hover:text-tawa-green transition-all flex items-center gap-2 border border-white/10 shadow-xl">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Abort Activation
        </a>
    </div>
</div>

<form action="{{ route('admin.destinations.store') }}" method="POST" enctype="multipart/form-data">
    @csrf
    
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Form -->
        <div class="lg:col-span-2 space-y-8">
            <div class="bg-white/5 p-10 rounded-[2.5rem] shadow-2xl border border-white/5 backdrop-blur-md">
                <div class="flex flex-col md:grid md:grid-cols-2 gap-8">
                    <div class="md:col-span-2 border-b border-white/5 pb-4 mb-4">
                        <h3 class="text-lg font-display font-black text-white tracking-tight uppercase">Base Specification</h3>
                    </div>
                    
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Institutional Name</label>
                        <input type="text" name="name" value="{{ old('name') }}" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" required placeholder="e.g. Serengeti Plains">
                    </div>
                    
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Classification</label>
                        <input type="text" name="category" value="{{ old('category') }}" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. Game Reserve">
                    </div>

                    <div class="md:col-span-2">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Zone Assignment</label>
                        <select name="zone_slug" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner appearance-none cursor-pointer">
                            <option value="" class="bg-[#1A2A1B]">-- Independent or Unassigned --</option>
                            @foreach($zones as $z)
                                <option value="{{ $z->slug }}" {{ (old('zone_slug', request('zone')) === $z->slug) ? 'selected' : '' }} class="bg-[#1A2A1B]">
                                    {{ $z->name }}
                                </option>
                            @endforeach
                        </select>
                    </div>

                    <div class="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <label class="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/10 cursor-pointer group hover:bg-white/10 transition-all shadow-inner">
                            <div class="flex-1">
                                <p class="text-[10px] font-black text-white uppercase tracking-widest">Active Status</p>
                                <p class="text-[9px] text-white/30 font-bold uppercase tracking-widest mt-0.5">Enables public visibility.</p>
                            </div>
                            <div class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_active" value="1" checked class="sr-only peer">
                                <div class="w-10 h-5 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-tawa-green"></div>
                            </div>
                        </label>

                        <div class="bg-white/5 p-8 rounded-3xl border border-white/10 group transition-all">
                            <label class="flex items-start justify-between cursor-pointer mb-6">
                                <div class="flex-1">
                                    <p class="text-[10px] font-black text-white uppercase tracking-widest">Featured Area Status</p>
                                    <p class="text-[9px] text-white/30 font-bold uppercase tracking-widest mt-0.5 leading-relaxed">Surface this property on the Homepage global carousel.</p>
                                </div>
                                <div class="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" name="is_featured" value="1" class="sr-only peer">
                                    <div class="w-10 h-5 bg-white/10 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-tawa-gold"></div>
                                </div>
                            </label>

                            <div class="flex flex-col md:flex-row items-center gap-6 pt-6 border-t border-white/5">
                                <div class="w-full md:w-40 h-24 rounded-2xl bg-black/20 overflow-hidden border border-white/10 relative group/feat shadow-inner">
                                    <div id="create-feat-placeholder" class="w-full h-full flex items-center justify-center text-[10px] font-black text-white/5 uppercase tracking-tighter italic">UPLOAD</div>
                                    <img id="create-feat-preview" src="" class="w-full h-full object-cover hidden">
                                </div>
                                <div class="flex-1 w-full">
                                    <p class="text-[9px] font-black text-white/40 uppercase tracking-widest mb-3">Carousel Landscape Visual</p>
                                    <div class="flex items-center gap-3">
                                        <label class="flex-1 cursor-pointer">
                                            <input type="file" name="featured_image" onchange="previewCreateFeat(this)" class="hidden">
                                            <div class="w-full py-4 bg-white/5 hover:bg-white/10 rounded-xl border border-dashed border-white/20 flex items-center justify-center gap-2 text-[9px] font-black text-white/60 uppercase tracking-widest transition-all">
                                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                                Insert Carousel Image
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <script>
                            function previewCreateFeat(input) {
                                if (input.files && input.files[0]) {
                                    const reader = new FileReader();
                                    reader.onload = function(e) {
                                        const preview = document.getElementById('create-feat-preview');
                                        const placeholder = document.getElementById('create-feat-placeholder');
                                        preview.src = e.target.result;
                                        preview.classList.remove('hidden');
                                        if (placeholder) placeholder.classList.add('hidden');
                                    }
                                    reader.readAsDataURL(input.files[0]);
                                }
                            }
                        </script>
                    </div>

                    <div class="md:col-span-2 space-y-8">
                        <div>
                            <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Principal Attractions (Flora/Fauna/Geology)</label>
                            <div id="attractions-container" class="space-y-3">
                                <div class="flex gap-2">
                                    <input type="text" name="attractions[]" class="flex-1 bg-white/5 rounded-xl border border-white/10 px-6 py-3 text-sm font-bold text-white outline-none" placeholder="e.g. Migration Herd">
                                    <button type="button" onclick="this.parentElement.remove()" class="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                    </button>
                                </div>
                            </div>
                            <button type="button" onclick="addAttraction()" class="mt-4 px-6 py-2 bg-white/5 text-white/40 text-[10px] font-black uppercase rounded-xl hover:bg-tawa-gold hover:text-tawa-green transition-all border border-white/10">Add Asset Tag</button>
                        </div>

                        <div>
                            <div class="flex items-center justify-between mb-3">
                                <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest">Safari Modules & Tour Packages</label>
                                <button type="button" onclick="addTour()" class="px-4 py-1.5 bg-tawa-gold/20 text-tawa-gold text-[9px] font-black uppercase rounded-lg border border-tawa-gold/20 hover:bg-tawa-gold hover:text-tawa-green transition-all">Create New Package</button>
                            </div>
                            <div id="tours-container" class="space-y-4">
                                {{-- Initial empty tour --}}
                                <div class="bg-black/20 p-6 rounded-2xl border border-white/5 relative group">
                                    <button type="button" onclick="this.parentElement.remove()" class="absolute top-4 right-4 w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label class="block text-[9px] font-black text-white/20 uppercase mb-1">Package Title</label>
                                            <input type="text" name="tours[0][name]" class="w-full bg-white/5 rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-white outline-none">
                                        </div>
                                        <div class="flex items-end pb-2">
                                            <label class="flex items-center gap-3 cursor-pointer group/check">
                                                <input type="checkbox" name="tours[0][is_exclusive]" value="1" class="w-5 h-5 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                                <span class="text-[9px] font-black text-white/20 group-hover/check:text-tawa-gold uppercase tracking-widest transition-colors">Mark as VVIP Exclusive Collection</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <script>
                        let tourIndex = 1;
                        function addAttraction() {
                            const container = document.getElementById('attractions-container');
                            const div = document.createElement('div');
                            div.className = 'flex gap-2';
                            div.innerHTML = `
                                <input type="text" name="attractions[]" class="flex-1 bg-white/5 rounded-xl border border-white/10 px-6 py-3 text-sm font-bold text-white outline-none" placeholder="e.g. Rare Flora">
                                <button type="button" onclick="this.parentElement.remove()" class="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                </button>
                            `;
                            container.appendChild(div);
                        }
                        function addTour() {
                            const container = document.getElementById('tours-container');
                            const div = document.createElement('div');
                            div.className = 'bg-black/20 p-6 rounded-2xl border border-white/5 relative group';
                            div.innerHTML = `
                                <button type="button" onclick="this.parentElement.remove()" class="absolute top-4 right-4 w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label class="block text-[9px] font-black text-white/20 uppercase mb-1">Package Title</label>
                                        <input type="text" name="tours[${tourIndex}][name]" class="w-full bg-white/5 rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-white outline-none">
                                    </div>
                                    <div class="flex items-end pb-2">
                                        <label class="flex items-center gap-3 cursor-pointer group/check">
                                            <input type="checkbox" name="tours[${tourIndex}][is_exclusive]" value="1" class="w-5 h-5 rounded border-white/10 bg-white/5 text-tawa-gold focus:ring-tawa-gold/20">
                                            <span class="text-[9px] font-black text-white/20 group-hover/check:text-tawa-gold uppercase tracking-widest transition-colors">Mark as VVIP Exclusive Collection</span>
                                        </label>
                                    </div>
                                </div>
                            `;
                            container.appendChild(div);
                            tourIndex++;
                        }
                    </script>

                    <div class="md:col-span-2">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Brief Description</label>
                        <textarea name="description" rows="3" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner resize-none">{{ old('description') }}</textarea>
                    </div>
                    
                    <div class="md:col-span-2">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Comprehensive History & Content</label>
                        <textarea name="about_content" rows="8" class="w-full bg-white/5 rounded-2xl border border-white/10 px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner custom-scrollbar">{{ old('about_content') }}</textarea>
                    </div>
                </div>
            </div>
            
            <div class="flex items-center gap-6 bg-tawa-gold rounded-3xl p-10 shadow-2xl relative overflow-hidden group">
                <div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-white/20 transition-all"></div>
                <div class="relative z-10 flex-1">
                    <h4 class="text-xl font-display font-black text-tawa-green tracking-tight uppercase">Initiate Registration</h4>
                    <p class="text-sm font-medium text-tawa-green/60 leading-relaxed">System will validate metrics and seed the unit into the active registry.</p>
                </div>
                <div class="relative z-10">
                    <button type="submit" class="px-10 py-5 bg-tawa-green text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-[#1A2A1B] transition-all shadow-xl shadow-black/20 transform active:scale-95">Complete Integration</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-8">
            <div class="bg-white/5 p-8 rounded-[2.5rem] shadow-2xl border border-white/5 backdrop-blur-md">
                <div class="border-b border-white/5 pb-4 mb-6 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <h3 class="text-xs font-black text-white/30 tracking-[0.2em] uppercase">Metrics & Media</h3>
                </div>
                
                <div class="space-y-6">
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">Conservation Area Metric</label>
                        <input type="text" name="area" value="{{ old('area') }}" class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs font-black text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. 50,000 km²">
                    </div>

                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">Primary Highlight</label>
                        <input type="text" name="highlight" value="{{ old('highlight') }}" class="w-full bg-white/5 rounded-xl border border-white/10 px-5 py-3 text-xs font-black text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. Africa's Largest">
                    </div>

                    <div class="pt-6 border-t border-white/5">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-4">Hero Visual Asset</label>
                        <div class="relative h-48 rounded-2xl bg-white/5 overflow-hidden group/img border border-white/10 shadow-sm mb-4">
                            <div id="preview-container" class="w-full h-full flex items-center justify-center text-white/5 font-black italic">
                                UPLOAD IMAGE
                            </div>
                            <img id="image-preview" src="" class="absolute inset-0 w-full h-full object-cover hidden">
                            <input type="file" name="profile_image" onchange="handlePreview(this)" class="absolute inset-0 opacity-0 cursor-pointer w-full h-full">
                        </div>
                    </div>

                    <script>
                        function handlePreview(input) {
                            if (input.files && input.files[0]) {
                                const reader = new FileReader();
                                reader.onload = function(e) {
                                    document.getElementById('image-preview').src = e.target.result;
                                    document.getElementById('image-preview').classList.remove('hidden');
                                    document.getElementById('preview-container').classList.add('hidden');
                                }
                                reader.readAsDataURL(input.files[0]);
                            }
                        }
                    </script>

                    <div class="pt-6 border-t border-white/5">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-4">Initial Gallery Assets</label>
                        <input type="file" name="gallery_new[]" multiple class="w-full text-[10px] text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-[10px] file:font-black file:bg-white/5 file:text-white hover:file:bg-white/10" accept="image/*">
                    </div>
                </div>
            </div>

            <!-- Context Info -->
            <div class="bg-[#1A2A1B] p-8 rounded-[2.5rem] shadow-2xl border border-white/5 relative overflow-hidden group">
                <div class="absolute -bottom-8 -right-8 w-32 h-32 bg-white/5 rounded-full blur-xl group-hover:scale-110 transition-transform"></div>
                <h4 class="text-xs font-black text-tawa-gold uppercase tracking-widest mb-3 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Operation Insight
                </h4>
                <p class="text-[11px] font-bold text-white/30 leading-relaxed italic">The new property will be immediately available for assignment to commanders upon creation.</p>
            </div>
        </div>
    </div>
</form>
@endsection
