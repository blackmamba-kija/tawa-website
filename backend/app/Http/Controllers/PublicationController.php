<?php

namespace App\Http\Controllers;

use App\Models\Publication;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PublicationController extends Controller
{

    public function index(Request $request)
    {
        $query = Publication::query();
        
        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        $publications = $query->latest()->paginate(15);
        
        return view('admin.publications.index', compact('publications'));
    }

    public function create()
    {
        return view('admin.publications.create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'file' => 'required|file|mimes:pdf,doc,docx|max:20480',
            'category' => 'required|string',
        ]);

        $file = $request->file('file');
        $path = $file->store('publications', 'public');
        $sizeBytes = $file->getSize();
        $sizeStr = round($sizeBytes / 1048576, 1) . ' MB';

        Publication::create([
            'title' => $request->title,
            'slug' => \Illuminate\Support\Str::slug($request->title) . '-' . time(),
            'description' => $request->description,
            'category' => $request->category,
            'year' => $request->year,
            'date' => now()->format('F Y'),
            'type' => strtoupper($file->getClientOriginalExtension()),
            'file_path' => $path, // Store relative path, accessor handles the rest
            'file_size' => $sizeStr,
            'is_active' => true,
            'destination_id' => $request->destination_id,
            'show_on_main' => $request->boolean('show_on_main'),
        ]);

        return redirect()->route('admin.publications.index')->with('success', 'Publication added successfully.');
    }


    public function apiStore(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'file' => 'required|file|mimes:pdf,doc,docx|max:20480',
            'category' => 'required|string',
        ]);

        try {
            $file = $request->file('file');
            $path = $file->store('publications', 'public');
            $sizeBytes = $file->getSize();
            // Convert to human readable size
            if ($sizeBytes >= 1048576) {
                $sizeStr = round($sizeBytes / 1048576, 1) . ' MB';
            } else {
                $sizeStr = round($sizeBytes / 1024, 1) . ' KB';
            }

            $publication = Publication::create([
                'title' => $request->title,
                'slug' => \Illuminate\Support\Str::slug($request->title) . '-' . uniqid(),
                'description' => $request->description,
                'category' => $request->category,
                'year' => $request->year ?? now()->year,
                'date' => now()->format('F Y'),
                'type' => strtoupper($file->getClientOriginalExtension()),
                'file_path' => $path, // Store relative path, accessor handles the rest
                'file_size' => $sizeStr,
                'is_active' => true,
                'destination_id' => $request->destination_id,
                'show_on_main' => $request->boolean('show_on_main'),
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Resource indexed successfully',
                'data' => $publication
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Indexing failed: ' . $e->getMessage()
            ], 500);
        }
    }

    public function apiDestroy($id)
    {
        $publication = Publication::findOrFail($id);
        
        try {
            // Extract the relative path from the stored URL
            // Storage::url returns something like "/storage/publications/..."
            $file = str_replace('/storage/', '', $publication->file_path);
            Storage::disk('public')->delete($file);
            
            $publication->delete();
            
            return response()->json([
                'success' => true,
                'message' => 'Document purged from system'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Purge failed: ' . $e->getMessage()
            ], 500);
        }
    }

    public function destroy(Publication $publication)
    {
        $file = str_replace('/storage/', '', $publication->file_path);
        Storage::disk('public')->delete($file);
        $publication->delete();

        return redirect()->back()->with('success', 'Publication deleted.');
    }
}
