<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Destination;
use App\Models\Publication;
use App\Models\MediaPhoto;
use App\Models\User;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        if ($user->isAdmin()) {
            $stats = [
                'destinations' => Destination::count(),
                'publications' => Publication::count(),
                'media' => MediaPhoto::count(),
                'users' => User::count(),
            ];
            
            $recent_destinations = Destination::latest()->take(5)->get();
            $recent_publications = Publication::latest()->take(5)->get();
            $board_members = \App\Models\BoardMember::orderBy('is_chairperson', 'desc')->take(20)->get();
            $management_members = \App\Models\ManagementMember::orderBy('id', 'asc')->take(20)->get();

            return view('admin.dashboard.admin', compact('stats', 'recent_destinations', 'recent_publications', 'board_members', 'management_members'));
        }

        // Target Destinations for destination_user
        $destinations = $user->destinations;
        $stats = [
            'destinations' => $destinations->count(),
            'gallery_items' => $destinations->sum(function($d) { return $d->gallery()->count(); }),
            'has_news' => $user->hasPermission('manage_news'),
            'has_announcements' => $user->hasPermission('manage_announcements'),
            'has_media' => $user->hasPermission('manage_media'),
            'has_publications' => $user->hasPermission('manage_publications'),
            'has_about' => $user->hasPermission('manage_about'),
        ];

        return view('admin.dashboard.user', compact('stats', 'destinations'));
    }

    public function getStats()
    {
        $user = auth()->user();
        
        $stats = [
            'destinations' => Destination::count(),
            'publications' => Publication::count(),
            'media' => MediaPhoto::count(),
            'users' => User::count(),
        ];

        return response()->json([
            'success' => true,
            'stats' => $stats,
            'user' => $user,
            'recent_destinations' => Destination::latest()->take(5)->get(),
            'recent_publications' => Publication::latest()->take(5)->get(),
        ]);
    }
}
