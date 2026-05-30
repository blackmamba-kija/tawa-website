<?php

namespace App\Http\Controllers;

use App\Models\NewsEvent;
use App\Models\Announcement;
use App\Models\MediaPhoto;
use App\Models\MediaVideo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class MediaCentreController extends Controller
{
    public function index()
    {
        // Self-healing: Check if news_gallery table exists, create if not
        try {
            if (!Schema::hasTable('news_gallery')) {
                DB::statement("
                    CREATE TABLE news_gallery (
                        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                        news_event_id BIGINT UNSIGNED NOT NULL,
                        image_path VARCHAR(255) NOT NULL,
                        caption VARCHAR(255) NULL,
                        sort_order INT DEFAULT 0,
                        created_at TIMESTAMP NULL,
                        updated_at TIMESTAMP NULL,
                        FOREIGN KEY (news_event_id) REFERENCES news_events(id) ON DELETE CASCADE
                    ) DEFAULT CHARACTER SET utf8mb4 COLLATE 'utf8mb4_unicode_ci'
                ");
            }
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error('Migration Injection Failed: ' . $e->getMessage());
        }

        $user = auth()->user();
        if (!$user->hasPermission('manage_news') && 
            !$user->hasPermission('manage_announcements') && 
            !$user->hasPermission('manage_media') && 
            !$user->hasPermission('manage_publications')) {
            return response('Unauthorized. You do not have permission to access any Media Centre module.', 403);
        }

        if ($user->isAdmin()) {
            $destinations = \App\Models\Destination::orderBy('name')->get();
            $newsQuery = NewsEvent::query();
            $anniversaryQuery = Announcement::query();
            $pubQuery = \App\Models\Publication::query();
        } else {
            $assignedIds = $user->destinations()->pluck('destinations.id')->toArray();
            $destinations = \App\Models\Destination::whereIn('id', $assignedIds)->orderBy('name')->get();
            
            $newsQuery = NewsEvent::whereIn('destination_id', $assignedIds);
            $anniversaryQuery = Announcement::whereIn('destination_id', $assignedIds);
            $pubQuery = \App\Models\Publication::whereIn('destination_id', $assignedIds);
        }

        // Fetch all media assets
        $standardPhotos = MediaPhoto::orderBy('created_at', 'desc')->get();
        $newsPhotos = \App\Models\NewsGallery::with('newsEvent')->orderBy('created_at', 'desc')->get();
        
        // Unify them into a single collection for the "Photos Tab"
        $allPhotos = $standardPhotos->concat($newsPhotos->map(function($item) {
            return (object)[
                'id' => $item->id,
                'image_path' => $item->image_path,
                'title' => $item->newsEvent->title ?? 'News Image',
                'category' => 'News',
                'source_type' => 'news_gallery',
                'is_featured' => false,
                'created_at' => $item->created_at
            ];
        }))->sortByDesc('created_at');

        return view('admin.media_centre.index', [
            'upcomingEvents' => (clone $newsQuery)->where('category', 'Upcoming')->with('gallery')->latest()->get(),
            'latestEvents' => (clone $newsQuery)->where('category', '!=', 'Upcoming')->with('gallery')->latest()->get(),
            'announcements' => $anniversaryQuery->latest()->get(),
            'photos' => $allPhotos,
            'videos' => MediaVideo::orderBy('sort_order', 'desc')->get(),
            'publications' => $pubQuery->latest()->get(),
            'destinations' => $destinations
        ]);
    }

    // --- News ---
    public function storeNews(Request $request)
    {
        // Self-healing: Check if news_gallery table exists
        try {
            if (!Schema::hasTable('news_gallery')) {
                DB::statement("
                    CREATE TABLE news_gallery (
                        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                        news_event_id BIGINT UNSIGNED NOT NULL,
                        image_path VARCHAR(255) NOT NULL,
                        caption VARCHAR(255) NULL,
                        sort_order INT DEFAULT 0,
                        created_at TIMESTAMP NULL,
                        updated_at TIMESTAMP NULL,
                        FOREIGN KEY (news_event_id) REFERENCES news_events(id) ON DELETE CASCADE
                    ) DEFAULT CHARACTER SET utf8mb4 COLLATE 'utf8mb4_unicode_ci'
                ");
            }
        } catch (\Throwable $e) {}

        $request->validate([
            'image.*' => 'image|max:2048',
            'gallery_images.*' => 'image|max:2048',
        ]);

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string',
            'content' => 'required|string',
            'date' => 'required|date',
            'destination_id' => 'nullable|exists:destinations,id'
        ]);

        $data['image'] = null; // Default

        $data['slug'] = Str::slug($request->title) . '-' . time();
        $user = auth()->user();
        
        // Moderation Logic: Non-admins create pending posts
        if ($user->role === 'admin') {
            $data['status'] = 'published';
        } else {
            $data['status'] = 'pending';
        }
        
        $data['created_by'] = $user->id;
        $data['is_published'] = $data['status'] === 'published';
        $data['is_featured'] = $request->has('is_featured');
        $data['show_on_main'] = $request->boolean('show_on_main');

        if ($request->hasFile('image')) {
            $files = $request->file('image');
            $allFiles = [];
            
            // Explicit flattening of any array structure
            $flatten = function($items) use (&$allFiles, &$flatten) {
                foreach ($items as $item) {
                    if (is_array($item)) {
                        $flatten($item);
                    } elseif ($item instanceof \Illuminate\Http\UploadedFile) {
                        $allFiles[] = $item;
                    }
                }
            };
            $flatten(is_array($files) ? $files : [$files]);

            if (count($allFiles) > 0) {
                // First file is the primary featured image
                $primary = $allFiles[0];
                if ($primary->isValid()) {
                    $data['image'] = $primary->store('news', 'public');
                }
                
                // All other files go to gallery
                $extraImages = array_slice($allFiles, 1);
            }
        }

        $news = NewsEvent::create($data);

        // Process Extra images
        if (isset($extraImages) && count($extraImages) > 0) {
            foreach ($extraImages as $file) {
                if ($file->isValid()) {
                    $path = $file->store('news/gallery', 'public');
                    $news->gallery()->create(['image_path' => $path]);
                }
            }
        }

        // Handle Multiple Gallery Images from dedicated input
        if ($request->hasFile('gallery_images')) {
            $galleryFiles = $request->file('gallery_images');
            $galleryFiles = is_array($galleryFiles) ? $galleryFiles : [$galleryFiles];
            foreach ($galleryFiles as $file) {
                if ($file->isValid()) {
                    $path = $file->store('news/gallery', 'public');
                    $news->gallery()->create([
                        'image_path' => $path,
                        'sort_order' => 0
                    ]);
                }
            }
        }

        $message = $data['status'] === 'pending' 
            ? 'News article submitted for admin approval.' 
            : 'News article published successfully!';
            
        return back()->with('success', $message);
    }

    public function updateNews(Request $request, NewsEvent $news)
    {
        $request->validate([
            'image.*' => 'nullable|image|max:2048',
            'gallery_images.*' => 'nullable|image|max:2048',
        ]);

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string',
            'content' => 'required|string',
            'date' => 'required|date',
            'destination_id' => 'nullable|exists:destinations,id'
        ]);

        if ($request->hasFile('image')) {
            $files = $request->file('image');
            $allFiles = [];
            
            // Explicit flattening of any array structure
            $flatten = function($items) use (&$allFiles, &$flatten) {
                foreach ($items as $item) {
                    if (is_array($item)) {
                        $flatten($item);
                    } elseif ($item instanceof \Illuminate\Http\UploadedFile) {
                        $allFiles[] = $item;
                    }
                }
            };
            $flatten(is_array($files) ? $files : [$files]);

            if (count($allFiles) > 0) {
                if ($news->getRawOriginal('image')) {
                    Storage::disk('public')->delete($news->getRawOriginal('image'));
                }
                
                // First file is the primary featured image
                $primary = $allFiles[0];
                if ($primary->isValid()) {
                    $data['image'] = $primary->store('news', 'public');
                }
                
                // All other files go to gallery
                $extraImages = array_slice($allFiles, 1);
                foreach ($extraImages as $file) {
                    if ($file->isValid()) {
                        $path = $file->store('news/gallery', 'public');
                        $news->gallery()->create(['image_path' => $path]);
                    }
                }
            }
        }

        $news->is_featured = $request->has('is_featured');
        $news->show_on_main = $request->boolean('show_on_main');
        $news->update($data);

        // Handle Additional Gallery Images
        if ($request->hasFile('gallery_images')) {
            foreach ($request->file('gallery_images') as $file) {
                $path = $file->store('news/gallery', 'public');
                $news->gallery()->create([
                    'image_path' => $path,
                    'sort_order' => 0
                ]);
            }
        }

        // Handle Deletions of existing gallery images
        if ($request->has('remove_gallery_images')) {
            foreach ($request->remove_gallery_images as $id) {
                $item = $news->gallery()->find($id);
                if ($item) {
                    if ($item->getRawOriginal('image_path')) {
                        Storage::disk('public')->delete($item->getRawOriginal('image_path'));
                    }
                    $item->delete();
                }
            }
        }

        return back()->with('success', 'News article updated!');
    }

    public function deleteNews(NewsEvent $news)
    {
        if ($news->getRawOriginal('image')) {
            Storage::disk('public')->delete($news->getRawOriginal('image'));
        }
        
        // Clean up gallery
        foreach ($news->gallery as $item) {
            if ($item->getRawOriginal('image_path')) {
                Storage::disk('public')->delete($item->getRawOriginal('image_path'));
            }
        }
        
        $news->delete();
        return back()->with('success', 'News article deleted.');
    }

    // --- Announcements ---
    public function storeAnnouncement(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'type' => 'required|string',
            'author' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
            'destination_id' => 'nullable|exists:destinations,id'
        ]);

        $user = auth()->user();
        if ($user->role === 'admin') {
            $data['status'] = 'published';
        } else {
            $data['status'] = 'pending';
        }

        $data['created_by'] = $user->id;
        $data['is_active'] = $data['status'] === 'published';
        $data['is_featured'] = $request->has('is_featured');
        $data['show_on_main'] = $request->boolean('show_on_main');

        if ($request->hasFile('image')) {
            $data['image_path'] = $request->file('image')->store('announcements', 'public');
        }

        Announcement::create($data);
        $message = $data['status'] === 'pending' 
            ? 'Announcement submitted for admin approval.' 
            : 'Announcement posted successfully!';

        return back()->with('success', $message);
    }

    public function updateAnnouncement(Request $request, Announcement $announcement)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'type' => 'required|string',
            'author' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
            'destination_id' => 'nullable|exists:destinations,id'
        ]);

        if ($request->hasFile('image')) {
            if ($announcement->getRawOriginal('image_path')) {
                Storage::disk('public')->delete($announcement->getRawOriginal('image_path'));
            }
            $data['image_path'] = $request->file('image')->store('announcements', 'public');
        }

        $announcement->is_featured = $request->has('is_featured');
        $announcement->show_on_main = $request->boolean('show_on_main');
        $announcement->update($data);
        return back()->with('success', 'Announcement updated!');
    }

    public function deleteAnnouncement(Announcement $announcement)
    {
        if ($announcement->getRawOriginal('image_path')) {
            Storage::disk('public')->delete($announcement->getRawOriginal('image_path'));
        }
        $announcement->delete();
        return back()->with('success', 'Announcement removed.');
    }

    // --- Photos ---
    public function storePhoto(Request $request)
    {
        $request->validate([
            'title' => 'nullable|string|max:255',
            'category' => 'required|string',
            'images.*' => 'required|image|max:2048',
            'images' => 'required|array'
        ]);

        $uploadedCount = 0;
        $user = auth()->user();
        $status = $user->role === 'admin' ? 'published' : 'pending';

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $file) {
                if ($file->isValid()) {
                    $path = $file->store('gallery', 'public');
                    
                    MediaPhoto::create([
                        'title' => $request->title ? $request->title . ' ' . ($uploadedCount + 1) : null,
                        'category' => $request->category,
                        'image_path' => $path,
                        'description' => $request->description,
                        'is_featured' => $request->boolean('is_featured'),
                        'status' => $status,
                        'created_by' => $user->id,
                        'sort_order' => MediaPhoto::max('sort_order') + 1
                    ]);
                    $uploadedCount++;
                }
            }
        }

        $msg = $status === 'pending' ? 'Photos submitted for admin approval.' : "$uploadedCount photos added to gallery!";
        return back()->with('success', $msg);
    }

    public function updatePhoto(Request $request, MediaPhoto $photo)
    {
        $request->validate([
            'title' => 'nullable|string',
            'description' => 'nullable|string',
            'category' => 'required|string',
            'image' => 'nullable|image|max:2048'
        ]);

        if ($request->hasFile('image')) {
            if ($photo->getRawOriginal('image_path')) {
                Storage::disk('public')->delete($photo->getRawOriginal('image_path'));
            }
            $photo->image_path = $request->file('image')->store('gallery', 'public');
        }

        $photo->title = $request->title;
        $photo->description = $request->description;
        $photo->category = $request->category;
        $photo->is_featured = $request->has('is_featured');
        $photo->save();

        return back()->with('success', 'Photo updated successfully!');
    }

    public function deletePhoto(MediaPhoto $photo)
    {
        if ($photo->getRawOriginal('image_path')) {
            Storage::disk('public')->delete($photo->getRawOriginal('image_path'));
        }
        $photo->delete();
        return back()->with('success', 'Photo removed.');
    }

    // --- Videos ---
    public function storeVideo(Request $request)
    {
        try {
            $request->validate([
                'title' => 'required|string|max:255',
                'description' => 'nullable|string',
                'video_url' => 'nullable|url|required_without:video_file',
                'video_file' => 'nullable|file|mimes:mp4,mov,avi,wmv|max:102400|required_without:video_url',
                'category' => 'required|string',
                'thumbnail' => 'nullable|image|max:2048'
            ]);

            $video = new MediaVideo();
            $video->title = $request->title;
            $video->description = $request->description;
            $video->category = $request->category;
            
            if ($request->hasFile('video_file') && $request->file('video_file')->isValid()) {
                $video->video_file_path = $request->file('video_file')->store('videos', 'public');
                $video->is_youtube = false;
                $video->video_url = null;
            } else {
                $video->video_url = $request->video_url;
                $video->is_youtube = true;
                $video->video_file_path = null;
            }

            if ($request->hasFile('thumbnail') && $request->file('thumbnail')->isValid()) {
                $video->thumbnail = $request->file('thumbnail')->store('thumbnails', 'public');
            }

            $user = auth()->user();
            $status = $user->role === 'admin' ? 'published' : 'pending';

            $video->sort_order = MediaVideo::max('sort_order') + 1;
            $video->status = $status;
            $video->created_by = $user->id;
            $video->save();

            $msg = $status === 'pending' ? 'Video submitted for admin approval.' : 'Video added successfully!';
            return back()->with('success', $msg);
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Server Error: ' . $e->getMessage()])->withInput();
        }
    }

    public function updateVideo(Request $request, MediaVideo $video)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'video_url' => 'nullable|url|required_without:video_file',
            'video_file' => 'nullable|file|mimes:mp4,mov,avi,wmv|max:102400|required_without:video_url',
            'category' => 'required|string',
            'thumbnail' => 'nullable|image|max:2048'
        ]);

        $video->title = $request->title;
        $video->description = $request->description;
        $video->category = $request->category;
        
        if ($request->hasFile('video_file') && $request->file('video_file')->isValid()) {
            if ($video->getRawOriginal('video_file_path')) {
                Storage::disk('public')->delete($video->getRawOriginal('video_file_path'));
            }
            $video->video_file_path = $request->file('video_file')->store('videos', 'public');
            $video->is_youtube = false;
            $video->video_url = null;
        } elseif ($request->video_url) {
            if ($video->getRawOriginal('video_file_path')) {
                Storage::disk('public')->delete($video->getRawOriginal('video_file_path'));
                $video->video_file_path = null;
            }
            $video->video_url = $request->video_url;
            $video->is_youtube = true;
        }

        if ($request->hasFile('thumbnail') && $request->file('thumbnail')->isValid()) {
            if ($video->getRawOriginal('thumbnail')) {
                Storage::disk('public')->delete($video->getRawOriginal('thumbnail'));
            }
            $video->thumbnail = $request->file('thumbnail')->store('thumbnails', 'public');
        }

        $video->save();
        return back()->with('success', 'Video updated successfully!');
    }

    public function deleteVideo(MediaVideo $video)
    {
        if ($video->getRawOriginal('thumbnail')) {
            Storage::disk('public')->delete($video->getRawOriginal('thumbnail'));
        }
        if ($video->getRawOriginal('video_file_path')) {
            Storage::disk('public')->delete($video->getRawOriginal('video_file_path'));
        }
        $video->delete();
        return back()->with('success', 'Video removed.');
    }
    // --- Publications ---
    public function storePublication(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'file' => 'required|file|mimes:pdf,doc,docx|max:20480',
            'category' => 'required|string',
            'year' => 'nullable|string',
            'destination_id' => 'nullable|exists:destinations,id'
        ]);

        $file = $request->file('file');
        $path = $file->store('publications', 'public');
        $sizeBytes = $file->getSize();
        $sizeStr = round($sizeBytes / 1048576, 1) . ' MB';

        $user = auth()->user();
        $status = $user->role === 'admin' ? 'published' : 'pending';

        \App\Models\Publication::create([
            'title' => $request->title,
            'slug' => \Illuminate\Support\Str::slug($request->title) . '-' . time(),
            'description' => $request->description,
            'category' => $request->category,
            'year' => $request->year ?? date('Y'),
            'date' => now()->format('F Y'),
            'type' => strtoupper($file->getClientOriginalExtension()),
            'file_path' => $path,
            'file_size' => $sizeStr,
            'is_active' => $status === 'published',
            'status' => $status,
            'created_by' => $user->id,
            'destination_id' => $request->destination_id,
        ]);

        $message = $status === 'pending' 
            ? 'Publication submitted for admin approval.' 
            : 'Publication added successfully!';

        return back()->with('success', $message);
    }

    public function updatePublication(Request $request, \App\Models\Publication $publication)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'file' => 'nullable|file|mimes:pdf,doc,docx|max:20480',
            'category' => 'required|string',
            'year' => 'nullable|string',
            'destination_id' => 'nullable|exists:destinations,id'
        ]);

        if ($request->hasFile('file')) {
            if ($publication->getRawOriginal('file_path')) {
                Storage::disk('public')->delete($publication->getRawOriginal('file_path'));
            }
            $file = $request->file('file');
            $publication->file_path = $file->store('publications', 'public');
            $sizeBytes = $file->getSize();
            $publication->file_size = round($sizeBytes / 1048576, 1) . ' MB';
            $publication->type = strtoupper($file->getClientOriginalExtension());
        }

        $publication->title = $request->title;
        $publication->description = $request->description;
        $publication->category = $request->category;
        $publication->year = $request->year ?? date('Y');
        $publication->destination_id = $request->destination_id;
        $publication->save();

        return back()->with('success', 'Publication updated successfully!');
    }

    public function deletePublication(\App\Models\Publication $publication)
    {
        if ($publication->getRawOriginal('file_path')) {
            Storage::disk('public')->delete($publication->getRawOriginal('file_path'));
        }
        $publication->delete();
        return back()->with('success', 'Publication removed.');
    }
}
