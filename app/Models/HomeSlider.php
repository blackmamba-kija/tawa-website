<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HomeSlider extends Model
{
    protected $fillable = [
        'image_path', 'title', 'subtitle', 'link', 'sort_order', 'is_active', 'type', 'youtube_url', 'video_path', 'destination_id'
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function destination()
    {
        return $this->belongsTo(Destination::class);
    }
}
