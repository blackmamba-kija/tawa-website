<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InvestmentPage extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'content',
        'image',
        'meta_description',
        'status',
    ];

    protected $casts = [
        'status' => 'string',
    ];
}
