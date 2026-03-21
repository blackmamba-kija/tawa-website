<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FooterDetail extends Model
{
    protected $fillable = [
        'address', 'phone', 'email', 'facebook', 'twitter', 'instagram', 'youtube', 'footer_text', 'quick_links', 'top_reserves', 'footer_image_path'
    ];

    protected $casts = [
        'quick_links' => 'json',
        'top_reserves' => 'json',
    ];
}
