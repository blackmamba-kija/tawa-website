<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MediaPhoto extends Model
{
    protected $fillable = [
        'image_path', 'title', 'caption', 'category', 'is_featured', 'sort_order'
    ];

    protected $casts = [
        'is_featured' => 'boolean',
    ];

    public function getImagePathAttribute($value)
    {
        if (!$value) return null;
        // Strip local dev host if it exists in DB
        $value = str_replace(['http://localhost:8000', 'http://127.0.0.1:8000', '/storage/storage/'], ['', '', '/storage/'], $value);
        if (str_starts_with($value, 'http')) return $value;
        return '/storage/' . ltrim($value, '/');
    }
}
