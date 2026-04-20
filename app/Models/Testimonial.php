<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    protected $fillable = ['name', 'country', 'content', 'rating', 'status', 'moderated_by', 'moderated_at'];

    public function moderator()
    {
        return $this->belongsTo(User::class, 'moderated_by');
    }
}
