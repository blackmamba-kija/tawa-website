<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HomeAbout extends Model
{
    protected $fillable = [
        'title',
        'content',
        'image_1',
        'image_1_slider',
        'image_2',
        'image_3',
    ];

    protected $casts = [
        'image_1_slider' => 'array',
    ];
}
