@extends('layouts.admin')

@section('header', 'Resource Library')

@section('content')
<div class="mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white border border-gray-100 rounded-[2rem] shadow-xl shadow-gray-200/50 relative overflow-hidden">
    <div class="absolute top-0 right-0 w-64 h-64 bg-tawa-green/5 blur-3xl rounded-full"></div>
    <div class="relative z-10">
        <h2 class="text-3xl font-display font-black text-tawa-green tracking-tight">Public Publications & Documents</h2>
        <p class="text-sm font-semibold text-gray-500 mt-1">Official regulations, newsletters, and conservation research papers.</p>
    </div>
    <div class="flex items-center gap-3 relative z-10">
        <a href="{{ route('admin.publications.create') }}" class="px-8 py-4 bg-tawa-green text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-tawa-green-light transition-all shadow-xl shadow-tawa-green/10 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
            Upload Resource
        </a>
    </div>
</div>

<div class="bg-white rounded-[2.5rem] shadow-2xl border border-gray-50 overflow-hidden relative">
    <div class="absolute top-0 left-0 w-full h-1 bg-tawa-gold"></div>
    
    <div class="overflow-x-auto custom-scrollbar">
        <table class="w-full text-left border-collapse">
            <thead class="bg-tawa-cream/50 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-gray-50">
                <tr>
                    <th class="px-10 py-6">Resource Title / Release Date</th>
                    <th class="px-10 py-6">Category / Intelligence Type</th>
                    <th class="px-10 py-6">Payload Specs</th>
                    <th class="px-10 py-6 text-right">Operations</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-gray-50 transition-all">
                @forelse($publications as $pub)
                    <tr class="hover:bg-tawa-cream/30 transition-colors group">
                        <td class="px-10 py-6">
                            <div class="flex items-center gap-5">
                                <div class="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center border border-orange-100/50 shadow-inner group-hover/tr:bg-orange-100 transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div class="flex-1">
                                    <p class="font-display font-black text-gray-800 text-base leading-snug group-hover:text-tawa-green transition-colors">{{ $pub->title }}</p>
                                    <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{{ $pub->date }}</p>
                                </div>
                            </div>
                        </td>
                        <td class="px-10 py-6">
                            <span class="px-5 py-2 rounded-full bg-tawa-green/5 text-tawa-green text-[10px] font-black uppercase tracking-widest border border-tawa-green/10">
                                {{ $pub->category }}
                            </span>
                        </td>
                        <td class="px-10 py-6">
                            <div class="flex items-center gap-4">
                                <span class="text-xs font-black text-gray-400 uppercase tracking-widest">{{ $pub->type }}</span>
                                <div class="w-1 h-1 rounded-full bg-gray-200"></div>
                                <span class="text-xs font-black text-gray-800">{{ $pub->file_size }}</span>
                            </div>
                        </td>
                        <td class="px-10 py-6 text-right">
                            <div class="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                                <form action="{{ route('admin.publications.destroy', $pub) }}" method="POST" onsubmit="return confirm('Initiate permanent removal of this resource?');">
                                    @csrf @method('DELETE')
                                    <button type="submit" class="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                    </button>
                                </form>
                            </div>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="4" class="px-10 py-24 text-center">
                            <div class="flex flex-col items-center justify-center text-gray-400 font-display font-black">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mb-4 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h12M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <p class="text-xl">Resource Inventory Empty</p>
                                <p class="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-300 mt-2">No public documents found on central server.</p>
                            </div>
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>
    
    <div class="px-10 py-6 bg-tawa-cream/20 border-t border-gray-50">
        <div class="flex items-center justify-between">
            <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Repository Status: Sync Active</span>
            <div class="premium-pagination">
                {{ $publications->links() }}
            </div>
        </div>
    </div>
</div>
@endsection
