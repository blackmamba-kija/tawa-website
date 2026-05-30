<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Zone extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'name',
        'full_location',
        'description',
        'history',
        'color',
        'gradient',
        'stats',
        'commander_name',
        'commander_rank',
        'commander_bio',
        'commander_office',
        'commander_contact',
        'commander_image',
        'assistants',
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($zone) {
            if (!$zone->slug) {
                $zone->slug = \Illuminate\Support\Str::slug($zone->name);
            }
        });
    }

    protected $casts = [
        'stats' => 'array',
        'assistants' => 'array',
    ];

    public function destinations()
    {
        return $this->hasMany(Destination::class, 'zone_slug', 'slug');
    }
}
