<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Destination extends Model
{
    protected $fillable = [
        'name', 'slug', 'image', 'area', 'highlight', 'description', 
        'about_content', 'category', 'is_active', 'is_featured', 'sort_order',
        'tours', 'attractions', 'contact_phone', 'contact_email', 'zone_slug', 'safari_bg', 'status', 'moderated_by', 'moderated_at'
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($model) {
            if (!$model->slug) {
                $model->slug = \Illuminate\Support\Str::slug($model->name);
            }
        });
    }

    protected $casts = [
        'is_active' => 'boolean',
        'is_featured' => 'boolean',
        'tours' => 'array',
        'attractions' => 'array',
    ];

    public function getImageAttribute($value)
    {
        if (!$value) return null;

        // Strip any full domain/protocol prefix more generically
        $value = preg_replace('#^https?://[^/]+#', '', $value);

        // Strip leading /storage, /public, /assets-media prefixes (any combination/order)
        $value = preg_replace('#^/?(storage/|public/|assets-media/)+#', '', $value);

        // Return full proxy URL using current host
        return url('assets-media/' . ltrim($value, '/'));
    }

    public function getSafariBgAttribute($value)
    {
        if (!$value) return null;
        $value = preg_replace('#^https?://[^/]+#', '', $value);
        $value = preg_replace('#^/?(storage/|public/|assets-media/)+#', '', $value);
        return url('assets-media/' . ltrim($value, '/'));
    }

    public function users()
    {
        return $this->belongsToMany(User::class);
    }

    public function gallery()
    {
        return $this->hasMany(DestinationGallery::class)->orderBy('sort_order');
    }

    public function news()
    {
        return $this->hasMany(NewsEvent::class)->orderBy('date', 'desc');
    }

    public function publications()
    {
        return $this->hasMany(Publication::class)->orderBy('created_at', 'desc');
    }

    public function broadcasts()
    {
        return $this->hasMany(Announcement::class)->orderBy('created_at', 'desc');
    }

    public function moderator()
    {
        return $this->belongsTo(User::class, 'moderated_by');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
