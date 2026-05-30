<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ManagementMember extends Model
{
    protected $fillable = [
        'name', 'role', 'category', 'image_path', 'sort_order', 'is_active'
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function getImagePathAttribute($value)
    {
        if (!$value) return null;
        $value = preg_replace('#^https?://[^/]+#', '', $value);

        // Static frontend images shouldn't be proxied
        if (str_starts_with(ltrim($value, '/'), 'images/')) {
            return url(ltrim($value, '/'));
        }

        $value = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        return url('assets-media/' . ltrim($value, '/'));
    }
}
