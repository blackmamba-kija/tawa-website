<?php

namespace App\Http\Controllers;

use App\Models\TourismPage;
use Illuminate\Http\Request;

class VisitorHubController extends TourismPageController
{
    public function index()
    {
        // Slugs specifically for the Plan Your Visit / Visitor Hub
        $visitorSlugs = ['tariffs', 'park-rules', 'permits-visas', 'overview-2'];
        
        $pages = TourismPage::whereIn('slug', $visitorSlugs)
            ->latest()
            ->get();
            
        return view('admin.visitor_hub.index', compact('pages'));
    }

    // Reuse create, edit, store, update from parent but redirect back to visitor hub index
    public function store(Request $request)
    {
        $response = parent::store($request);
        return redirect()->route('admin.visitor-hub.index')->with('success', 'Visitor Hub page created.');
    }

    public function update(Request $request, TourismPage $tourism)
    {
        // Note: The parent update uses 'tourism' as the parameter name
        $response = parent::update($request, $tourism);
        return redirect()->route('admin.visitor-hub.index')->with('success', 'Visitor Hub page updated.');
    }

    public function destroy(TourismPage $tourism)
    {
        $response = parent::destroy($tourism);
        return redirect()->route('admin.visitor-hub.index')->with('success', 'Visitor Hub page deleted.');
    }
}
