@extends('layouts.admin')

@section('header', 'Your Destinations')

@section('content')
<div class="mb-4">
    <a href="{{ route('admin.destinations.index') }}" class="text-blue-600 hover:underline flex items-center gap-1 font-semibold">&larr; Back to Destinations</a>
</div>

<div class="bg-white p-6 rounded-lg shadow-sm border">
    <h2 class="text-xl font-bold mb-4 text-gray-800">Editing: {{ $destination->name }}</h2>
    
    <form action="{{ route('admin.destinations.update', $destination) }}" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Name</label>
                <input type="text" name="name" value="{{ old('name', $destination->name) }}" class="w-full rounded border-gray-300 px-3 py-2 border focus:ring-2 focus:ring-blue-500 outline-none">
            </div>
            
            <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Category / Type</label>
                <input type="text" name="category" value="{{ old('category', $destination->category) }}" class="w-full rounded border-gray-300 px-3 py-2 border focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Game Reserve">
            </div>

            <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Highlight</label>
                <input type="text" name="highlight" value="{{ old('highlight', $destination->highlight) }}" class="w-full rounded border-gray-300 px-3 py-2 border focus:ring-2 focus:ring-blue-500 outline-none">
            </div>

            <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Area Size</label>
                <input type="text" name="area" value="{{ old('area', $destination->area) }}" class="w-full rounded border-gray-300 px-3 py-2 border focus:ring-2 focus:ring-blue-500 outline-none">
            </div>

            <div class="md:col-span-2">
                <label class="block text-sm font-bold text-gray-700 mb-1">Short Description</label>
                <textarea name="description" rows="3" class="w-full rounded border-gray-300 px-3 py-2 border focus:ring-2 focus:ring-blue-500 outline-none">{{ old('description', $destination->description) }}</textarea>
            </div>
            
            <div class="md:col-span-2">
                <label class="block text-sm font-bold text-gray-700 mb-1">About Content (Long)</label>
                <textarea name="about_content" rows="6" class="w-full rounded border-gray-300 px-3 py-2 border focus:ring-2 focus:ring-blue-500 outline-none">{{ old('about_content', $destination->about_content) }}</textarea>
            </div>

            <div class="md:col-span-2">
                <label class="block text-sm font-bold text-gray-700 mb-2">Main Image</label>
                @if($destination->image)
                    <img src="{{ $destination->image }}" alt="Current Image" class="w-48 h-32 object-cover rounded shadow mb-3">
                @endif
                <input type="file" name="image" class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                <p class="text-xs text-gray-500 mt-1">Leave blank to keep the current image.</p>
            </div>
        </div>

        <div class="flex items-center gap-3 border-t pt-4">
            <button type="submit" class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded shadow transition-colors">Save Changes</button>
            <a href="{{ route('admin.destinations.index') }}" class="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold rounded shadow transition-colors">Cancel</a>
        </div>
    </form>
</div>
@endsection
