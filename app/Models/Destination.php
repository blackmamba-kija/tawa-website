<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Destination extends Model
{
    protected $fillable = [
        'name', 'slug', 'image', 'area', 'highlight', 'description', 
        'about_content', 'category', 'is_active', 'sort_order'
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function getImageAttribute($value)
    {
        if (!$value) return null;
        // Strip local dev host if it exists in DB
        $value = str_replace(['http://localhost:8000', 'http://127.0.0.1:8000', '/storage/storage/'], ['', '', '/storage/'], $value);
        if (str_starts_with($value, 'http')) return $value;
        return '/storage/' . ltrim($value, '/');
    }

    public function users()
    {
        return $this->belongsToMany(User::class);
    }

    public function gallery()
    {
        return $this->hasMany(DestinationGallery::class)->orderBy('sort_order');
    }
}
