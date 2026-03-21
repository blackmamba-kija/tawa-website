@extends('layouts.admin')

@section('header', 'System Overview')

@section('content')
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
    <div class="dashboard-card p-6 rounded-3xl relative overflow-hidden group">
        <div class="absolute top-0 right-0 w-24 h-24 bg-tawa-green/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-tawa-green/10 transition-all"></div>
        <div class="flex items-center gap-4 mb-4">
            <div class="w-10 h-10 rounded-xl bg-tawa-green/10 flex items-center justify-center text-tawa-green">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            </div>
            <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Live Destinations</h3>
        </div>
        <p class="text-4xl font-display font-black text-tawa-green">{{ $stats['destinations'] }}</p>
        <p class="text-xs font-bold text-gray-400 mt-2 flex items-center gap-1">
            <span class="text-green-500">Active</span> 100% Availability
        </p>
    </div>

    <div class="dashboard-card p-6 rounded-3xl relative overflow-hidden group">
        <div class="absolute top-0 right-0 w-24 h-24 bg-tawa-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-tawa-gold/10 transition-all"></div>
        <div class="flex items-center gap-4 mb-4">
            <div class="w-10 h-10 rounded-xl bg-tawa-gold/10 flex items-center justify-center text-tawa-gold">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h12M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            </div>
            <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Public Documents</h3>
        </div>
        <p class="text-4xl font-display font-black text-tawa-green">{{ $stats['publications'] }}</p>
        <p class="text-xs font-bold text-gray-400 mt-2 flex items-center gap-1">
            Resource Library
        </p>
    </div>

    <div class="dashboard-card p-6 rounded-3xl relative overflow-hidden group">
        <div class="absolute top-0 right-0 w-24 h-24 bg-tawa-green/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-tawa-green/10 transition-all"></div>
        <div class="flex items-center gap-4 mb-4">
            <div class="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            </div>
            <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Media Assets</h3>
        </div>
        <p class="text-4xl font-display font-black text-tawa-green">{{ $stats['media'] }}</p>
        <p class="text-xs font-bold text-gray-400 mt-2 flex items-center gap-1">
            Media Centre
        </p>
    </div>

    <div class="dashboard-card p-6 rounded-3xl relative overflow-hidden group">
        <div class="absolute top-0 right-0 w-24 h-24 bg-tawa-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-tawa-gold/10 transition-all"></div>
        <div class="flex items-center gap-4 mb-4">
            <div class="w-10 h-10 rounded-xl bg-tawa-green/10 flex items-center justify-center text-tawa-green">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 01-12 0v1zm0 0h6v-1a6 6 0 0112 0v1z" />
                </svg>
            </div>
            <h3 class="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Managed Users</h3>
        </div>
        <p class="text-4xl font-display font-black text-tawa-green">{{ $stats['users'] }}</p>
        <p class="text-xs font-bold text-gray-400 mt-2 flex items-center gap-1">
            System Accounts
        </p>
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <div class="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden">
        <div class="px-8 py-6 border-b border-gray-50 flex items-center justify-between">
            <h4 class="font-display font-black text-tawa-green tracking-tight">Recent Destinations</h4>
            <a href="{{ route('admin.destinations.index') }}" class="text-[10px] font-black text-tawa-gold uppercase tracking-widest hover:text-tawa-gold-light transition-all">Browse All &rarr;</a>
        </div>
        <div class="divide-y divide-gray-50">
            @forelse($recent_destinations as $dest)
                <div class="px-8 py-4 flex items-center justify-between hover:bg-tawa-cream/50 transition-colors group">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-xl bg-gray-100 overflow-hidden border border-gray-100">
                            @if($dest->image)
                                <img src="{{ $dest->image }}" class="w-full h-full object-cover group-hover:scale-110 transition-all duration-500">
                            @endif
                        </div>
                        <div>
                            <p class="font-bold text-gray-900 group-hover:text-tawa-green transition-colors">{{ $dest->name }}</p>
                            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ $dest->category }}</p>
                        </div>
                    </div>
                    <a href="{{ route('admin.destinations.edit', $dest) }}" class="w-8 h-8 rounded-lg border border-gray-100 flex items-center justify-center text-gray-400 hover:text-tawa-green hover:border-tawa-green/30 hover:bg-white transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </a>
                </div>
            @empty
                <div class="px-8 py-10 text-center">
                    <p class="text-sm font-bold text-gray-400">Inventory scan complete. 0 destinations in list.</p>
                </div>
            @endforelse
        </div>
    </div>

    <div class="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden">
        <div class="px-8 py-6 border-b border-gray-50 flex items-center justify-between">
            <h4 class="font-display font-black text-tawa-green tracking-tight">Latest Publications</h4>
            <a href="{{ route('admin.publications.index') }}" class="text-[10px] font-black text-tawa-gold uppercase tracking-widest hover:text-tawa-gold-light transition-all">Manage Docs &rarr;</a>
        </div>
        <div class="divide-y divide-gray-50">
            @forelse($recent_publications as $pub)
                <div class="px-8 py-4 flex items-center justify-between hover:bg-tawa-cream/50 transition-colors group">
                    <div class="flex items-center gap-4">
                        <div class="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <p class="font-bold text-gray-900 group-hover:text-tawa-green transition-colors line-clamp-1">{{ $pub->title }}</p>
                            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{{ $pub->category }} • {{ $pub->file_size }}</p>
                        </div>
                    </div>
                    <span class="text-[10px] font-black text-gray-300 uppercase tracking-widest">{{ $pub->year }}</span>
                </div>
            @empty
                <div class="px-8 py-10 text-center">
                    <p class="text-sm font-bold text-gray-400">Library scan complete. 0 documents curated.</p>
                </div>
            @endforelse
        </div>
    </div>
</div>

<!-- System Status -->
<div class="mt-8 bg-tawa-green rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative shadow-2xl">
    <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
    <div class="flex items-center gap-6 relative z-10">
        <div class="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-tawa-gold">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        </div>
        <div>
            <h4 class="font-display font-black text-white text-xl tracking-tight">Central Environment Status: Optimal</h4>
            <p class="text-sm font-semibold text-white/60">CMS Core Version 2.4.1 • End-to-end encryption active</p>
        </div>
    </div>
    <div class="relative z-10">
        <button class="px-8 py-3 bg-tawa-gold text-tawa-green font-black uppercase text-xs tracking-widest rounded-full hover:bg-tawa-gold-light transition-all shadow-xl shadow-black/20">System Audit</button>
    </div>
</div>
@endsection
