<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MediaVideo extends Model
{
    protected $fillable = [
        'video_url', 'thumbnail', 'title', 'description', 'category', 'is_featured', 'sort_order'
    ];

    protected $casts = [
        'is_featured' => 'boolean',
    ];
}
