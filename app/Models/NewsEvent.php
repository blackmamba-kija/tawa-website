<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NewsEvent extends Model
{
    protected $fillable = [
        'title', 'slug', 'content', 'image', 'category', 'date', 'is_published', 'destination_id'
    ];

    protected $casts = [
        'date' => 'date',
        'is_published' => 'boolean',
    ];

    public function getImageAttribute($value)
    {
        if (!$value) return null;
        $value = str_replace(['http://localhost:8000', 'http://127.0.0.1:8000'], '', $value);
        if (str_starts_with($value, 'http')) return $value;

        // Static frontend images shouldn't be proxied
        if (str_starts_with(ltrim($value, '/'), 'images/')) {
            return '/' . ltrim($value, '/');
        }
        
        $value = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        return '/assets-media/' . ltrim($value, '/');
    }
}
