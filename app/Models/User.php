<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'zone_slug',
        'avatar',
        'is_active',
        'permissions',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_active' => 'boolean',
            'permissions' => 'array',
        ];
    }

    public function destinations()
    {
        return $this->belongsToMany(Destination::class);
    }

    public function isAdmin()
    {
        return $this->role === 'admin';
    }

    public function hasPermission($module)
    {
        if ($this->role === 'admin') return true;

        // Automatically allow destination management and media tools if user is assigned to any destination
        if (in_array($module, ['manage_destinations', 'manage_news', 'manage_announcements', 'manage_publications', 'manage_media'])) {
            if ($this->destinations()->count() > 0) {
                return true;
            }
        }

        $perms = $this->permissions ?? [];
        return in_array($module, $perms);
    }
}
