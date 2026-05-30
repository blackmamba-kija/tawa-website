<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DestinationGallery extends Model
{
    protected $table = 'destination_gallery';

    protected $fillable = [
        'destination_id', 'image_path', 'caption', 'sort_order', 'status', 'created_by', 'moderated_by', 'moderated_at'
    ];

    public function getImagePathAttribute($value)
    {
        if (!$value) return null;

        // If already a full URL (old data), strip domain and re-build cleanly
        $value = preg_replace('#^https?://[^/]+#', '', $value);

        // Strip any storage/public/assets-media prefix
        $value = preg_replace('#^/?(storage/|assets-media/|public/)+#', '', $value);
        $value = ltrim($value, '/');

        // Return a full absolute URL via the assets-media proxy
        return url('assets-media/' . $value);
    }

    public function destination()
    {
        return $this->belongsTo(Destination::class);
    }

    public function moderator()
    {
        return $this->belongsTo(User::class, 'moderated_by');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
