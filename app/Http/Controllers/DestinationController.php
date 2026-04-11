<?php

namespace App\Http\Controllers;

use App\Models\Destination;
use Illuminate\Http\Request;

class DestinationController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        if ($user->isAdmin()) {
            $destinations = Destination::orderBy('name')->get();
        } else {
            // Fetch destinations assigned to the user's zone
            $destinations = Destination::where('zone_slug', $user->zone_slug)->orderBy('name')->get();
        }

        return view('admin.destinations.index', compact('destinations'));
    }

    public function edit(Destination $destination)
    {
        // Check Access
        $user = auth()->user();
        if (!$user->isAdmin()) {
            if ($destination->zone_slug !== $user->zone_slug) {
                abort(403);
            }
        }

        $zones = \App\Models\Zone::orderBy('name')->get();

        return view('admin.destinations.edit', compact('destination', 'zones'));
    }

    public function update(Request $request, Destination $destination)
    {
        $user = auth()->user();
        if (!$user->isAdmin() && $destination->zone_slug !== $user->zone_slug) {
            abort(403);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'about_content' => 'nullable|string',
            'area' => 'nullable|string',
            'highlight' => 'nullable|string',
            'category' => 'nullable|string',
            'zone_slug' => 'nullable|string|exists:zones,slug',
            'contact_phone' => 'nullable|string',
            'contact_email' => 'nullable|string',
            'attractions' => 'nullable|array',
            'tours' => 'nullable|array',
        ]);

        // If a new main image is uploaded
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('destinations', 'public');
            $destination->image = $path;
        }

        $destination->update($request->only([
            'name', 'description', 'about_content', 'area', 'highlight', 'category', 'zone_slug',
            'contact_phone', 'contact_email', 'attractions', 'tours'
        ]));

        return redirect()->route('admin.destinations.index')->with('success', 'Destination updated successfully.');
    }
}
