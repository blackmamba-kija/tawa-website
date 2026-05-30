<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\InvestmentPage;
use Illuminate\Support\Str;

class InvestmentPageController extends Controller
{
    public function index()
    {
        $pages = InvestmentPage::latest()->get();
        return view('admin.investments.index', compact('pages'));
    }

    public function create()
    {
        return view('admin.investments.create');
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

        // Ensure uniqueness — append suffix if slug already taken
        $slug = $baseSlug;
        $i = 2;
        while (InvestmentPage::where('slug', $slug)->exists()) {
            $slug = $baseSlug . '-' . $i++;
        }
        $data['slug'] = $slug;

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('investments', 'public');
        }

        InvestmentPage::create($data);

        return redirect()->route('admin.investments.index')->with('success', 'Investment page created successfully.');
    }

    public function edit(InvestmentPage $investment)
    {
        return view('admin.investments.edit', ['page' => $investment]);
    }

    public function update(Request $request, InvestmentPage $investment)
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
        while (InvestmentPage::where('slug', $slug)->where('id', '!=', $investment->id)->exists()) {
            $slug = $baseSlug . '-' . $i++;
        }
        $data['slug'] = $slug;

        if ($request->hasFile('image')) {
            if ($investment->image) {
                \Storage::disk('public')->delete($investment->image);
            }
            $data['image'] = $request->file('image')->store('investments', 'public');
        }

        $investment->update($data);

        return redirect()->route('admin.investments.index')->with('success', 'Investment page updated successfully.');
    }

    public function destroy(InvestmentPage $investment)
    {
        if ($investment->image) {
            \Storage::disk('public')->delete($investment->image);
        }
        $investment->delete();
        return redirect()->route('admin.investments.index')->with('success', 'Investment page deleted.');
    }

    // API Method
    public function getApiData()
    {
        return response()->json(InvestmentPage::where('status', 'published')->get());
    }
}
