<?php

namespace App\Http\Controllers;

use App\Models\Destination;
use Illuminate\Http\Request;

class DestinationController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        
        // AUTO-HEAL: Ensure Pande and Wami-Mbiki are always active and exist
        if ($user->isAdmin()) {
            $required = [
                ['name' => 'Wami-Mbiki Game Reserve', 'slug' => 'wami-mbiki', 'category' => 'Game Reserve', 'area' => '2,500 km²'],
                ['name' => 'Pande Game Reserve', 'slug' => 'pande', 'category' => 'Game Reserve', 'area' => '15.39 km²']
            ];
            foreach ($required as $req) {
                $dest = Destination::where('slug', $req['slug'])
                    ->orWhere('name', 'like', '%' . explode(' ', $req['name'])[0] . '%')
                    ->first();
                if ($dest) {
                    if (!$dest->is_active || $dest->slug !== $req['slug']) {
                        $dest->is_active = true;
                        $dest->slug = $req['slug'];
                        $dest->save();
                    }
                } else {
                    Destination::create([
                        'name' => $req['name'],
                        'slug' => $req['slug'],
                        'category' => $req['category'],
                        'area' => $req['area'],
                        'is_active' => true,
                        'is_featured' => false,
                    ]);
                }
            }
        }

        if ($user->isAdmin()) {
            $destinations = Destination::orderBy('name')->get();
        } else {
            // Fetch destinations assigned to the user's zone AND explicitly assigned to the user
            $destinations = Destination::where(function ($query) use ($user) {
                    if ($user->zone_slug) {
                        $query->where('zone_slug', $user->zone_slug);
                    }
                })
                ->orWhereHas('users', function($q) use ($user) {
                    $q->where('users.id', $user->id);
                })
                ->orderBy('name')
                ->get();
            
            // If user has no zone and no assignments, ensure they see nothing
            if (!$user->zone_slug && $user->destinations()->count() === 0) {
                $destinations = collect();
            }
        }
        
        $zones = \App\Models\Zone::orderBy('name')->get();
        
        // Group the destinations by zone slug
        $groupedDestinations = $destinations->groupBy(function($item) {
            return $item->zone_slug ?: 'unassigned';
        });

        return view('admin.destinations.index', compact('groupedDestinations', 'zones'));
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

        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'about_content' => 'nullable|string',
            'area' => 'nullable|string',
            'highlight' => 'nullable|string',
            'category' => 'nullable|string',
            'zone_slug' => 'nullable|string|exists:zones,slug',
            'featured_image' => 'nullable|image|max:51200',
            'profile_image' => 'nullable|image|max:51200',
            'attractions' => 'nullable|array',
            'tours' => 'nullable|array'
        ]);

        // Generate slug early for folder naming
        $slug = \Illuminate\Support\Str::slug($data['name']);
        $folder = "destinations/{$slug}";

        if ($request->hasFile('featured_image')) {
            $data['image'] = $request->file('featured_image')->store($folder, 'public');
        } elseif ($request->hasFile('profile_image')) {
            $data['image'] = $request->file('profile_image')->store($folder, 'public');
        }

        $data['is_active'] = $request->has('is_active');
        $data['is_featured'] = $request->has('is_featured');

        // Better normalization for tours structure with file support
        $tours = $request->input('tours', []);
        $normalizedTours = [];
        if (is_array($tours)) {
            foreach ($tours as $index => $tour) {
                if (!empty($tour['name'])) {
                    $imagePath = null;
                    if ($request->hasFile("tours.$index.photo")) {
                        $imagePath = $request->file("tours.$index.photo")->store('tours', 'public');
                    }
                    
                    $normalizedTours[] = [
                        'name' => $tour['name'],
                        'is_exclusive' => (isset($tour['is_exclusive']) && ($tour['is_exclusive'] == "1" || $tour['is_exclusive'] == true)),
                        'image' => $imagePath,
                        'domestic_price' => $tour['domestic_price'] ?? '10,000 TZS',
                        'international_price' => $tour['international_price'] ?? '$50 USD',
                        'children_price' => $tour['children_price'] ?? '50% Price',
                        'best_time' => $tour['best_time'] ?? 'June - October',
                        'group_size' => $tour['group_size'] ?? 'Max 6 People',
                        'description' => $tour['description'] ?? ''
                    ];
                }
            }
        }
        $data['tours'] = $normalizedTours;

        $destination = Destination::create($data);

        if ($request->hasFile('gallery_new')) {
            $galleryFolder = "destinations/{$destination->slug}/gallery";
            foreach ($request->file('gallery_new') as $file) {
                $path = $file->store($galleryFolder, 'public');
                $destination->gallery()->create([
                    'image_path' => $path,
                    'sort_order' => $destination->gallery()->count()
                ]);
            }
        }

        return redirect()->route('admin.destinations.index')->with('success', 'New conservation unit integrated successfully.');
    }

    public function show(Destination $destination)
    {
        return redirect()->route('admin.destinations.edit', $destination);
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
        $users = \App\Models\User::orderBy('name')->get();

        return view('admin.destinations.edit', compact('destination', 'zones', 'users'));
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

        $data = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'nullable|string',
            'description' => 'nullable|string',
            'about_content' => 'nullable|string',
            'area' => 'nullable|string',
            'highlight' => 'nullable|string',
            'contact_phone' => 'nullable|string',
            'contact_email' => 'nullable|email',
            'zone_slug' => 'nullable|string',
            'featured_image' => 'nullable|image|max:51200',
            'profile_image' => 'nullable|image|max:51200',
            'attractions' => 'nullable|array',
            'tours' => 'nullable|array',
            'is_featured' => 'nullable|boolean',
            'gallery_new.*' => 'nullable|image|max:10240', // 10MB per gallery image
            'tours.*.photo' => 'nullable|image|max:10240', // 10MB per tour photo
        ]);

        $data['is_active'] = $request->boolean('is_active');
        $data['is_featured'] = $request->boolean('is_featured');

        $folder = "destinations/{$destination->slug}";
        if ($request->hasFile('featured_image')) {
            $data['image'] = $request->file('featured_image')->store($folder, 'public');
        } elseif ($request->hasFile('profile_image')) {
            $data['image'] = $request->file('profile_image')->store($folder, 'public');
        }


        if ($request->hasFile('safari_bg')) {
            $path = $request->file('safari_bg')->store('destinations', 'public');
            $data['safari_bg'] = $path;
        }

        // Better normalization for tours structure with file upload support
        $tours = $request->input('tours', []);
        $normalizedTours = [];
        if (is_array($tours)) {
            foreach ($tours as $index => $tour) {
                if (!empty($tour['name'])) {
                    $imagePath = $tour['existing_image'] ?? null;
                    
                    // Handle File Upload for this specific tour
                    if ($request->hasFile("tours.$index.photo")) {
                        $imagePath = $request->file("tours.$index.photo")->store('tours', 'public');
                    }

                    $normalizedTours[] = [
                        'name' => $tour['name'],
                        'is_exclusive' => (isset($tour['is_exclusive']) && ($tour['is_exclusive'] == "1" || $tour['is_exclusive'] == true)),
                        'image' => $imagePath,
                        'domestic_price' => $tour['domestic_price'] ?? '10,000 TZS',
                        'international_price' => $tour['international_price'] ?? '$50 USD',
                        'children_price' => $tour['children_price'] ?? '50% Price',
                        'best_time' => $tour['best_time'] ?? 'June - October',
                        'group_size' => $tour['group_size'] ?? 'Max 6 People',
                        'description' => $tour['description'] ?? ''
                    ];
                }
            }
        }
        $data['tours'] = $normalizedTours;

        $user = auth()->user();
        $status = $user->role === 'admin' ? 'published' : 'pending';
        $data['status'] = $status;

        $destination->update($data);

        // Handle User Assignments (Admin Only)
        if ($user->role === 'admin' && $request->has('assigned_users')) {
            $destination->users()->sync($request->assigned_users);
        }

        // Handle Gallery Deletions
        if ($request->has('gallery_delete')) {
            \App\Models\DestinationGallery::whereIn('id', $request->gallery_delete)
                ->where('destination_id', $destination->id)
                ->delete();
        }

        // Handle New Gallery Uploads — per-destination folder
        if ($request->hasFile('gallery_new')) {
            $galleryFolder = "destinations/{$destination->slug}/gallery";
            foreach ($request->file('gallery_new') as $file) {
                $path = $file->store($galleryFolder, 'public');
                $destination->gallery()->create([
                    'image_path' => $path,
                    'sort_order' => $destination->gallery()->count(),
                    'status' => $status
                ]);
            }
        }

        // Handle New News Upload
        if ($request->filled('news_title')) {
            $newsData = [
                'title' => $request->news_title,
                'slug' => \Illuminate\Support\Str::slug($request->news_title) . '-' . time(),
                'content' => $request->news_content,
                'category' => $request->news_category ?? 'News',
                'date' => $request->news_date ?? now(),
                'destination_id' => $destination->id,
                'is_published' => ($status === 'published'),
                'status' => $status,
                'created_by' => $user->id,
                'show_on_main' => $request->boolean('news_show_on_main')
            ];
            if ($request->hasFile('news_image')) {
                $newsData['image'] = $request->file('news_image')->store('news', 'public');
            }
            \App\Models\NewsEvent::create($newsData);
        }

        // Handle Quick Announcement
        if ($request->filled('broadcast_message')) {
            $msg = $request->broadcast_message;
            $defaultTitle = strlen($msg) > 40 ? substr($msg, 0, 37) . '...' : $msg;
            
            \App\Models\Announcement::create([
                'title' => $request->broadcast_title ?: $defaultTitle,
                'content' => $msg,
                'destination_id' => $destination->id,
                'is_active' => ($status === 'published'),
                'status' => $status,
                'created_by' => $user->id,
                'type' => 'Announcement',
                'show_on_main' => $request->boolean('broadcast_show_on_main')
            ]);
        }

        // Handle Publication Upload
        if ($request->filled('publication_title') && $request->hasFile('publication_file')) {
            $pubData = [
                'title' => $request->publication_title,
                'slug' => \Illuminate\Support\Str::slug($request->publication_title) . '-' . time(),
                'destination_id' => $destination->id,
                'is_active' => ($status === 'published'),
                'status' => $status,
                'created_by' => $user->id,
                'show_on_main' => $request->boolean('publication_show_on_main'),
                'file_path' => $request->file('publication_file')->store('publications', 'public')
            ];
            \App\Models\Publication::create($pubData);
        }

        $msg = ($status === 'pending') 
            ? 'Changes submitted! An administrator will review and publish your updates shortly.' 
            : 'Protected area intelligence synchronized successfully!';

        return redirect()->route('admin.destinations.edit', $destination)->with('success', $msg);
    }

    public function destroy(Destination $destination)
    {
        if (!auth()->user()->isAdmin()) abort(403);
        
        // Delete gallery images if they exist - with null safety
        foreach ($destination->gallery as $item) {
            if (!empty($item->getRawOriginal('image_path'))) {
                try {
                    \Illuminate\Support\Facades\Storage::disk('public')->delete($item->getRawOriginal('image_path'));
                } catch (\Exception $e) {}
            }
            $item->delete();
        }

        // Delete main image - with null safety
        $mainImage = $destination->getRawOriginal('image');
        if (!empty($mainImage)) {
            try {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($mainImage);
            } catch (\Exception $e) {}
        }

        $destination->delete();

        return redirect()->route('admin.destinations.index')->with('success', 'Protected area decommissioned successfully.');
    }

    public function destroyGallery($id)
    {
        $item = \App\Models\DestinationGallery::findOrFail($id);
        
        $path = $item->getRawOriginal('image_path');
        if (!empty($path)) {
            try {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($path);
            } catch (\Exception $e) {}
        }

        $item->delete();
        
        return back()->with('success', 'Gallery image wiped successfully.');
    }
    public function repair()
    {
        $essential = [
            ['id' => 33, 'name' => 'Wami Mbiki Game Reserve', 'slug' => 'wami-mbiki', 'category' => 'Game Reserve', 'is_active' => true],
            ['name' => 'Pande Game Reserve', 'slug' => 'pande', 'category' => 'Game Reserve', 'is_active' => true],
            ['name' => 'Selous Game Reserve', 'slug' => 'selous', 'category' => 'Game Reserve', 'is_active' => true],
            ['name' => 'Kijereshi Game Reserve', 'slug' => 'kijereshi', 'category' => 'Game Reserve', 'is_active' => true],
            ['name' => 'Maswa Game Reserve', 'slug' => 'maswa', 'category' => 'Game Reserve', 'is_active' => true],
        ];

        $restored = 0;
        foreach ($essential as $item) {
            if (!\App\Models\Destination::where('slug', $item['slug'])->exists()) {
                \App\Models\Destination::create($item);
                $restored++;
            }
        }

        return redirect()->route('admin.destinations.index')->with('success', "$restored destinations have been restored! Check your list now.");
    }
}
