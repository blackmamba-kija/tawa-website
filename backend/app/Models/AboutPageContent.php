<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AboutPageContent extends Model
{
    protected $fillable = [
        'intro_text',
        'vision_text',
        'mission_text',
        'history_text',
        'established_year',
        'legal_status',
        'managed_area',
        'core_values',
        'mandate',
        'org_structure_image',
    ];

    public function getOrgStructureImageAttribute($value)
    {
        if (!$value) return null;
        $value = str_replace(['http://localhost:8000', 'http://127.0.0.1:8000'], '', $value);
        if (str_starts_with($value, 'http')) return $value;
        $value = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        return '/assets-media/' . ltrim($value, '/');
    }
}
