<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Visitor extends Model
{
    protected $fillable = ['ip_address', 'user_agent', 'visited_at'];
    public $timestamps = false;
    protected $casts = [
        'visited_at' => 'datetime',
    ];
}
