<?php

namespace App\Http\Controllers;

use App\Models\Destination;
use Illuminate\Http\Request;

class DestinationController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        
        // If viewing a specific zone's destinations
        if ($request->has('zone')) {
            $zoneSlug = $request->query('zone');
            
            if ($user->isAdmin()) {
                if ($zoneSlug === 'unassigned') {
                    $destinations = Destination::whereNull('zone_slug')->orderBy('name')->get();
                } else {
                    $destinations = Destination::where('zone_slug', $zoneSlug)->orderBy('name')->get();
                }
            } else {
                // If user doesn't have access to this zone, block them
                if ($user->zone_slug && $user->zone_slug !== $zoneSlug) abort(403);
                
                $destinations = Destination::where('zone_slug', $zoneSlug)
                    ->where(function ($query) use ($user) {
                        $query->where('zone_slug', $user->zone_slug)
                              ->orWhereHas('users', function($q) use ($user) {
                                  $q->where('users.id', $user->id);
                              });
                    })
                    ->orderBy('name')
                    ->get();
            }
            $zone = $zoneSlug === 'unassigned' 
                    ? (object)['name' => 'Unassigned (Legacy)'] 
                    : \App\Models\Zone::where('slug', $zoneSlug)->first();
                    
            return view('admin.destinations.index', compact('destinations', 'zone'));
        }

        // If no zone selected, show the Zones overview
        if (!$user->isAdmin() && $user->zone_slug) {
            // If standard user is restricted to one zone, auto-redirect to it
            return redirect()->route('admin.destinations.index', ['zone' => $user->zone_slug]);
        }
        
        $zones = \App\Models\Zone::orderBy('name')->get();
        return view('admin.destinations.zones', compact('zones'));
    }

    public function create()
    {
        if (!auth()->user()->isAdmin()) abort(403);
        $zones = \App\Models\Zone::orderBy('name')->get();
        return view('admin.destinations.create', compact('zones'));
    }

    public function store(Request $request)
    {
        if (!auth()->user()->isAdmin()) abort(403);

        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'about_content' => 'nullable|string',
            'area' => 'nullable|string',
            'highlight' => 'nullable|string',
            'category' => 'nullable|string',
            'zone_slug' => 'nullable|string|exists:zones,slug',
            'image' => 'nullable|image|max:5120',
        ]);

        $data = $request->except(['image', 'gallery_new']);
        
        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('destinations', 'public');
        }

        $destination = Destination::create($data);

        if ($request->hasFile('gallery_new')) {
            foreach ($request->file('gallery_new') as $file) {
                $path = $file->store('destinations/gallery', 'public');
                $destination->gallery()->create([
                    'image_path' => $path,
                    'sort_order' => 0
                ]);
            }
        }

        return redirect()->route('admin.destinations.index')->with('success', 'New conservation unit integrated successfully.');
    }

    public function edit(Destination $destination)
    {
        // Check Access
        $user = auth()->user();
        if (!$user->isAdmin()) {
            $isAssigned = $user->destinations()->where('destination_id', $destination->id)->exists();
            if ($destination->zone_slug !== $user->zone_slug && !$isAssigned) {
                abort(403);
            }
        }

        $zones = \App\Models\Zone::orderBy('name')->get();

        return view('admin.destinations.edit', compact('destination', 'zones'));
    }

    public function update(Request $request, Destination $destination)
    {
        $user = auth()->user();
        if (!$user->isAdmin()) {
            $isAssigned = $user->destinations()->where('destination_id', $destination->id)->exists();
            if ($destination->zone_slug !== $user->zone_slug && !$isAssigned) {
                abort(403);
            }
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

        // Handle Gallery Deletions
        if ($request->has('gallery_delete')) {
            \App\Models\DestinationGallery::whereIn('id', $request->gallery_delete)
                ->where('destination_id', $destination->id)
                ->delete();
        }

        // Handle New Gallery Uploads
        if ($request->hasFile('gallery_new')) {
            foreach ($request->file('gallery_new') as $file) {
                $path = $file->store('destinations/gallery', 'public');
                $destination->gallery()->create([
                    'image_path' => $path,
                    'sort_order' => 0
                ]);
            }
        }

        return redirect()->route('admin.destinations.index')->with('success', 'Destination updated successfully.');
    }
}
