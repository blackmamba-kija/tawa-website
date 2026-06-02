<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Destination;
use App\Models\Publication;
use App\Models\MediaPhoto;
use App\Models\User;
use App\Models\Visitor;
use Carbon\Carbon;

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

            // Visitor Stats (graceful fallback if visitors table doesn't exist yet)
            try {
                $visitor_stats = [
                    'today' => Visitor::whereDate('visited_at', Carbon::today())->count(),
                    'week' => Visitor::where('visited_at', '>=', Carbon::now()->startOfWeek())->count(),
                    'month' => Visitor::where('visited_at', '>=', Carbon::now()->startOfMonth())->count(),
                    'total' => Visitor::count(),
                ];
            } catch (\Exception $e) {
                $visitor_stats = ['today' => 0, 'week' => 0, 'month' => 0, 'total' => 0];
            }
            
            $recent_destinations = Destination::latest()->take(5)->get();
            $recent_publications = Publication::latest()->take(5)->get();
            $board_members = \App\Models\BoardMember::orderBy('is_chairperson', 'desc')->take(20)->get();
            $management_members = \App\Models\ManagementMember::orderBy('id', 'asc')->take(20)->get();

            $zone_stats = \App\Models\Zone::withCount('destinations')->get();
            $user_roles = User::select('role')->get()->groupBy('role')->map->count();

            return view('admin.dashboard.admin', compact('stats', 'visitor_stats', 'recent_destinations', 'recent_publications', 'board_members', 'management_members', 'zone_stats', 'user_roles'));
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
            'zones' => \App\Models\Zone::count(),
        ];

        $zone_distribution = \App\Models\Zone::withCount('destinations')->get()->map(function($z) {
            return [
                'name' => $z->name,
                'slug' => $z->slug,
                'count' => $z->destinations_count
            ];
        });

        return response()->json([
            'success' => true,
            'stats' => $stats,
            'user' => $user,
            'zone_distribution' => $zone_distribution,
            'recent_destinations' => Destination::latest()->take(5)->get(),
            'recent_publications' => Publication::latest()->take(5)->get(),
        ]);
    }
}
