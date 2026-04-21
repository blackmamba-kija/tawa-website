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
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'status' => 'required|in:published,draft',
            'image' => 'nullable|image|max:2048',
            'meta_description' => 'nullable|string|max:500',
        ]);

        $data['slug'] = Str::slug($request->title);
        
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
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'status' => 'required|in:published,draft',
            'image' => 'nullable|image|max:2048',
            'meta_description' => 'nullable|string|max:500',
        ]);

        $data['slug'] = Str::slug($request->title);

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
