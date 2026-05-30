@extends('layouts.admin')

@section('header', 'Newsletter Subscribers')

@section('content')
<div class="bg-white/[0.02] rounded-3xl border border-white/5 shadow-2xl overflow-hidden">
    <div class="px-8 py-5 border-b border-white/5 flex items-center justify-between">
        <h4 class="font-display font-black text-white tracking-tight">Community Subscribers</h4>
        <span class="text-xs font-bold text-white/20 uppercase tracking-widest">{{ $subscribers->total() }} total</span>
    </div>

    <div class="grid grid-cols-12 px-8 py-3 bg-white/[0.02] border-b border-white/5 text-[10px] font-black text-white/30 uppercase tracking-widest">
        <div class="col-span-6">Email Address</div>
        <div class="col-span-3">Joined Date</div>
        <div class="col-span-3 text-right">Actions</div>
    </div>

    <div>
        @forelse($subscribers as $sub)
        <div class="grid grid-cols-12 items-center px-8 py-4 border-b border-white/[0.03] last:border-0 hover:bg-white/[0.01] transition-all">
            <div class="col-span-6">
                <p class="font-bold text-white text-sm">{{ $sub->email }}</p>
            </div>
            <div class="col-span-3">
                <p class="text-xs text-white/40">{{ $sub->created_at->format('M d, Y') }}</p>
            </div>
            <div class="col-span-3 flex justify-end">
                <form method="POST" action="{{ route('admin.subscribers.destroy', $sub) }}" onsubmit="return confirm('Remove this subscriber?')">
                    @csrf @method('DELETE')
                    <button type="submit" class="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
        @empty
        <div class="px-8 py-24 text-center">
            <p class="text-xs font-black text-white/20 uppercase tracking-widest">No subscribers yet.</p>
        </div>
        @endforelse
    </div>

    @if($subscribers->hasPages())
    <div class="px-8 py-4 border-t border-white/5">
        {{ $subscribers->links() }}
    </div>
    @endif
</div>
@endsection
