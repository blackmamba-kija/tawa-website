<?php

namespace App\Http\Controllers;

use App\Models\TourismPage;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class TourismPageController extends Controller
{
    public function index()
    {
        $visitorSlugs = ['tariffs', 'park-rules', 'permits-visas', 'overview-2', 'fee-calculator', 'plan-visit'];
        $pages = TourismPage::whereNotIn('slug', $visitorSlugs)->latest()->get();
        return view('admin.tourism.index', compact('pages'));
    }

    public function create()
    {
        return view('admin.tourism.create');
    }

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

        $page->syncTariffPhotos($request, 'tourism/tariffs');
        $page->save();

        return redirect()->route('admin.tourism.index')->with('success', 'Tourism page created successfully.');
    }

    public function edit(TourismPage $tourism)
    {
        return view('admin.tourism.edit', ['page' => $tourism]);
    }

    public function update(Request $request, TourismPage $tourism)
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
            'remove_photos'          => 'nullable|array',
            'existing_photos'        => 'nullable|array',
        ]);

        $baseSlug = ($request->slug && $request->slug !== 'custom')
            ? $request->slug
            : Str::slug($request->title);

        $slug = $baseSlug;
        $i = 2;
        while (TourismPage::where('slug', $slug)->where('id', '!=', $tourism->id)->exists()) {
            $slug = $baseSlug . '-' . $i++;
        }
        $data['slug'] = $slug;

        if ($request->hasFile('image')) {
            if ($tourism->image) {
                Storage::disk('public')->delete($tourism->image);
            }
            $data['image'] = $request->file('image')->store('tourism', 'public');
        }

        $rates = $request->input('rates');
        unset($data['rates']);

        if ($rates) {
            $tourism->setRatesAttribute($rates);
            $data['content'] = $tourism->content;
        }

        $tourism->syncTariffPhotos($request, 'tourism/tariffs');
        $data['photos'] = $tourism->photos;
        $data['content'] = $tourism->content;

        $tourism->update($data);

        return redirect()->route('admin.tourism.index')->with('success', 'Tourism page updated successfully.');
    }

    public function destroy(TourismPage $tourism)
    {
        if ($tourism->image) {
            Storage::disk('public')->delete($tourism->image);
        }
        $tourism->delete();
        return redirect()->route('admin.tourism.index')->with('success', 'Tourism page deleted.');
    }

    // API: Return all published tourism pages
    public function getApiData()
    {
        return response()->json(TourismPage::where('status', 'published')->get());
    }

    // API: Return current calculator rates matrix
    public function getCalculatorRates()
    {
        // Check for tariffs or fee-calculator page with configured rates
        $page = TourismPage::whereIn('slug', ['tariffs', 'fee-calculator'])->get()->first(function($p) {
            return !empty($p->rates);
        });

        $rates = $page ? $page->rates : TourismPage::defaultRates();
        return response()->json($rates);
    }
}
