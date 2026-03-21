@extends('layouts.admin')

@section('header', 'Publications')

@section('content')
<div class="mb-4 flex justify-between items-center">
    <h2 class="text-lg font-bold">Manage Publications</h2>
    <a href="{{ route('admin.publications.create') }}" class="px-4 py-2 bg-blue-600 text-white rounded font-semibold hover:bg-blue-700">+ Add New Publication</a>
</div>

<div class="bg-white rounded-lg shadow-sm border overflow-hidden">
    <table class="w-full text-left border-collapse">
        <thead class="bg-gray-50 text-gray-700 text-sm border-b">
            <tr>
                <th class="px-6 py-3 font-semibold">Title</th>
                <th class="px-6 py-3 font-semibold">Category</th>
                <th class="px-6 py-3 font-semibold">Type/Size</th>
                <th class="px-6 py-3 font-semibold">Actions</th>
            </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
            @forelse($publications as $pub)
                <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4">
                        <div class="font-bold text-gray-800">{{ $pub->title }}</div>
                        <div class="text-xs text-gray-500">{{ $pub->date }}</div>
                    </td>
                    <td class="px-6 py-4">
                        <span class="px-2 py-1 text-xs font-bold rounded bg-purple-100 text-purple-700">{{ $pub->category }}</span>
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-600">
                        {{ $pub->type }} &bull; {{ $pub->file_size }}
                    </td>
                    <td class="px-6 py-4">
                        <form action="{{ route('admin.publications.destroy', $pub) }}" method="POST" onsubmit="return confirm('Are you sure?');">
                            @csrf @method('DELETE')
                            <button type="submit" class="text-red-500 hover:text-red-700 text-sm font-semibold">Delete</button>
                        </form>
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="4" class="px-6 py-4 text-center text-gray-500">No publications found.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
    
    <div class="p-4 border-t">
        {{ $publications->links() }}
    </div>
</div>
@endsection
