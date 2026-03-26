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
}
