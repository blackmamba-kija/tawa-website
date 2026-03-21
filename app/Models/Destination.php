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

    public function users()
    {
        return $this->belongsToMany(User::class);
    }

    public function gallery()
    {
        return $this->hasMany(DestinationGallery::class)->orderBy('sort_order');
    }
}
