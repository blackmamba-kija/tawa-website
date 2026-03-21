@extends('layouts.admin')

@section('header', 'About TAWA Section')

@section('content')
<div class="bg-white p-6 rounded-lg shadow-sm border mb-8">
    <h2 class="text-xl font-bold mb-4 text-gray-800">Edit Homepage About Content</h2>
    <p class="text-sm text-gray-500 mb-6">Update the title, content, and the three-image grid shown on the homepage.</p>
    
    <form action="{{ route('admin.about.update') }}" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')
        
        <div class="mb-6">
            <label class="block text-sm font-bold text-gray-700 mb-2">Section Title</label>
            <input type="text" name="title" value="{{ old('title', $about->title ?? "Guardians of Tanzania's Wild Legacy") }}" class="w-full rounded border-gray-300 px-3 py-2 border outline-none focus:ring-1 focus:ring-blue-500">
        </div>

        <div class="mb-8">
            <label class="block text-sm font-bold text-gray-700 mb-2">Section Content</label>
            <textarea name="content" rows="4" class="w-full rounded border-gray-300 px-3 py-2 border outline-none focus:ring-1 focus:ring-blue-500">{{ old('content', $about->content ?? "The Tanzania Wildlife Management Authority (TAWA) is entrusted with the management and conservation of wildlife resources outside national parks. We oversee game reserves, game controlled areas, and wildlife management areas — protecting one of Africa's greatest natural treasures.") }}</textarea>
        </div>

        <hr class="mb-8 border-gray-100">

        <h3 class="font-bold text-gray-800 mb-4">Image Grid Uploads</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Image 1 -->
            <div class="flex flex-col">
                <label class="block text-sm font-bold text-gray-700 mb-2">1. Wildlife Scene (Large)</label>
                @if($about->image_1)
                <div class="mb-4 aspect-video rounded-lg overflow-hidden border shadow-sm">
                    <img src="{{ $about->image_1 }}" class="w-full h-full object-cover">
                </div>
                @endif
                <input type="file" name="image_1" class="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
            </div>

            <!-- Image 2 -->
            <div class="flex flex-col">
                <label class="block text-sm font-bold text-gray-700 mb-2">2. Elephants at Waterhole</label>
                @if($about->image_2)
                <div class="mb-4 aspect-video rounded-lg overflow-hidden border shadow-sm">
                    <img src="{{ $about->image_2 }}" class="w-full h-full object-cover">
                </div>
                @endif
                <input type="file" name="image_2" class="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
            </div>

            <!-- Image 3 -->
            <div class="flex flex-col">
                <label class="block text-sm font-bold text-gray-700 mb-2">3. Tanzania Wilderness</label>
                @if($about->image_3)
                <div class="mb-4 aspect-video rounded-lg overflow-hidden border shadow-sm">
                    <img src="{{ $about->image_3 }}" class="w-full h-full object-cover">
                </div>
                @endif
                <input type="file" name="image_3" class="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
            </div>
        </div>

        <div class="mt-12 flex items-center justify-end">
            <button type="submit" class="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg active:transform active:scale-95 transition-all">Save All Changes</button>
        </div>
    </form>
</div>
@endsection
