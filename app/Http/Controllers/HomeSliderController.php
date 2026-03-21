<?php

namespace App\Http\Controllers;

use App\Models\HomeSlider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class HomeSliderController extends Controller
{
    public function __construct()
    {
        // Require admin access for sliders
        $this->middleware('admin');
    }

    public function index()
    {
        $sliders = HomeSlider::orderBy('sort_order')->get();
        return view('admin.sliders.index', compact('sliders'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'image_path' => 'required|image|max:5120',
            'title' => 'nullable|string|max:255',
            'subtitle' => 'nullable|string|max:255',
        ]);

        $path = $request->file('image_path')->store('public/sliders');

        HomeSlider::create([
            'image_path' => Storage::url($path),
            'title' => $request->title,
            'subtitle' => $request->subtitle,
            'link' => $request->link,
        ]);

        return redirect()->back()->with('success', 'Slider image added.');
    }

    public function destroy(HomeSlider $slider)
    {
        // Remove file
        $file = str_replace('/storage', 'public', $slider->image_path);
        Storage::delete($file);
        
        $slider->delete();

        return redirect()->back()->with('success', 'Slider image removed.');
    }
}
