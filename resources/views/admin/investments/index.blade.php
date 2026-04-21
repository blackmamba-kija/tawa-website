@extends('layouts.admin')

@section('header', 'Investment Opportunities')

@section('content')
<div class="animate-fade-up">
    <div class="flex items-center justify-between mb-8">
        <div>
            <h2 class="text-3xl font-black text-white uppercase tracking-tight">Investment Portfolios</h2>
            <p class="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mt-2">Manage strategic investment content and guides</p>
        </div>
        <a href="{{ route('admin.investments.create') }}" class="px-6 py-3 bg-tawa-gold text-tawa-green font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-xl shadow-gold/10">
            + New Investment Module
        </a>
    </div>

    @if(session('success'))
        <div class="mb-8 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-green-500 text-xs font-black uppercase tracking-widest">
            {{ session('success') }}
        </div>
    @endif

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        @foreach($pages as $page)
            <div class="bg-white/5 border border-white/5 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-tawa-gold/30 transition-all shadow-2xl">
                <div class="h-48 overflow-hidden relative">
                    @if($page->image)
                        <img src="/storage/{{ $page->image }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    @else
                        <div class="w-full h-full bg-black/40 flex items-center justify-center">
                            <span class="text-white/10 font-black text-[10px] uppercase tracking-widest">No Resource Hero</span>
                        </div>
                    @endif
                    <div class="absolute top-4 right-4">
                        <span class="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[8px] font-black uppercase tracking-widest text-white border border-white/10">
                            {{ $page->status }}
                        </span>
                    </div>
                </div>
                <div class="p-8">
                    <h3 class="text-xl font-display font-black text-white mb-2 group-hover:text-tawa-gold transition-colors">{{ $page->title }}</h3>
                    <p class="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-6">{{ $page->slug }}</p>
                    
                    <div class="flex items-center gap-3">
                        <a href="{{ route('admin.investments.edit', $page) }}" class="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white text-[9px] font-black uppercase tracking-widest rounded-xl border border-white/5 transition-all text-center">
                            Edit Content
                        </a>
                        <form action="{{ route('admin.investments.destroy', $page) }}" method="POST" class="inline">
                            @csrf
                            @method('DELETE')
                            <button type="submit" onclick="return confirm('Archive this strategic asset?')" class="w-11 h-11 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl border border-red-500/20 transition-all flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        @endforeach
    </div>
</div>
@endsection
