<?php

namespace App\Http\Controllers;

use App\Models\HomeAbout;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class HomeAboutController extends Controller
{
    public function index()
    {
        $about = HomeAbout::first() ?? new HomeAbout();
        return view('admin.about.index', compact('about'));
    }

    public function update(Request $request)
    {
        $about = HomeAbout::first() ?? new HomeAbout();

        $request->validate([
            'title' => 'nullable|string|max:255',
            'content' => 'nullable|string',
            'image_1_slider.*' => 'nullable|image|max:10240', // Multiple images
            'image_2' => 'nullable|image|max:10240',
            'image_3' => 'nullable|image|max:10240',
        ]);

        $about->title = $request->title;
        $about->content = $request->content;

        // Handle Image 1 Slider (Multiple Uploads)
        if ($request->hasFile('image_1_slider')) {
            // Option: Clear old slider images if you want to replace them
            if ($about->image_1_slider) {
                foreach($about->image_1_slider as $oldImg) {
                    $oldPath = str_replace('/storage/', '', $oldImg);
                    Storage::disk('public')->delete($oldPath);
                }
            }
            
            $sliderPaths = [];
            foreach($request->file('image_1_slider') as $file) {
                $path = $file->store('about', 'public');
                $sliderPaths[] = Storage::url($path);
            }
            $about->image_1_slider = $sliderPaths;
            
            // Sync image_1 with the first slider image for safety/compatibility
            if (!empty($sliderPaths)) {
                $about->image_1 = $sliderPaths[0];
            }
        }

        // Handle Image 2 & 3
        foreach(['image_2', 'image_3'] as $imgField) {
            if ($request->hasFile($imgField)) {
                if ($about->$imgField) {
                    $oldPath = str_replace('/storage/', '', $about->$imgField);
                    Storage::disk('public')->delete($oldPath);
                }
                
                $path = $request->file($imgField)->store('about', 'public');
                $about->$imgField = Storage::url($path);
            }
        }

        $about->save();

        return redirect()->back()->with('success', 'Home About section updated successfully.');
    }
}
