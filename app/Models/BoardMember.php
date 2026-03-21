<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BoardMember extends Model
{
    protected $fillable = [
        'name', 'role', 'image_path', 'sort_order', 'is_chairperson', 'is_secretary'
    ];

    protected $casts = [
        'is_chairperson' => 'boolean',
        'is_secretary' => 'boolean',
    ];
}
