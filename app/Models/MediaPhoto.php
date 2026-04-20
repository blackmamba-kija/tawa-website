<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MediaPhoto extends Model
{
    protected $fillable = [
        'image_path', 'title', 'caption', 'category', 'is_featured', 'sort_order', 'status', 'created_by'
    ];

    protected $casts = [
        'is_featured' => 'boolean',
    ];

    public function getImagePathAttribute($value)
    {
        if (!$value) return null;
        $value = preg_replace('#^https?://[^/]+#', '', $value);
        $value = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        return url('assets-media/' . ltrim($value, '/'));
    }
}
