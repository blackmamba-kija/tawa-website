<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DestinationGallery extends Model
{
    protected $table = 'destination_gallery';

    protected $fillable = [
        'destination_id', 'image_path', 'caption', 'sort_order'
    ];

    public function getImagePathAttribute($value)
    {
        if (!$value) return null;

        // Strip any full domain/protocol prefix
        $value = preg_replace('#^https?://[^/]+#', '', $value);

        // Strip leading /storage, /public, /assets-media prefixes
        $value = preg_replace('#^/?(storage/|public/|assets-media/)+#', '', $value);

        // Return full proxy URL
        return url('assets-media/' . ltrim($value, '/'));
    }

    public function destination()
    {
        return $this->belongsTo(Destination::class);
    }
}
