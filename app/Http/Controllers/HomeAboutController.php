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

        $data = $request->validate([
            'title' => 'nullable|string|max:255',
            'content' => 'nullable|string',
            'image_1' => 'nullable|image|max:10240', // 10MB
            'image_2' => 'nullable|image|max:10240',
            'image_3' => 'nullable|image|max:10240',
        ]);

        $about->title = $request->title;
        $about->content = $request->content;

        foreach(['image_1', 'image_2', 'image_3'] as $imgField) {
            if ($request->hasFile($imgField)) {
                // Delete old image if it exists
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
