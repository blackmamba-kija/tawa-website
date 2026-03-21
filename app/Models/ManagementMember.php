<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ManagementMember extends Model
{
    protected $fillable = [
        'name', 'role', 'category', 'image_path', 'sort_order'
    ];
}
