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

    public function getFooterImagePathAttribute($value)
    {
        if (!$value) return null;
        $value = str_replace(['http://localhost:8000', 'http://127.0.0.1:8000'], '', $value);
        if (str_starts_with($value, 'http')) return $value;
        $value = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        return '/assets-media/' . ltrim($value, '/');
    }
}
