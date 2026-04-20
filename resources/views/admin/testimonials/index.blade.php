@extends('layouts.admin')

@section('content')
<div class="space-y-8">
    <div class="flex items-center justify-between">
        <div>
            <h2 class="text-3xl font-black text-white uppercase tracking-tight font-montserrat">Visitor <span class="text-safari-gold">Testimonials</span></h2>
            <p class="text-white/50 text-sm font-medium mt-1 uppercase tracking-widest">Manage public feedback and ratings</p>
        </div>
    </div>

    @if(session('success'))
        <div class="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-2xl animate-in fade-in slide-in-from-top-4 duration-300">
            {{ session('success') }}
        </div>
    @endif

    <div class="dashboard-card rounded-[2.5rem] p-2 border border-white/5 overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-left border-separate border-spacing-y-2">
                <thead>
                    <tr class="text-white/40 text-[10px] uppercase tracking-[0.2em] font-black">
                        <th class="px-6 py-4">Visitor Details</th>
                        <th class="px-6 py-4">Message</th>
                        <th class="px-6 py-4 text-center">Rating</th>
                        <th class="px-6 py-4 text-center">Status</th>
                        <th class="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($testimonials as $test)
                    <tr class="bg-white/[0.02] hover:bg-white/[0.05] transition-colors rounded-2xl group">
                        <td class="px-6 py-5 rounded-l-2xl">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
                                    </svg>
                                </div>
                                <div>
                                    <p class="text-sm font-bold text-white">{{ $test->name }}</p>
                                    <p class="text-[10px] text-white/40 uppercase tracking-widest">{{ $test->country ?? 'Unknown' }}</p>
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-5 max-w-md">
                            <p class="text-xs text-white/60 line-clamp-2 italic leading-relaxed">"{{ $test->content }}"</p>
                            <p class="text-[9px] text-white/20 mt-1 uppercase tracking-widest">{{ $test->created_at->format('M d, Y') }}</p>
                        </td>
                        <td class="px-6 py-5 text-center">
                            <div class="flex justify-center gap-0.5">
                                @for($i=0; $i<5; $i++)
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 {{ $i < $test->rating ? 'text-yellow-500 fill-current' : 'text-white/10' }}" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                @endfor
                            </div>
                        </td>
                        <td class="px-6 py-5 text-center">
                            <span class="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest
                                {{ $test->status === 'published' ? 'bg-emerald-500/10 text-emerald-400' : 
                                   ($test->status === 'pending' ? 'bg-amber-500/10 text-amber-400' : 'bg-red-500/10 text-red-100') }}">
                                {{ $test->status }}
                            </span>
                        </td>
                        <td class="px-6 py-5 text-right rounded-r-2xl">
                            <div class="flex items-center justify-end gap-2">
                                @if($test->status === 'pending')
                                <form action="{{ route('admin.media-centre.testimonials.approve', $test->id) }}" method="POST">
                                    @csrf
                                    <button type="submit" class="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all shadow-sm" title="Approve">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </button>
                                </form>
                                @endif
                                <form action="{{ route('admin.media-centre.testimonials.destroy', $test->id) }}" method="POST" onsubmit="return confirm('Delete this testimonial permanently?')">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" class="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all shadow-sm" title="Delete">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                        </td>
                    </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
        <div class="p-6 border-t border-white/5">
            {{ $testimonials->links() }}
        </div>
    </div>
</div>
@endsection
