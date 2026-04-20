<?php

namespace App\Http\Controllers;

use App\Models\NewsEvent;
use App\Models\Announcement;
use App\Models\Publication;
use App\Models\Destination;
use App\Models\MediaPhoto;
use App\Models\MediaVideo;
use App\Models\DestinationGallery;
use Illuminate\Http\Request;

class ModerationController extends Controller
{
    public function index()
    {
        if (!auth()->user()->isAdmin()) abort(403);

        $pendingNews = NewsEvent::where('status', 'pending')->with('destination')->latest()->get();
        $pendingAnnouncements = Announcement::where('status', 'pending')->with('destination')->latest()->get();
        $pendingPublications = Publication::where('status', 'pending')->with('destination')->latest()->get();
        $pendingDestinations = Destination::where('status', 'pending')->latest()->get();
        $pendingMediaPhotos = MediaPhoto::where('status', 'pending')->latest()->get();
        $pendingMediaVideos = MediaVideo::where('status', 'pending')->latest()->get();
        $pendingGalleryItems = DestinationGallery::where('status', 'pending')->with('destination')->latest()->get();
        $pendingTestimonials = \App\Models\Testimonial::where('status', 'pending')->latest()->get();

        return view('admin.moderation.index', compact(
            'pendingNews', 
            'pendingAnnouncements', 
            'pendingPublications', 
            'pendingDestinations',
            'pendingMediaPhotos',
            'pendingMediaVideos',
            'pendingGalleryItems',
            'pendingTestimonials'
        ));
    }

    public function approve(Request $request, $type, $id)
    {
        if (!auth()->user()->isAdmin()) abort(403);

        $model = $this->getModel($type, $id);
        
        if ($model) {
            $model->status = 'published';
            
            // Handle specialized flags only for models that have them
            if (isset($model->is_published)) {
                $model->is_published = true;
            } 
            if (isset($model->is_active)) {
                $model->is_active = true;
            }

            $model->save();
            return back()->with('success', 'Content approved and published successfully.');
        }

        return back()->with('error', 'Item not found.');
    }

    public function reject(Request $request, $type, $id)
    {
        if (!auth()->user()->isAdmin()) abort(403);

        $model = $this->getModel($type, $id);
        
        if ($model) {
            $model->status = 'rejected';
            
            if (isset($model->is_published)) {
                $model->is_published = false;
            } 
            if (isset($model->is_active)) {
                $model->is_active = false;
            }

            $model->save();
            return back()->with('success', 'Content rejected and returned to draft.');
        }

        return back()->with('error', 'Item not found.');
    }

    private function getModel($type, $id)
    {
        switch ($type) {
            case 'news': return NewsEvent::find($id);
            case 'announcement': return Announcement::find($id);
            case 'publication': return Publication::find($id);
            case 'destination': return Destination::find($id);
            case 'media_photo': return MediaPhoto::find($id);
            case 'media_video': return MediaVideo::find($id);
            case 'gallery_item': return DestinationGallery::find($id);
            case 'testimonial': return \App\Models\Testimonial::find($id);
            default: return null;
        }
    }
}
