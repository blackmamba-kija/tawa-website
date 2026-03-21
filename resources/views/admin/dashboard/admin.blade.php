@extends('layouts.admin')

@section('header', 'Admin Dashboard')

@section('content')
<div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
    <div class="bg-white p-6 rounded-lg shadow-sm border">
        <h3 class="text-gray-500 text-sm font-bold uppercase tracking-wider">Destinations</h3>
        <p class="text-3xl font-black text-gray-900 mt-2">{{ $stats['destinations'] }}</p>
    </div>
    <div class="bg-white p-6 rounded-lg shadow-sm border">
        <h3 class="text-gray-500 text-sm font-bold uppercase tracking-wider">Publications</h3>
        <p class="text-3xl font-black text-gray-900 mt-2">{{ $stats['publications'] }}</p>
    </div>
    <div class="bg-white p-6 rounded-lg shadow-sm border">
        <h3 class="text-gray-500 text-sm font-bold uppercase tracking-wider">Media Photos</h3>
        <p class="text-3xl font-black text-gray-900 mt-2">{{ $stats['media'] }}</p>
    </div>
    <div class="bg-white p-6 rounded-lg shadow-sm border">
        <h3 class="text-gray-500 text-sm font-bold uppercase tracking-wider">Users</h3>
        <p class="text-3xl font-black text-gray-900 mt-2">{{ $stats['users'] }}</p>
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <div class="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-100 bg-gray-50 font-bold text-gray-700">Recent Destinations</div>
        <ul class="divide-y divide-gray-100">
            @forelse($recent_destinations as $dest)
                <li class="px-6 py-3 flex justify-between items-center hover:bg-gray-50 transition-colors">
                    <span class="font-medium text-gray-800">{{ $dest->name }}</span>
                    <span class="text-xs font-bold px-2 py-1 rounded bg-blue-100 text-blue-700">{{ $dest->category }}</span>
                </li>
            @empty
                <li class="px-6 py-4 text-gray-500">No destinations found.</li>
            @endforelse
        </ul>
        <div class="px-6 py-3 bg-gray-50 border-t border-gray-100 text-right">
            <a href="{{ route('admin.destinations.index') }}" class="text-sm font-semibold text-blue-600 hover:text-blue-800">View All</a>
        </div>
    </div>

    <div class="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-100 bg-gray-50 font-bold text-gray-700">Recent Publications</div>
        <ul class="divide-y divide-gray-100">
            @forelse($recent_publications as $pub)
                <li class="px-6 py-3 flex justify-between items-center hover:bg-gray-50 transition-colors">
                    <span class="font-medium text-gray-800">{{ $pub->title }}</span>
                    <span class="text-xs font-bold px-2 py-1 rounded bg-orange-100 text-orange-700">{{ $pub->category }}</span>
                </li>
            @empty
                <li class="px-6 py-4 text-gray-500">No publications found.</li>
            @endforelse
        </ul>
        <div class="px-6 py-3 bg-gray-50 border-t border-gray-100 text-right">
            <a href="{{ route('admin.publications.index') }}" class="text-sm font-semibold text-blue-600 hover:text-blue-800">View All</a>
        </div>
    </div>
</div>
@endsection
