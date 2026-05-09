<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HomeSlider extends Model
{
    protected $fillable = [
        'image_path', 'title', 'subtitle', 'link', 'link_text', 'link_2', 'link_2_text', 'sort_order', 'is_active', 'type', 'youtube_url', 'video_path', 'destination_id'
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function destination()
    {
        return $this->belongsTo(Destination::class);
    }

    protected $appends = ['image_path', 'video_path'];

    public function getImagePathAttribute($value)
    {
        if (!$value) return null;
        $value = str_replace(['/storage/', 'storage/'], '', $value);
        return '/assets-media/' . ltrim($value, '/');
    }

    public function getVideoPathAttribute($value)
    {
        if (!$value) return null;
        $value = str_replace(['/storage/', 'storage/'], '', $value);
        return '/assets-media/' . ltrim($value, '/');
    }
}
