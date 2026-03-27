<?php

namespace App\Http\Controllers;

use App\Models\NewsEvent;
use App\Models\Announcement;
use App\Models\MediaPhoto;
use App\Models\MediaVideo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaCentreController extends Controller
{
    public function index()
    {
        $news = NewsEvent::latest()->get();
        $announcements = Announcement::latest()->get();
        $photos = MediaPhoto::orderBy('sort_order')->latest()->get();
        $videos = MediaVideo::orderBy('sort_order')->latest()->get();

        return view('admin.media_centre.index', compact('news', 'announcements', 'photos', 'videos'));
    }

    // --- News ---
    public function storeNews(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string',
            'content' => 'required|string',
            'category' => 'required|string',
            'date' => 'required|date',
            'image' => 'nullable|image|max:5120',
        ]);

        $data['slug'] = Str::slug($data['title']) . '-' . rand(100, 999);
        $data['is_published'] = true;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('news', 'public');
            $data['image'] = Storage::url($path);
        }

        NewsEvent::create($data);
        return back()->with('success', 'News article published.');
    }

    public function updateNews(Request $request, NewsEvent $news)
    {
        $data = $request->validate([
            'title' => 'required|string',
            'content' => 'required|string',
            'category' => 'required|string',
            'date' => 'required|date',
            'image' => 'nullable|image|max:5120',
        ]);

        if ($request->hasFile('image')) {
            if ($news->image && Storage::disk('public')->exists(str_replace('/storage/', '', $news->image))) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $news->image));
            }
            $path = $request->file('image')->store('news', 'public');
            $data['image'] = Storage::url($path);
        }

        $news->update($data);
        return back()->with('success', 'News article updated.');
    }

    public function deleteNews(NewsEvent $news)
    {
        if ($news->image && Storage::disk('public')->exists(str_replace('/storage/', '', $news->image))) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $news->image));
        }
        $news->delete();
        return back()->with('success', 'News article deleted.');
    }

    // --- Announcements ---
    public function storeAnnouncement(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string',
            'content' => 'required|string',
            'type' => 'nullable|string',
            'author' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date',
            'image' => 'nullable|image|max:5120',
        ]);

        $data['is_active'] = true;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('announcements', 'public');
            $data['image_path'] = Storage::url($path);
        }

        Announcement::create($data);
        return back()->with('success', 'Announcement posted.');
    }

    public function updateAnnouncement(Request $request, Announcement $announcement)
    {
        $data = $request->validate([
            'title' => 'required|string',
            'content' => 'required|string',
            'type' => 'nullable|string',
            'author' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date',
            'image' => 'nullable|image|max:5120',
        ]);

        if ($request->hasFile('image')) {
            if ($announcement->image_path && Storage::disk('public')->exists(str_replace('/storage/', '', $announcement->image_path))) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $announcement->image_path));
            }
            $path = $request->file('image')->store('announcements', 'public');
            $data['image_path'] = Storage::url($path);
        }

        $announcement->update($data);
        return back()->with('success', 'Announcement updated.');
    }

    public function deleteAnnouncement(Announcement $announcement)
    {
        if ($announcement->image_path && Storage::disk('public')->exists(str_replace('/storage/', '', $announcement->image_path))) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $announcement->image_path));
        }
        $announcement->delete();
        return back()->with('success', 'Announcement removed.');
    }

    // --- Photos ---
    public function storePhoto(Request $request)
    {
        $data = $request->validate([
            'title' => 'nullable|string',
            'caption' => 'nullable|string',
            'category' => 'nullable|string',
            'image' => 'required|image|max:5120',
            'is_featured' => 'boolean',
        ]);

        $path = $request->file('image')->store('gallery', 'public');
        $data['image_path'] = Storage::url($path);
        $data['sort_order'] = MediaPhoto::max('sort_order') + 1;

        MediaPhoto::create($data);
        return back()->with('success', 'Photo added to gallery.');
    }

    public function deletePhoto(MediaPhoto $photo)
    {
        if ($photo->image_path && Storage::disk('public')->exists(str_replace('/storage/', '', $photo->image_path))) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $photo->image_path));
        }
        $photo->delete();
        return back()->with('success', 'Photo removed.');
    }

    // --- Videos ---
    public function storeVideo(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string',
            'video_url' => 'required|url',
            'category' => 'nullable|string',
            'thumbnail' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('thumbnail')) {
            $path = $request->file('thumbnail')->store('thumbnails', 'public');
            $data['thumbnail'] = Storage::url($path);
        }

        $data['sort_order'] = MediaVideo::max('sort_order') + 1;

        MediaVideo::create($data);
        return back()->with('success', 'Video added to gallery.');
    }

    public function deleteVideo(MediaVideo $video)
    {
        if ($video->thumbnail && Storage::disk('public')->exists(str_replace('/storage/', '', $video->thumbnail))) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $video->thumbnail));
        }
        $video->delete();
        return back()->with('success', 'Video removed.');
    }
}
