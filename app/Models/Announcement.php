<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Announcement extends Model
{
    protected $fillable = [
        'title', 'content', 'image_path', 'author', 'type', 'is_active', 'is_featured', 'start_date', 'end_date', 'destination_id', 'show_on_main', 'status', 'created_by'
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'is_active' => 'boolean',
        'is_featured' => 'boolean',
        'show_on_main' => 'boolean',
    ];

    protected $appends = ['image_path'];

    public function getImagePathAttribute($value)
    {
        if (!$value) {
            // Check if it's being accessed as a new attribute or original column
            $value = $this->attributes['image_path'] ?? null;
        }
        
        if (!$value) return null;
        
        $clean = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        if (str_starts_with($value, 'http')) return $value;
        
        return url('storage/' . ltrim($clean, '/'));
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
