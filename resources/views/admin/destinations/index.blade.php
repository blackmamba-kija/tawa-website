@extends('layouts.admin')

@section('header', 'Destinations')

@section('content')
<div class="mb-6 flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border">
    <div>
        <h2 class="text-lg font-bold text-gray-800">Assigned Destinations</h2>
        <p class="text-sm text-gray-500">Manage the destinations you have access to.</p>
    </div>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    @forelse($destinations as $dest)
        <div class="bg-white rounded-lg shadow-sm border overflow-hidden flex flex-col group">
            <div class="h-40 bg-gray-200 relative overflow-hidden">
                @if($dest->image)
                    <img src="{{ $dest->image }}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="{{ $dest->name }}">
                @else
                    <div class="w-full h-full flex items-center justify-center text-gray-400 font-bold bg-gray-100">No Image</div>
                @endif
                <div class="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
                    {{ $dest->category ?? 'Unknown' }}
                </div>
            </div>
            
            <div class="p-5 flex-1 flex flex-col">
                <h3 class="text-xl font-bold text-gray-900 mb-2 truncate">{{ $dest->name }}</h3>
                <p class="text-sm text-gray-600 line-clamp-2 mb-4 flex-1">{{ $dest->description }}</p>
                
                <div class="flex items-center gap-3 mt-auto">
                    <a href="{{ route('admin.destinations.edit', $dest) }}" class="flex-1 bg-blue-50 text-blue-700 font-bold hover:bg-blue-100 px-4 py-2 rounded text-center transition-colors shadow-sm cursor-pointer whitespace-nowrap block w-full border border-blue-200">
                        Edit Destination
                    </a>
                </div>
            </div>
        </div>
    @empty
        <div class="col-span-full bg-white p-12 text-center rounded-lg border shadow-sm">
            <div class="text-gray-400 font-bold text-xl mb-2">No Destinations Found</div>
            <p class="text-gray-500">You are not assigned to manage any destinations yet.</p>
        </div>
    @endforelse
</div>
@endsection
