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
        $query = $request->query('q');

        if (!$query || strlen($query) < 2) {
            return response()->json([
                'destinations' => [],
                'news' => [],
                'publications' => [],
                'zones' => []
            ]);
        }

        $destinations = Destination::where(function($q) use ($query) {
                $q->where('name', 'LIKE', "%{$query}%")
                  ->orWhere('description', 'LIKE', "%{$query}%");
            })
            ->where('is_active', true)
            ->get();

        $news = NewsEvent::where(function($q) use ($query) {
                $q->where('title', 'LIKE', "%{$query}%")
                  ->orWhere('content', 'LIKE', "%{$query}%");
            })
            ->where('is_published', true)
            ->get();

        $publications = Publication::where(function($q) use ($query) {
                $q->where('title', 'LIKE', "%{$query}%")
                  ->orWhere('description', 'LIKE', "%{$query}%");
            })
            ->where('is_active', true)
            ->get();
            
        $zones = Zone::where(function($q) use ($query) {
                $q->where('name', 'LIKE', "%{$query}%")
                  ->orWhere('full_location', 'LIKE', "%{$query}%");
            })
            ->get();

        return response()->json([
            'destinations' => $destinations,
            'news' => $news,
            'publications' => $publications,
            'zones' => $zones
        ]);
    }
}
