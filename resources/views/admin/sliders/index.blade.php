@extends('layouts.admin')

@section('header', 'Visual Management')

@section('content')
<div class="mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white border border-gray-100 rounded-[2rem] shadow-xl shadow-gray-200/50 relative overflow-hidden">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-green/5 blur-3xl rounded-full"></div>
    <div class="relative z-10">
        <h2 class="text-3xl font-display font-black text-tawa-green tracking-tight">Home Page Showcase Sliders</h2>
        <p class="text-sm font-semibold text-gray-500 mt-1">Configure the top 3 hero visuals for the public portal.</p>
    </div>
    <div class="flex items-center gap-3 relative z-10">
        <div class="px-5 py-3 bg-tawa-cream rounded-2xl border border-gray-100 flex items-center gap-3 shadow-sm">
            <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Capacity Status</span>
            <span class="text-xl font-display font-black {{ $sliders->count() >= 3 ? 'text-orange-500' : 'text-tawa-green' }} leading-none">{{ $sliders->count() }}/3</span>
        </div>
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
    <!-- Configuration Panel -->
    <div class="lg:col-span-1">
        <div class="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 sticky top-10 overflow-hidden relative">
            <div class="absolute top-0 left-0 w-full h-2 bg-tawa-gold"></div>
            <h3 class="text-xl font-display font-black text-tawa-green tracking-tight mb-8">Register Visual Asset</h3>
            
            <form action="{{ route('admin.sliders.store') }}" method="POST" enctype="multipart/form-data" class="space-y-6">
                @csrf
                <div>
                    <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Primary Engagement Title</label>
                    <input type="text" name="title" class="w-full bg-tawa-cream/50 rounded-2xl border border-gray-200 px-6 py-4 text-sm font-bold text-gray-800 focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. Explore Serengeti">
                </div>
                
                <div>
                    <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Sub-heading (Brief)</label>
                    <input type="text" name="subtitle" class="w-full bg-tawa-cream/50 rounded-2xl border border-gray-200 px-6 py-4 text-sm font-bold text-gray-800 focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. Discovery awaits in the wild">
                </div>

                <div>
                    <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Vanguard Visual Resource (5:3 Ratio)</label>
                    <div class="relative group/upload h-48 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 hover:border-tawa-gold hover:bg-tawa-gold/5 flex flex-col items-center justify-center transition-all cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-gray-300 group-hover/upload:text-tawa-gold transition-colors mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <span class="text-[10px] font-black text-gray-400 group-hover/upload:text-tawa-gold-light uppercase tracking-widest">Select Visual Asset</span>
                        <input type="file" name="image_path" required class="absolute inset-0 opacity-0 cursor-pointer">
                    </div>
                </div>

                <div class="pt-6">
                    <button type="submit" class="w-full px-8 py-5 bg-tawa-green text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-tawa-green-light transition-all shadow-xl shadow-tawa-green/10 flex items-center justify-center gap-2">
                        Upload Asset
                    </button>
                    <p class="text-[9px] font-bold text-gray-400 text-center mt-4">System capacity limited to 3 active sliders for optimization.</p>
                </div>
            </form>
        </div>
    </div>

    <!-- Active Sliders Display -->
    <div class="lg:col-span-2">
        <div class="grid grid-cols-1 gap-10">
            @forelse($sliders as $slider)
                <div class="dashboard-card group rounded-[3rem] bg-white border border-gray-100 overflow-hidden shadow-2xl relative">
                    <div class="flex flex-col md:flex-row h-full">
                        <div class="w-full md:w-2/5 h-64 md:h-auto overflow-hidden relative bg-gray-100">
                            <img src="{{ $slider->image_path }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000">
                            <div class="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                            <div class="absolute top-6 left-6 flex items-center gap-2">
                                <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                <span class="text-[10px] font-black text-white uppercase tracking-widest">Live Visual</span>
                            </div>
                        </div>
                        
                        <div class="w-full md:w-3/5 p-10 flex flex-col justify-center relative overflow-hidden bg-white">
                            <div class="absolute top-0 right-0 w-32 h-32 bg-tawa-gold/5 blur-2xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-tawa-gold/10 transition-all"></div>
                            
                            <h4 class="text-2xl font-display font-black text-tawa-green tracking-tight line-clamp-1 mb-2">{{ $slider->title ?? 'Untitled Asset' }}</h4>
                            <p class="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-8">{{ $slider->subtitle ?? 'No context briefing provided.' }}</p>
                            
                            <div class="flex items-center gap-6 mt-auto">
                                <form action="{{ route('admin.sliders.destroy', $slider) }}" method="POST" onsubmit="return confirm('Initiate asset decommissioning?');" class="flex-1">
                                    @csrf @method('DELETE')
                                    <button class="w-full flex items-center justify-center gap-3 px-8 py-4 bg-red-50 text-red-600 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                        Decommission Asset
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            @empty
                <div class="py-24 bg-white rounded-[3rem] border border-gray-100 flex flex-col items-center justify-center text-center shadow-xl shadow-gray-200/30">
                    <div class="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center text-gray-200 mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <h4 class="text-xl font-display font-black text-gray-400">Visual Feed: Empty</h4>
                    <p class="text-sm font-semibold text-gray-300 mt-1 max-w-xs">No hero visual assets have been uploaded to the central showcase.</p>
                </div>
            @endforelse
        </div>
    </div>
</div>
@endsection
