<?php

namespace App\Http\Controllers;

use App\Models\Publication;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PublicationController extends Controller
{
    public function __construct()
    {
        $this->middleware('admin');
    }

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
        $path = $file->store('public/publications');
        $sizeBytes = $file->getSize();
        $sizeStr = round($sizeBytes / 1048576, 1) . ' MB';

        Publication::create([
            'title' => $request->title,
            'slug' => \Str::slug($request->title) . '-' . time(),
            'description' => $request->description,
            'category' => $request->category,
            'year' => $request->year,
            'date' => now()->format('F Y'),
            'type' => strtoupper($file->getClientOriginalExtension()),
            'file_path' => Storage::url($path),
            'file_size' => $sizeStr,
            'is_active' => true,
        ]);

        return redirect()->route('admin.publications.index')->with('success', 'Publication added successfully.');
    }

    public function destroy(Publication $publication)
    {
        $file = str_replace('/storage', 'public', $publication->file_path);
        Storage::delete($file);
        $publication->delete();

        return redirect()->back()->with('success', 'Publication deleted.');
    }
}
