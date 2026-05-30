<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NewsGallery extends Model
{
    protected $table = 'news_gallery';

    protected $fillable = [
        'news_event_id', 'image_path', 'caption', 'sort_order'
    ];

    public function getImagePathAttribute($value)
    {
        if (!$value) return null;

        // Clean path
        $clean = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        
        // If it's a direct URL (e.g. unsplash), return it
        if (str_starts_with($value, 'http')) return $value;

        // Use the robust assets-media proxy for maximum compatibility
        return url('assets-media/' . ltrim($clean, '/'));
    }

    public function newsEvent()
    {
        return $this->belongsTo(NewsEvent::class);
    }
}
