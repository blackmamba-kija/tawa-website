<?php

namespace App\Http\Controllers;

use App\Models\TourismPage;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class TourismPageController extends Controller
{
    public function index()
    {
        $visitorSlugs = ['tariffs', 'park-rules', 'permits-visas', 'overview-2'];
        $pages = TourismPage::whereNotIn('slug', $visitorSlugs)->latest()->get();
        return view('admin.tourism.index', compact('pages'));
    }

    public function create()
    {
        return view('admin.tourism.create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title'            => 'required|string|max:255',
            'content'          => 'nullable|string',
            'status'           => 'required|in:published,draft',
            'image'            => 'nullable|image|max:4096',
            'meta_description' => 'nullable|string|max:500',
            'slug'             => 'nullable|string|max:255',
        ]);

        // Use selected slug from dropdown; fall back to title-based slug
        $baseSlug = ($request->slug && $request->slug !== 'custom')
            ? $request->slug
            : Str::slug($request->title);

        // Ensure uniqueness
        $slug = $baseSlug;
        $i = 2;
        while (TourismPage::where('slug', $slug)->exists()) {
            $slug = $baseSlug . '-' . $i++;
        }
        $data['slug'] = $slug;

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('tourism', 'public');
        }

        TourismPage::create($data);

        return redirect()->route('admin.tourism.index')->with('success', 'Tourism page created successfully.');
    }

    public function edit(TourismPage $tourism)
    {
        return view('admin.tourism.edit', ['page' => $tourism]);
    }

    public function update(Request $request, TourismPage $tourism)
    {
        $data = $request->validate([
            'title'            => 'required|string|max:255',
            'content'          => 'nullable|string',
            'status'           => 'required|in:published,draft',
            'image'            => 'nullable|image|max:4096',
            'meta_description' => 'nullable|string|max:500',
            'slug'             => 'nullable|string|max:255',
        ]);

        // Use the dropdown slug; fall back to title-based slug
        $baseSlug = ($request->slug && $request->slug !== 'custom')
            ? $request->slug
            : Str::slug($request->title);

        // Ensure uniqueness — allow same slug for current record
        $slug = $baseSlug;
        $i = 2;
        while (TourismPage::where('slug', $slug)->where('id', '!=', $tourism->id)->exists()) {
            $slug = $baseSlug . '-' . $i++;
        }
        $data['slug'] = $slug;

        if ($request->hasFile('image')) {
            if ($tourism->image) {
                Storage::disk('public')->delete($tourism->image);
            }
            $data['image'] = $request->file('image')->store('tourism', 'public');
        }

        $tourism->update($data);

        return redirect()->route('admin.tourism.index')->with('success', 'Tourism page updated successfully.');
    }

    public function destroy(TourismPage $tourism)
    {
        if ($tourism->image) {
            Storage::disk('public')->delete($tourism->image);
        }
        $tourism->delete();
        return redirect()->route('admin.tourism.index')->with('success', 'Tourism page deleted.');
    }

    // API Method
    public function getApiData()
    {
        return response()->json(TourismPage::where('status', 'published')->get());
    }
}
