<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BoardMember extends Model
{
    protected $fillable = [
        'name', 'role', 'image_path', 'sort_order', 'is_chairperson', 'is_secretary', 'is_active'
    ];

    protected $casts = [
        'is_chairperson' => 'boolean',
        'is_secretary' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function getImagePathAttribute($value)
    {
        if (!$value) return null;
        $value = str_replace(['http://localhost:8000', 'http://127.0.0.1:8000'], '', $value);
        if (str_starts_with($value, 'http')) return $value;

        // Static frontend images shouldn't be proxied
        if (str_starts_with(ltrim($value, '/'), 'images/')) {
            return url(ltrim($value, '/'));
        }

        $value = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        return url('assets-media/' . ltrim($value, '/'));
    }
}
