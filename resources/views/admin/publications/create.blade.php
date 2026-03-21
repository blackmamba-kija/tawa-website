@extends('layouts.admin')

@section('header', 'Add Publication')

@section('content')
<div class="mb-4">
    <a href="{{ route('admin.publications.index') }}" class="text-blue-600 hover:underline flex items-center gap-1 font-semibold">&larr; Back to Publications</a>
</div>

<div class="bg-white p-6 rounded-lg shadow-sm border max-w-3xl">
    <h2 class="text-xl font-bold mb-4 text-gray-800">Upload New Document</h2>
    
    <form action="{{ route('admin.publications.store') }}" method="POST" enctype="multipart/form-data">
        @csrf
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div class="md:col-span-2">
                <label class="block text-sm font-bold text-gray-700 mb-1">Title</label>
                <input type="text" name="title" required class="w-full rounded border-gray-300 px-3 py-2 border outline-none focus:ring-2 focus:ring-blue-500">
            </div>

            <div class="md:col-span-2">
                <label class="block text-sm font-bold text-gray-700 mb-1">Category</label>
                <select name="category" required class="w-full rounded border-gray-300 px-3 py-2 border outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="Regulations">Regulations</option>
                    <option value="Newsletter">Newsletter</option>
                    <option value="Brochures">Brochures</option>
                    <option value="Research Publications">Research Publications</option>
                    <option value="Financial Report">Financial Report</option>
                    <option value="Other Publications">Other Publications</option>
                </select>
            </div>

            <div class="md:col-span-2">
                <label class="block text-sm font-bold text-gray-700 mb-1">Short Description</label>
                <textarea name="description" rows="3" class="w-full rounded border-gray-300 px-3 py-2 border outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
            
            <div>
                <label class="block text-sm font-bold text-gray-700 mb-1">Year (e.g. 2025)</label>
                <input type="text" name="year" required class="w-full rounded border-gray-300 px-3 py-2 border outline-none focus:ring-2 focus:ring-blue-500">
            </div>

            <div class="md:col-span-2">
                <label class="block text-sm font-bold text-gray-700 mb-2">Upload File (PDF/Word)</label>
                <input type="file" name="file" required class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
            </div>
        </div>

        <button type="submit" class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded shadow transition-colors">Upload Publication</button>
    </form>
</div>
@endsection
