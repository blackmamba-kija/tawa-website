@extends('layouts.admin')

@section('header', 'Node Access Terminal')

@section('content')
<div class="mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white border border-gray-100 rounded-[2rem] shadow-xl shadow-gray-200/50 relative overflow-hidden">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-green/5 blur-3xl rounded-full"></div>
    <div class="relative z-10">
        <h2 class="text-3xl font-display font-black text-tawa-green tracking-tight">Assigned Operational Destinatons</h2>
        <p class="text-sm font-semibold text-gray-500 mt-1">Manage content assets for your assigned conservation units.</p>
    </div>
    <div class="flex items-center gap-3 relative z-10">
        <div class="px-5 py-3 bg-tawa-cream rounded-2xl border border-gray-100 flex items-center gap-3 shadow-sm">
            <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Access Level</span>
            <span class="text-xl font-display font-black text-tawa-green leading-none">Sub-Admin</span>
        </div>
    </div>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
    @forelse($destinations as $dest)
        <div class="dashboard-card group rounded-[2.5rem] bg-white border border-gray-100 overflow-hidden flex flex-col relative">
            <div class="h-64 relative bg-gray-100 overflow-hidden">
                @if($dest->image)
                    <img src="{{ $dest->image }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="{{ $dest->name }}">
                @endif
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                <div class="absolute top-6 right-6">
                    <span class="px-4 py-1.5 rounded-full bg-tawa-gold text-tawa-green text-[10px] font-black uppercase tracking-widest shadow-lg">
                        {{ $dest->category ?? 'Operational Unit' }}
                    </span>
                </div>
                
                <div class="absolute bottom-6 left-6 right-6">
                    <h3 class="text-2xl font-display font-black text-white leading-tight group-hover:text-tawa-gold transition-colors">{{ $dest->name }}</h3>
                    <p class="text-[10px] font-black text-white/60 uppercase tracking-widest mt-1 italic">Authorized Management Interface</p>
                </div>
            </div>
            
            <div class="p-8 flex-1 flex flex-col">
                <p class="text-sm font-medium text-gray-500 line-clamp-3 leading-relaxed mb-8">{{ $dest->description ?? 'Initial briefing pending.' }}</p>
                
                <div class="mt-auto grid grid-cols-1 gap-4">
                    <a href="{{ route('admin.destinations.edit', $dest) }}" class="flex items-center justify-center gap-3 px-8 py-5 bg-tawa-green text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-tawa-green-light transition-all shadow-xl shadow-tawa-green/10">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        Refine Content Asset
                    </a>
                </div>
            </div>
        </div>
    @empty
        <div class="col-span-full py-24 bg-white rounded-[3rem] border border-gray-100 flex flex-col items-center justify-center text-center shadow-xl shadow-gray-200/30">
            <div class="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center text-gray-200 mb-6 font-black italic text-4xl">!</div>
            <h4 class="text-xl font-display font-black text-gray-400 uppercase tracking-widest">Access Denied: 0 Nodes Found</h4>
            <p class="text-sm font-semibold text-gray-300 mt-2 max-w-xs mx-auto">Your account has not been mapped to any conservation units in the system architecture.</p>
        </div>
    @endforelse
</div>
@endsection
