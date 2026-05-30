<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NavbarSetting extends Model
{
    use HasFactory;

    protected $fillable = ['label', 'bg_image'];

    public function getBgImageAttribute($value)
    {
        if (!$value) return null;
        if (str_starts_with($value, 'http')) return $value;
        return "/assets-media/" . $value;
    }
}
