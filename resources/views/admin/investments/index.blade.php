@extends('layouts.admin')

@section('header', 'Investment Management')

@section('content')
<div class="animate-fade-up">
    <div class="flex items-center justify-between mb-10">
        <div>
            <h2 class="text-3xl font-black text-white uppercase tracking-tight">Investment Portal</h2>
            <p class="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mt-2">Manage all 5 investment sections that appear on the frontend</p>
        </div>
        {{-- Add custom section --}}
        <a href="{{ route('admin.investments.create') }}" class="px-6 py-3 bg-white/5 border border-white/10 text-white/60 hover:text-tawa-gold hover:border-tawa-gold/40 font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl transition-all">
            + New TAWA Investment Project
        </a>
    </div>

    @if(session('success'))
        <div class="mb-8 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-green-400 text-xs font-black uppercase tracking-widest">
            ✓ {{ session('success') }}
        </div>
    @endif

    {{-- 5 Fixed Investment Sections --}}
    @php
        $sections = [
            ['slug' => 'overview',      'label' => 'Investment Overview',       'desc' => 'The main hero and intro paragraph shown at the top of the Investments page.', 'icon' => '🌍'],
            ['slug' => 'why-invest',    'label' => 'Why Invest with TAWA',      'desc' => 'Strategic reasons and advantages for investors choosing TAWA reserves.', 'icon' => '💡'],
            ['slug' => 'how-invest',    'label' => 'How Invest with TAWA',      'desc' => 'Step-by-step process, legal framework, and contact guidance for investors.', 'icon' => '🗺️'],
            ['slug' => 'opportunities', 'label' => 'Investment Opportunities',  'desc' => 'Specific opportunities: lodges, concessions, ballooning, eco-tourism, etc.', 'icon' => '🏕️'],
            ['slug' => 'guide',         'label' => 'TAWA Investment Guide',     'desc' => 'Downloadable guide, biodiversity data, concession terms and reserve maps.', 'icon' => '📘'],
        ];
    @endphp

    <div class="grid grid-cols-1 gap-6">
        @foreach($sections as $section)
            @php $page = $pages->firstWhere('slug', $section['slug']); @endphp
            <div class="flex flex-col md:flex-row items-start md:items-center gap-6 bg-white/5 border {{ $page ? 'border-tawa-gold/20' : 'border-white/5 border-dashed' }} rounded-[2rem] px-8 py-6 backdrop-blur-md hover:border-tawa-gold/40 transition-all group">

                {{-- Icon & Label --}}
                <div class="flex items-center gap-5 flex-1 min-w-0">
                    <div class="w-14 h-14 rounded-2xl {{ $page ? 'bg-tawa-gold/10' : 'bg-white/5' }} flex items-center justify-center text-2xl shrink-0">
                        {{ $section['icon'] }}
                    </div>
                    <div class="min-w-0">
                        <div class="flex items-center gap-3 flex-wrap">
                            <h3 class="text-lg font-black text-white group-hover:text-tawa-gold transition-colors">{{ $section['label'] }}</h3>
                            @if($page)
                                <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest {{ $page->status === 'published' ? 'bg-green-500/15 text-green-400 border border-green-500/20' : 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/20' }}">
                                    {{ $page->status }}
                                </span>
                            @else
                                <span class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest bg-white/5 text-white/30 border border-white/10">
                                    Not Created
                                </span>
                            @endif
                        </div>
                        <p class="text-xs text-white/30 font-medium mt-1 truncate">{{ $section['desc'] }}</p>
                        @if($page)
                            <p class="text-[10px] text-white/20 font-bold mt-1">Last updated: {{ $page->updated_at->format('d M Y, H:i') }}</p>
                        @endif
                    </div>
                </div>

                {{-- Actions --}}
                <div class="flex items-center gap-3 shrink-0">
                    @if($page)
                        <a href="{{ route('admin.investments.edit', $page) }}"
                           class="px-6 py-3 bg-tawa-gold text-tawa-green font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-white transition-all shadow-lg">
                            Edit Content
                        </a>
                        <form action="{{ route('admin.investments.destroy', $page) }}" method="POST">
                            @csrf @method('DELETE')
                            <button type="submit"
                                onclick="return confirm('Delete this section? This will make the {{ $section['label'] }} page empty on the frontend.')"
                                class="w-11 h-11 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl border border-red-500/20 transition-all flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                        </form>
                    @else
                        <a href="{{ route('admin.investments.create') }}?slug={{ $section['slug'] }}"
                           class="px-6 py-3 bg-white/10 border border-white/10 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-tawa-gold hover:text-tawa-green hover:border-tawa-gold transition-all">
                            + Create Content
                        </a>
                    @endif
                </div>
            </div>
        @endforeach
    </div>

    {{-- Any extra custom pages not in the 5 standard sections --}}
    @php
        $standardSlugs = ['overview', 'why-invest', 'how-invest', 'opportunities', 'guide'];
        $extras = $pages->filter(fn($p) => !in_array($p->slug, $standardSlugs));
    @endphp
    @if($extras->count() > 0)
        <div class="mt-12">
            <h3 class="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-6">TAWA Investment Projects (Non-Fixed)</h3>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                @foreach($extras as $page)
                <div class="bg-white/5 border border-white/5 rounded-[2rem] p-6 group hover:border-white/10 transition-all">
                    <h4 class="font-black text-white mb-1 group-hover:text-tawa-gold transition-colors">{{ $page->title }}</h4>
                    <p class="text-[10px] text-white/30 font-bold uppercase mb-4">Slug: {{ $page->slug }}</p>
                    <div class="flex gap-3">
                        <a href="{{ route('admin.investments.edit', $page) }}" class="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white text-[9px] font-black uppercase tracking-widest rounded-xl border border-white/5 transition-all text-center">Edit</a>
                        <form action="{{ route('admin.investments.destroy', $page) }}" method="POST">
                            @csrf @method('DELETE')
                            <button type="submit" onclick="return confirm('Delete?')" class="w-10 h-10 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl border border-red-500/20 transition-all flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                        </form>
                    </div>
                </div>
                @endforeach
            </div>
        </div>
    @endif
</div>
@endsection
