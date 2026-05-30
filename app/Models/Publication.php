<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Publication extends Model
{
    protected $fillable = [
        'title', 'slug', 'description', 'category', 'type', 'file_path', 'file_size', 'date', 'year', 'downloads', 'is_active', 'destination_id', 'show_on_main', 'status', 'created_by'
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($pub) {
            if (!$pub->slug) {
                $pub->slug = \Illuminate\Support\Str::slug($pub->title) . '-' . uniqid();
            }
        });
    }

    protected $casts = [
        'is_active' => 'boolean',
        'show_on_main' => 'boolean',
    ];

    public function getFilePathAttribute($value)
    {
        if (!$value) return null;
        $value = str_replace(['http://localhost:8000', 'http://127.0.0.1:8000'], '', $value);
        if (str_starts_with($value, 'http')) return $value;
        $value = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        return '/assets-media/' . ltrim($value, '/');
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
}
