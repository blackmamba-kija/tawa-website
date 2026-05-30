<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    protected $fillable = ['name', 'country', 'content', 'rating', 'status', 'created_by', 'moderated_by', 'moderated_at'];
 
    public function moderator()
    {
        return $this->belongsTo(User::class, 'moderated_by');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
