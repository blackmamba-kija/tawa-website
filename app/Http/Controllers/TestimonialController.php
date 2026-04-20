<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    public function index()
    {
        $testimonials = \App\Models\Testimonial::where('status', 'published')
            ->latest()
            ->get();
        return response()->json($testimonials);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'country' => 'nullable|string|max:255',
            'content' => 'required|string',
            'rating' => 'required|integer|min:1|max:5',
        ]);

        $testimonial = \App\Models\Testimonial::create($validated);

        return response()->json([
            'message' => 'Thank you for your feedback! It will be visible after approval.',
            'testimonial' => $testimonial
        ], 201);
    }

    public function approve($id)
    {
        $testimonial = \App\Models\Testimonial::findOrFail($id);
        $testimonial->update(['status' => 'published']);

        return back()->with('success', 'Testimonial approved successfully.');
    }

    public function destroy($id)
    {
        $testimonial = \App\Models\Testimonial::findOrFail($id);
        $testimonial->delete();

        return back()->with('success', 'Testimonial deleted successfully.');
    }

    public function adminIndex()
    {
        $testimonials = \App\Models\Testimonial::latest()->paginate(10);
        return view('admin.testimonials.index', compact('testimonials'));
    }
}
