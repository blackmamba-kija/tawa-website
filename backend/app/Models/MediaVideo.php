<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MediaVideo extends Model
{
    protected $fillable = [
        'video_url', 'video_file_path', 'is_youtube', 'thumbnail', 'title', 'description', 'category', 'is_featured', 'sort_order', 'status', 'created_by', 'moderated_by', 'moderated_at'
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'is_youtube' => 'boolean',
    ];

    public function getThumbnailAttribute($value)
    {
        if (!$value) {
            if ($this->is_youtube && $this->video_url) {
                preg_match('/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i', $this->video_url, $match);
                if (isset($match[1])) {
                    return "https://img.youtube.com/vi/{$match[1]}/hqdefault.jpg";
                }
            }
            return null;
        }
        $value = str_replace(['http://localhost:8000', 'http://127.0.0.1:8000'], '', $value);
        if (str_starts_with($value, 'http')) return $value;
        $value = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $value);
        return '/assets-media/' . ltrim($value, '/');
    }

    public function getVideoFilePathAttribute($value)
    {
        if (!$value) return null;
        $value = str_replace(['http://localhost:8000', 'http://127.0.0.1:8000', '/storage/'], '', $value);
        if (str_starts_with($value, 'http')) return $value;
        return '/assets-media/' . ltrim($value, '/');
    }
    public function moderator()
    {
        return $this->belongsTo(User::class, 'moderated_by');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
