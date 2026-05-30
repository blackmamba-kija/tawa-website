@extends('layouts.admin')
@section('header', 'Comments & Testimonials')

@section('content')
<div class="animate-fade-up space-y-10">

    {{-- Header --}}
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
            <h2 class="text-3xl font-black text-white uppercase tracking-tight">Comments &amp; <span class="text-tawa-gold">Testimonials</span></h2>
            <p class="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mt-2">Review, approve, and manage visitor feedback</p>
        </div>
        <div class="flex items-center gap-4">
            @php $pendingCount = $testimonials->getCollection()->where('status','pending')->count(); $publishedCount = $testimonials->getCollection()->where('status','published')->count(); @endphp
            <div class="px-5 py-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-center">
                <p class="text-2xl font-black text-amber-400">{{ $pendingCount }}</p>
                <p class="text-[9px] text-amber-400/70 font-black uppercase tracking-widest">Pending</p>
            </div>
            <div class="px-5 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center">
                <p class="text-2xl font-black text-emerald-400">{{ $publishedCount }}</p>
                <p class="text-[9px] text-emerald-400/70 font-black uppercase tracking-widest">Published</p>
            </div>
            <div class="px-5 py-3 bg-white/5 border border-white/10 rounded-2xl text-center">
                <p class="text-2xl font-black text-white">{{ $testimonials->total() }}</p>
                <p class="text-[9px] text-white/30 font-black uppercase tracking-widest">Total</p>
            </div>
        </div>
    </div>

    @if(session('success'))
        <div class="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 text-xs font-black uppercase tracking-widest">
            ✓ {{ session('success') }}
        </div>
    @endif

    {{-- Pending Approvals --}}
    @php $pendingItems = $testimonials->getCollection()->where('status','pending'); @endphp
    @if($pendingItems->count() > 0)
    <div>
        <h3 class="text-[10px] font-black uppercase tracking-[0.3em] text-amber-400 mb-6 flex items-center gap-2">
            <span class="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
            Awaiting Approval ({{ $pendingItems->count() }})
        </h3>
        <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            @foreach($pendingItems as $test)
            <div class="bg-amber-500/5 border border-amber-500/20 rounded-[2rem] p-6 relative group hover:border-amber-500/40 transition-all">
                <div class="flex items-start justify-between mb-5">
                    <div class="flex items-center gap-3">
                        <div class="w-11 h-11 rounded-[1rem] bg-amber-500/10 flex items-center justify-center text-amber-400 font-black text-lg">
                            {{ strtoupper(substr($test->name, 0, 1)) }}
                        </div>
                        <div>
                            <p class="font-black text-white text-sm uppercase tracking-tight">{{ $test->name }}</p>
                            <p class="text-[9px] text-white/40 font-black uppercase tracking-widest">{{ $test->country ?? 'Unknown' }}</p>
                        </div>
                    </div>
                    <span class="px-3 py-1 bg-amber-500/10 text-amber-400 text-[8px] font-black uppercase tracking-widest rounded-full">Pending</span>
                </div>

                <div class="flex gap-1 mb-4">
                    @for($i=0; $i<5; $i++)
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 {{ $i < $test->rating ? 'text-yellow-400 fill-current' : 'text-white/10' }}" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    @endfor
                </div>

                <blockquote class="text-white/70 text-sm leading-relaxed italic mb-6 line-clamp-3">"{{ $test->content }}"</blockquote>

                <div class="flex items-center gap-2 pt-4 border-t border-white/5">
                    <form action="{{ route('admin.media-centre.testimonials.approve', $test->id) }}" method="POST" class="flex-1">
                        @csrf
                        <button type="submit" class="w-full py-2.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 font-black text-[10px] uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                            Approve & Publish
                        </button>
                    </form>
                    <form action="{{ route('admin.media-centre.testimonials.destroy', $test->id) }}" method="POST" onsubmit="return confirm('Delete permanently?')">
                        @csrf @method('DELETE')
                        <button type="submit" class="p-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                    </form>
                </div>
                <p class="text-[8px] text-white/20 mt-3 text-right font-bold tracking-widest">{{ $test->created_at->format('M d, Y · H:i') }}</p>
            </div>
            @endforeach
        </div>
    </div>
    @endif

    {{-- Published Comments --}}
    @php $publishedItems = $testimonials->getCollection()->where('status','published'); @endphp
    @if($publishedItems->count() > 0)
    <div>
        <h3 class="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-6 flex items-center gap-2">
            <span class="w-2 h-2 bg-emerald-400 rounded-full"></span>
            Live on Website ({{ $publishedItems->count() }})
        </h3>
        <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            @foreach($publishedItems as $test)
            <div class="bg-white/[0.02] border border-white/5 rounded-[2rem] p-6 relative group hover:border-tawa-gold/20 transition-all hover:shadow-xl">
                <div class="flex items-start justify-between mb-5">
                    <div class="flex items-center gap-3">
                        <div class="w-11 h-11 rounded-[1rem] bg-tawa-gold/10 flex items-center justify-center text-tawa-gold font-black text-lg">
                            {{ strtoupper(substr($test->name, 0, 1)) }}
                        </div>
                        <div>
                            <p class="font-black text-white text-sm uppercase tracking-tight">{{ $test->name }}</p>
                            <p class="text-[9px] text-white/40 font-black uppercase tracking-widest">{{ $test->country ?? 'Explorer' }}</p>
                        </div>
                    </div>
                    <span class="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[8px] font-black uppercase tracking-widest rounded-full">Live</span>
                </div>

                <div class="flex gap-1 mb-4">
                    @for($i=0; $i<5; $i++)
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 {{ $i < $test->rating ? 'text-tawa-gold fill-current' : 'text-white/10' }}" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    @endfor
                </div>

                <blockquote class="text-white/60 text-sm leading-relaxed italic mb-6 line-clamp-3">"{{ $test->content }}"</blockquote>

                <div class="flex items-center justify-between pt-4 border-t border-white/5">
                    <p class="text-[8px] text-white/20 font-bold tracking-widest">{{ $test->created_at->format('M d, Y') }}</p>
                    <form action="{{ route('admin.media-centre.testimonials.destroy', $test->id) }}" method="POST" onsubmit="return confirm('Remove from website?')">
                        @csrf @method('DELETE')
                        <button type="submit" class="p-2 bg-red-500/5 hover:bg-red-500/15 text-red-400/60 hover:text-red-400 rounded-xl transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                    </form>
                </div>
            </div>
            @endforeach
        </div>
    </div>
    @endif

    @if($testimonials->getCollection()->count() === 0)
    <div class="text-center py-32 bg-white/[0.02] rounded-[3rem] border border-dashed border-white/10">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16 text-white/10 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
        <p class="text-white/30 font-black uppercase tracking-widest text-sm">No visitor comments yet</p>
        <p class="text-white/20 text-xs mt-2">When visitors leave comments on the site, they'll appear here for review.</p>
    </div>
    @endif

    {{-- Pagination --}}
    <div class="mt-6">
        {{ $testimonials->links() }}
    </div>

</div>
@endsection
