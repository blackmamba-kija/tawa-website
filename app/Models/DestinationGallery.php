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
        $value = preg_replace('#^https?://[^/]+#', '', $value);
        $value = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        return url('assets-media/' . ltrim($value, '/'));
    }

    public function destination()
    {
        return $this->belongsTo(Destination::class);
    }
}
