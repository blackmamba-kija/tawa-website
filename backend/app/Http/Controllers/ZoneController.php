<?php

namespace App\Http\Controllers;

use App\Models\Zone;
use App\Models\Destination;
use Illuminate\Http\Request;

class ZoneController extends Controller
{
    public function index()
    {
        // Auto-seed default zones if the table is empty
        if (Zone::count() === 0) {
            $defaultZones = [
                ['slug' => 'northern', 'name' => 'Northern Zone', 'full_location' => 'Arusha, Kilimanjaro & Manyara Regions'],
                ['slug' => 'southern', 'name' => 'Southern Zone', 'full_location' => 'Lindi, Mtwara & Ruvuma Regions'],
                ['slug' => 'eastern', 'name' => 'Eastern Zone', 'full_location' => 'Morogoro & Pwani Regions'],
                ['slug' => 'western', 'name' => 'Western Zone', 'full_location' => 'Kigoma, Rukwa & Tabora Regions'],
                ['slug' => 'lake', 'name' => 'Lake Zone', 'full_location' => 'Mwanza, Geita, Kagera, Mara, Shinyanga & Simiyu Regions'],
                ['slug' => 'central', 'name' => 'Central Zone', 'full_location' => 'Dodoma & Singida Regions'],
                ['slug' => 'southern-highlands', 'name' => 'Southern Highlands Zone', 'full_location' => 'Iringa, Mbeya, Njombe & Songwe Regions'],
                ['slug' => 'southern-eastern', 'name' => 'Southern Eastern Zone', 'full_location' => 'Pwani, Morogoro, Tanga, Lindi, Mtwara & Ruvuma Regions'],
                ['slug' => 'special', 'name' => 'Special Zone', 'full_location' => 'Dar es Salaam Region'],
            ];
            foreach ($defaultZones as $z) {
                Zone::create($z);
            }
        }

        $user = auth()->user();
        
        $zones = collect();
        if ($user->isAdmin()) {
            $zones = Zone::orderBy('name')->get();
        } elseif ($user->zone_slug) {
            $zones = Zone::where('slug', $user->zone_slug)->get();
        }

        // We fetch the destinations this user has access to display in the dropdown later or let the destination tab handle it
        // The user wants "drop down to select the protected area founfd on zone" inside the Zone management page.
        $destinations = collect();
        if ($user->isAdmin()) {
            $destinations = Destination::orderBy('name')->get();
        } elseif ($user->zone_slug) {
            $destinations = Destination::where('zone_slug', $user->zone_slug)->orderBy('name')->get();
        }

        return view('admin.zones.index', compact('zones', 'destinations'));
    }

    public function edit(Zone $zone)
    {
        $user = auth()->user();
        if (!$user->isAdmin()) {
            if ($zone->slug !== $user->zone_slug) {
                abort(403);
            }
        }

        return view('admin.zones.edit', compact('zone'));
    }

    public function update(Request $request, Zone $zone)
    {
        $user = auth()->user();
        if (!$user->isAdmin() && $zone->slug !== $user->zone_slug) {
            abort(403);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'full_location' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'history' => 'nullable|string',
            'commander_name' => 'nullable|string|max:255',
            'commander_rank' => 'nullable|string|max:255',
            'commander_bio' => 'nullable|string',
            'commander_office' => 'nullable|string|max:255',
            'commander_contact' => 'nullable|string|max:255',
        ]);

        if ($request->hasFile('commander_image')) {
            $path = $request->file('commander_image')->store('zones', 'public');
            $zone->commander_image = $path;
        }

        $assistants = $zone->assistants ?? [];
        if ($request->has('assistants') && is_array($request->assistants)) {
            $newAssistants = [];
            foreach ($request->assistants as $index => $accData) {
                $acc = [
                    'name' => $accData['name'] ?? '',
                    'role' => $accData['role'] ?? '',
                    'image' => $assistants[$index]['image'] ?? null, // keep old if exists
                ];
                
                if ($request->hasFile("assistants.{$index}.image")) {
                    $acc['image'] = $request->file("assistants.{$index}.image")->store('zones/assistants', 'public');
                }
                
                // Only save if it has a name
                if (!empty($acc['name'])) {
                    $newAssistants[] = $acc;
                }
            }
            $zone->assistants = $newAssistants;
        }

        $zone->update($request->only([
            'name', 'full_location', 'description', 'history',
            'commander_name', 'commander_rank', 'commander_bio', 'commander_office', 'commander_contact'
        ]));

        // Ensure assistants are saved if they were set manually
        $zone->save();

        return redirect()->route('admin.zones.index')->with('success', 'Zone details updated successfully.');
    }
}
