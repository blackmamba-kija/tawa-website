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
        // Anti-bot honeypot check
        if ($request->filled('website_trap') || $request->filled('bot_trap')) {
            return response()->json(['message' => 'Spam verification failed.'], 422);
        }

        $validated = $request->validate([
            'name'          => 'required|string|max:255',
            'country'       => 'nullable|string|max:255',
            'content'       => 'required|string|max:2000',
            'rating'        => 'required|integer|min:1|max:5',
            'captcha_token' => 'nullable|string|max:2048',
        ]);

        // Strip all HTML tags from string fields to prevent Stored XSS
        $testimonial = \App\Models\Testimonial::create([
            'name'    => strip_tags($validated['name']),
            'country' => isset($validated['country']) ? strip_tags($validated['country']) : null,
            'content' => strip_tags($validated['content']),
            'rating'  => $validated['rating'],
        ]);

        return response()->json([
            'message'     => 'Thank you for your feedback! It will be visible after approval.',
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
        $testimonials = \App\Models\Testimonial::latest()->paginate(30);
        return view('admin.testimonials.index', compact('testimonials'));
    }
}
