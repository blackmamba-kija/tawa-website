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
            $destinations = $user->destinations;
        }

        return view('admin.destinations.index', compact('destinations'));
    }

    public function edit(Destination $destination)
    {
        // Check Access
        $user = auth()->user();
        if (!$user->isAdmin()) {
            if (!$user->destinations->contains($destination->id)) {
                abort(403);
            }
        }

        return view('admin.destinations.edit', compact('destination'));
    }

    public function update(Request $request, Destination $destination)
    {
        $user = auth()->user();
        if (!$user->isAdmin() && !$user->destinations->contains($destination->id)) {
            abort(403);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'about_content' => 'nullable|string',
            'area' => 'nullable|string',
            'highlight' => 'nullable|string',
            'category' => 'nullable|string',
        ]);

        // If a new main image is uploaded
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('public/destinations');
            $destination->image = \Storage::url($path);
        }

        $destination->update($request->only([
            'name', 'description', 'about_content', 'area', 'highlight', 'category'
        ]));

        return redirect()->route('admin.destinations.index')->with('success', 'Destination updated successfully.');
    }
}
