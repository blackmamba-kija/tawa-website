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

        $pendingNews = NewsEvent::where('status', 'pending')->with(['destination', 'creator'])->latest()->get();
        $pendingAnnouncements = Announcement::where('status', 'pending')->with(['destination', 'creator'])->latest()->get();
        $pendingPublications = Publication::where('status', 'pending')->with(['destination', 'creator'])->latest()->get();
        $pendingDestinations = Destination::where('status', 'pending')->with(['creator'])->latest()->get();
        $pendingMediaPhotos = MediaPhoto::where('status', 'pending')->with(['creator'])->latest()->get();
        $pendingMediaVideos = MediaVideo::where('status', 'pending')->with(['creator'])->latest()->get();
        $pendingGalleryItems = DestinationGallery::where('status', 'pending')->with(['destination', 'creator'])->latest()->get();
        $pendingTestimonials = \App\Models\Testimonial::where('status', 'pending')->with(['creator'])->latest()->get();

        // History: Get recently moderated items (published or rejected)
        $history = collect();

        $models = [
            'news' => NewsEvent::class,
            'announcement' => Announcement::class,
            'publication' => Publication::class,
            'destination' => Destination::class,
            'photo' => MediaPhoto::class,
            'video' => MediaVideo::class,
            'gallery' => DestinationGallery::class,
            'testimonial' => \App\Models\Testimonial::class
        ];

        foreach ($models as $type => $class) {
            try {
                $items = $class::where('status', '!=', 'pending')
                    ->whereNotNull('moderated_at')
                    ->with(['moderator']) // Assuming we add moderator relation to models or just use ID
                    ->latest('moderated_at')
                    ->limit(10)
                    ->get()
                    ->map(function($item) use ($type) {
                        $item->item_type = $type;
                        return $item;
                    });
                $history = $history->concat($items);
            } catch (\Exception $e) {
                // Gracefully handle cases where moderated_at column might be missing
                continue;
            }
        }

        if ($history->isNotEmpty()) {
            $history = $history->sortByDesc('moderated_at')->values();
        }

        return view('admin.moderation.index', compact(
            'pendingNews', 
            'pendingAnnouncements', 
            'pendingPublications', 
            'pendingDestinations',
            'pendingMediaPhotos',
            'pendingMediaVideos',
            'pendingGalleryItems',
            'pendingTestimonials',
            'history'
        ));
    }

    public function approve(Request $request, $type, $id)
    {
        if (!auth()->user()->isAdmin()) abort(403);

        $model = $this->getModel($type, $id);
        
        if ($model) {
            $model->status = 'published';
            
            // Check if moderation columns exist before assigning
            if (\Illuminate\Support\Facades\Schema::hasColumn($model->getTable(), 'moderated_by')) {
                $model->moderated_by = auth()->id();
                $model->moderated_at = now();
            }
            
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
            
            if (\Illuminate\Support\Facades\Schema::hasColumn($model->getTable(), 'moderated_by')) {
                $model->moderated_by = auth()->id();
                $model->moderated_at = now();
            }
            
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
