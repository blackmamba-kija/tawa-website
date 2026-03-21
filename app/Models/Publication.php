<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Publication extends Model
{
    protected $fillable = [
        'title', 'slug', 'description', 'category', 'type', 'file_path', 'file_size', 'date', 'year', 'downloads', 'is_active'
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];
}
