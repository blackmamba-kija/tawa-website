<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NewsEvent extends Model
{
    protected $fillable = [
        'title', 'slug', 'category', 'content', 'date', 'image', 'is_published', 'is_featured', 'destination_id', 'show_on_main', 'status', 'created_by'
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($news) {
            if (!$news->slug) {
                $news->slug = \Illuminate\Support\Str::slug($news->title) . '-' . uniqid();
            }
        });
    }

    protected $casts = [
        'date' => 'date',
        'is_published' => 'boolean',
        'is_featured' => 'boolean',
        'destination_id' => 'integer',
        'show_on_main' => 'boolean',
    ];

    public function getImageAttribute($value)
    {
        if (!$value) return null;
        
        // Clean path
        $clean = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        
        // If it's a direct URL (e.g. unsplash), return it
        if (str_starts_with($value, 'http')) return $value;

        // Static frontend images
        if (str_starts_with(ltrim($clean, '/'), 'images/')) {
            return url(ltrim($clean, '/'));
        }
        
        // Use the robust assets-media proxy for maximum compatibility
        return url('assets-media/' . ltrim($clean, '/'));
    }

    public function destination()
    {
        return $this->belongsTo(Destination::class);
    }

    public function moderator()
    {
        return $this->belongsTo(User::class, 'moderated_by');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function gallery()
    {
        return $this->hasMany(NewsGallery::class, 'news_event_id');
    }
}
