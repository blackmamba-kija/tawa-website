<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Announcement extends Model
{
    protected $fillable = [
        'title', 'content', 'image_path', 'author', 'type', 'is_active', 'start_date', 'end_date'
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'is_active' => 'boolean',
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
