<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Announcement extends Model
{
    protected $fillable = [
        'title', 'content', 'image_path', 'author', 'type', 'is_active', 'is_featured', 'start_date', 'end_date', 'destination_id'
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'is_active' => 'boolean',
        'is_featured' => 'boolean',
    ];

    protected $appends = ['image_path'];

    public function getImagePathAttribute($value)
    {
        if (!$value) {
            // Check if it's being accessed as a new attribute or original column
            $value = $this->attributes['image_path'] ?? null;
        }
        
        if (!$value) return null;
        
        $value = str_replace(['http://localhost:8000', 'http://127.0.0.1:8000'], '', $value);
        if (str_starts_with($value, 'http')) return $value;
        $value = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        return url('assets-media/' . ltrim($value, '/'));
    }
}
