<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Destination;
use App\Models\NewsEvent;
use App\Models\Publication;
use App\Models\Zone;

class SearchController extends Controller
{
    public function search(Request $request)
    {
        // Sanitize: strip HTML tags, cap at 100 chars to prevent ReDoS/data-scraping via LIKE
        $raw   = $request->query('q', '');
        $query = substr(strip_tags(trim($raw)), 0, 100);

        if (strlen($query) < 2) {
            return response()->json([
                'destinations' => [],
                'news'         => [],
                'publications' => [],
                'zones'        => []
            ]);
        }

        // Select only safe, necessary columns (never expose internal fields)
        $destinations = Destination::select('id', 'name', 'slug', 'region', 'cover_image')
            ->where(function ($q) use ($query) {
                $q->where('name', 'LIKE', "%{$query}%")
                  ->orWhere('region', 'LIKE', "%{$query}%");
            })
            ->where('is_active', true)
            ->take(10)
            ->get();

        $news = NewsEvent::select('id', 'title', 'slug', 'image', 'published_at')
            ->where('title', 'LIKE', "%{$query}%")
            ->where('is_published', true)
            ->where('status', 'published')
            ->latest()
            ->take(10)
            ->get();

        $publications = Publication::select('id', 'title', 'slug', 'category', 'type', 'year')
            ->where(function ($q) use ($query) {
                $q->where('title', 'LIKE', "%{$query}%")
                  ->orWhere('category', 'LIKE', "%{$query}%");
            })
            ->where('is_active', true)
            ->take(10)
            ->get();

        $zones = Zone::select('id', 'name', 'slug', 'full_location', 'hq_city')
            ->where(function ($q) use ($query) {
                $q->where('name', 'LIKE', "%{$query}%")
                  ->orWhere('full_location', 'LIKE', "%{$query}%");
            })
            ->take(10)
            ->get();

        return response()->json([
            'destinations' => $destinations,
            'news'         => $news,
            'publications' => $publications,
            'zones'        => $zones
        ]);
    }
}
