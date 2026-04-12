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
                                <option value="{{ $z->slug }}" {{ old('zone_slug') === $z->slug ? 'selected' : '' }} class="bg-[#1A2A1B]">
                                    {{ $z->name }}
                                </option>
                            @endforeach
                        </select>
                    </div>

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
                            <input type="file" name="image" onchange="handlePreview(this)" class="absolute inset-0 opacity-0 cursor-pointer w-full h-full">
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
