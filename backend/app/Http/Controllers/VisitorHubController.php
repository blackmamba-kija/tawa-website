<?php

namespace App\Http\Controllers;

use App\Models\TourismPage;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class VisitorHubController extends Controller
{
    /**
     * Display the Plan to Visit & Visitor Hub management console.
     */
    public function index()
    {
        // Ensure standard core sections always exist with rich defaults
        $this->ensureDefaultSections();

        // Slugs specifically for Plan Your Visit & Visitor Hub
        $coreSlugs = ['plan-visit', 'tariffs', 'park-rules', 'permits-visas', 'fee-calculator'];

        $pages = TourismPage::whereIn('slug', $coreSlugs)
            ->get()
            ->sortBy(function ($p) use ($coreSlugs) {
                $idx = array_search($p->slug, $coreSlugs);
                return $idx !== false ? $idx : 999;
            });

        // Any additional custom topics created by staff
        $excludeSlugs = array_merge($coreSlugs, ['overview', 'activities', 'products', 'hunting', 'photographic', 'overview-2']);
        $extras = TourismPage::whereNotIn('slug', $excludeSlugs)
            ->latest()
            ->get();

        return view('admin.visitor_hub.index', compact('pages', 'extras'));
    }

    /**
     * Show creation form for a new Plan to Visit / Hub section.
     */
    public function create()
    {
        return view('admin.tourism.create');
    }

    /**
     * Store a newly created section.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'title'                  => 'required|string|max:255',
            'content'                => 'nullable|string',
            'status'                 => 'required|in:published,draft',
            'image'                  => 'nullable|image|max:10240',
            'meta_description'       => 'nullable|string|max:500',
            'slug'                   => 'nullable|string|max:255',
            'rates'                  => 'nullable|array',
            'tariff_photos.*'        => 'nullable|image|max:10240',
            'tariff_photo_titles.*'  => 'nullable|string|max:255',
            'tariff_photo_captions.*'=> 'nullable|string|max:500',
        ]);

        $baseSlug = ($request->slug && $request->slug !== 'custom')
            ? $request->slug
            : Str::slug($request->title);

        $slug = $baseSlug;
        $i = 2;
        while (TourismPage::where('slug', $slug)->exists()) {
            $slug = $baseSlug . '-' . $i++;
        }
        $data['slug'] = $slug;

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('tourism', 'public');
        }

        $rates = $request->input('rates');
        unset($data['rates']);

        $page = new TourismPage($data);
        if ($rates) {
            $page->setRatesAttribute($rates);
        }
        $page->save();

        // Handle uploaded tariff photos
        $page->syncTariffPhotos($request, 'tourism/tariffs');
        $page->save();

        return redirect()->route('admin.visitor-hub.index')->with('success', 'Plan to Visit section created successfully.');
    }

    /**
     * Show edit form for a section.
     */
    public function edit($id)
    {
        $page = TourismPage::findOrFail($id);
        return view('admin.tourism.edit', compact('page'));
    }

    /**
     * Update an existing section.
     */
    public function update(Request $request, $id)
    {
        $page = TourismPage::findOrFail($id);

        $data = $request->validate([
            'title'                  => 'required|string|max:255',
            'content'                => 'nullable|string',
            'status'                 => 'required|in:published,draft',
            'image'                  => 'nullable|image|max:10240',
            'meta_description'       => 'nullable|string|max:500',
            'slug'                   => 'nullable|string|max:255',
            'rates'                  => 'nullable|array',
            'tariff_photos.*'        => 'nullable|image|max:10240',
            'tariff_photo_titles.*'  => 'nullable|string|max:255',
            'tariff_photo_captions.*'=> 'nullable|string|max:500',
            'remove_photos'          => 'nullable|array',
            'existing_photos'        => 'nullable|array',
        ]);

        if ($request->filled('slug') && $request->slug !== 'custom') {
            $baseSlug = $request->slug;
        } else {
            $baseSlug = $page->slug ?: Str::slug($request->title);
        }

        $slug = $baseSlug;
        $i = 2;
        while (TourismPage::where('slug', $slug)->where('id', '!=', $page->id)->exists()) {
            $slug = $baseSlug . '-' . $i++;
        }
        $data['slug'] = $slug;

        if ($request->hasFile('image')) {
            if ($page->image) {
                Storage::disk('public')->delete($page->image);
            }
            $data['image'] = $request->file('image')->store('tourism', 'public');
        }

        $rates = $request->input('rates');
        unset($data['rates']);

        if ($rates) {
            $page->setRatesAttribute($rates);
            $data['content'] = $page->content;
        }

        // Synchronize tariff photos (uploads, deletions, metadata)
        $page->syncTariffPhotos($request, 'tourism/tariffs');
        $data['photos'] = $page->photos;
        $data['content'] = $page->content;

        $page->update($data);

        return redirect()->route('admin.visitor-hub.index')->with('success', 'Section "' . $page->title . '" and Tariff Photos updated successfully.');
    }

    /**
     * Remove a custom section.
     */
    public function destroy($id)
    {
        $page = TourismPage::findOrFail($id);
        if ($page->image) {
            Storage::disk('public')->delete($page->image);
        }
        $page->delete();

        return redirect()->route('admin.visitor-hub.index')->with('success', 'Section deleted successfully.');
    }

    /**
     * Automatically ensure all required Plan to Visit core sections exist in DB.
     */
    private function ensureDefaultSections(): void
    {
        $defaults = [
            'plan-visit' => [
                'title'            => 'Plan Your Travel',
                'meta_description' => 'Everything you need — tariffs, park rules, permits, and an interactive fee estimator.',
                'status'           => 'published',
                'content'          => 'Visitor Handbook: Plan your safari travel across Tanzania Wildlife Management Authority reserves. Detailed entry tariffs, regulations, safety codes, permit clearances, and an interactive fee calculator are provided for all local and international visitors.',
            ],
            'tariffs' => [
                'title'            => 'Conservation Tariffs & Fees',
                'meta_description' => 'Complete breakdown of conservation fees, camping, vehicle entry, and activity costs.',
                'status'           => 'published',
                'content'          => '<table class="w-full text-left border-collapse">
    <thead>
        <tr class="bg-muted/50 border-b border-border">
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">Category</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">East African (TZS)</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">Residents (USD)</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">Non-Citizens (USD)</th>
        </tr>
    </thead>
    <tbody>
        <tr class="border-b border-border/50 hover:bg-muted/20 transition-colors">
            <td class="p-4 font-bold text-foreground">Adult (Above 16 years)</td>
            <td class="p-4 font-semibold">10,000</td>
            <td class="p-4 font-semibold">$15</td>
            <td class="p-4 font-semibold">$30</td>
        </tr>
        <tr class="border-b border-border/50 hover:bg-muted/20 transition-colors">
            <td class="p-4 font-bold text-foreground">Child (Between 5 - 15 years)</td>
            <td class="p-4 font-semibold">2,000</td>
            <td class="p-4 font-semibold">$5</td>
            <td class="p-4 font-semibold">$10</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
            <td class="p-4 font-bold text-foreground">Children (Below 5 years)</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
        </tr>
    </tbody>
</table>
<br>
1. Camping Fees: Special campsite fees: TZS 15,000 (EAC), $50 (Non-resident) per person/night. Public campsites: TZS 5,900 (EAC), $35.40 (Non-resident).
2. Vehicle Entry: Light vehicles (<2 tonnes): TZS 11,800 (Local) / $47.20 (Foreign). Medium safari vehicles (2-7 tonnes): TZS 23,600 / $118.00. Heavy buses (>7 tonnes): TZS 59,000 / $236.00.
3. Guided Walking Safaris: Short walking safaris: TZS 11,800 (Citizen) / $23.60 (Foreigner). Specialized extended hikes require armed ranger escort.
4. Filming & Commercial Photography: Commercial film production: $250 - $1,000 per day subject to prior ministerial and zonal clearance.
<br>
<p><strong>Note on Taxes & Regulations:</strong> All conservation entry and camping fees are subject to 18% VAT where applicable. Tariffs may vary slightly depending on the specific Game Reserve, Game Controlled Area, or Wildlife Management Area (WMA). Night game drives and sport hunting require dedicated permits approved by the Zonal Authority prior to arrival.</p>',
            ],
            'park-rules' => [
                'title'            => 'Park Rules & Guidelines',
                'meta_description' => 'Essential safety guidelines and conservation rules before entering any protected area.',
                'status'           => 'published',
                'content'          => '1. General Conduct: Do not alight from your vehicle except at explicitly designated picnic sites or observation points.
2. Speed Limits: Maintain a maximum speed limit of 50 km/h within protected areas to prevent wildlife accidents and dust disturbance.
3. Wildlife Protection: Do not harass, feed, provoke, or severely disturb animals in any way. Keep a respectful distance at all times.
4. Driving Hours: Game drives are strictly restricted between 6:00 AM and 7:00 PM unless in possession of an authorized night drive permit.
5. Waste Management: Carry all trash and non-biodegradable waste out of the reserve. Littering attracts strict statutory penalties.
6. Drone Prohibition: Unmanned aerial vehicles (drones) are strictly prohibited in all TAWA protected areas without advance written approval from the Authority.
7. Off-Road Driving: Stay on designated tracks. Off-road driving damages fragile habitats and is strictly punishable by law.
8. Noise Control: Keep noise levels to a minimum. Radios, loud musical instruments, and unnecessary hooting are prohibited.',
            ],
            'permits-visas' => [
                'title'            => 'Permits & Visas Requirements',
                'meta_description' => 'Hunting permits, filming permits, and general tourism entry documentation requirements.',
                'status'           => 'published',
                'content'          => '1. Tourism Entry Permits: Standard entry permits can be acquired at zonal gates or pre-booked online through the TAWA electronic portal. Valid passport or national identification is required upon arrival.
2. Filming & Documentary Permits: Commercial cinematography, documentary production, and aerial filming require official clearance from TAWA HQ and the Ministry of Information prior to equipment importation.
3. Scientific Research Permits: Ecological, botanical, and zoological research proposals must be vetted by the TAWA Conservation Science Directorate and COSTECH prior to field commencement.
4. Regulated Sport Hunting Licenses: Hunting safaris operate strictly within designated hunting concessions under annual quota oversight. Licensed outfitters and professional hunters must accompany all hunting expeditions.
5. Concession & Special Activity Permits: Hot air ballooning, water sport activities, and private concession setups require specialized authorization from the Director General.',
            ],
            'fee-calculator' => [
                'title'            => 'Fee Calculator & Estimator',
                'meta_description' => 'Get an instant estimate for your trip cost — select activities, group size, and duration.',
                'status'           => 'published',
                'content'          => '1. Calculator Overview: Use our dynamic online calculator to obtain accurate estimates for park entry, overnight camping, walking safaris, and vehicle permits.
2. Currency Modes: Estimates are computed in both Tanzanian Shillings (TZS) for domestic visitors and US Dollars (USD) for international tourists.
3. Tax Reference: Calculations automatically apply current government conservation fees and indicate where statutory VAT applies.',
            ],
        ];

        foreach ($defaults as $slug => $data) {
            if (!TourismPage::where('slug', $slug)->exists()) {
                TourismPage::create(array_merge($data, ['slug' => $slug]));
            }
        }
    }
}
