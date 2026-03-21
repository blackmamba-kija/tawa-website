@extends('layouts.admin')

@section('header', 'Home Sliders')

@section('content')
<div class="bg-white p-6 rounded-lg shadow-sm border mb-8">
    <h2 class="text-xl font-bold mb-4 text-gray-800">Add New Slider Image</h2>
    <p class="text-sm text-gray-500 mb-4">You can add up to 3 pictures for the home page slider.</p>
    
    <form action="{{ route('admin.sliders.store') }}" method="POST" enctype="multipart/form-data">
        @csrf
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Title (Optional)</label>
                <input type="text" name="title" class="w-full rounded border-gray-300 px-3 py-2 border outline-none">
            </div>
            <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Subtitle (Optional)</label>
                <input type="text" name="subtitle" class="w-full rounded border-gray-300 px-3 py-2 border outline-none">
            </div>
            <div class="md:col-span-2">
                <label class="block text-sm font-bold text-gray-700 mb-2">Image (Required)</label>
                <input type="file" name="image_path" required class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 border p-2 border-dashed">
            </div>
        </div>
        <button type="submit" class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded shadow">Add Slider</button>
    </form>
</div>

<div class="bg-white rounded-lg shadow-sm border">
    <div class="px-6 py-4 border-b border-gray-100 font-bold text-gray-800">Current Sliders ({{ $sliders->count() }}/3)</div>
    <div class="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        @forelse($sliders as $slider)
            <div class="border rounded-lg overflow-hidden flex flex-col group shadow-sm">
                <div class="h-48 bg-gray-200 relative">
                    <img src="{{ $slider->image_path }}" class="w-full h-full object-cover">
                </div>
                <div class="p-4 flex-1">
                    <h4 class="font-bold text-gray-900 truncate">{{ $slider->title ?? 'Untitled' }}</h4>
                    <p class="text-sm text-gray-500 truncate">{{ $slider->subtitle ?? 'No subtitle' }}</p>
                </div>
                <div class="p-3 border-t bg-gray-50">
                    <form action="{{ route('admin.sliders.destroy', $slider) }}" method="POST" onsubmit="return confirm('Delete slider?');">
                        @csrf @method('DELETE')
                        <button class="w-full py-2 bg-red-100 hover:bg-red-200 text-red-700 font-bold text-sm rounded transition-colors text-center cursor-pointer block">Delete Slider</button>
                    </form>
                </div>
            </div>
        @empty
            <div class="col-span-3 text-center py-12 text-gray-500 font-semibold bg-gray-50 rounded border border-dashed">
                No sliders uploaded yet. Add some images above.
            </div>
        @endforelse
    </div>
</div>
@endsection
