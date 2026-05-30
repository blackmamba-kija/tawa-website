<?php

namespace App\Http\Controllers;

use App\Models\HomeSlider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class HomeSliderController extends Controller
{
    public function index()
    {
        $sliders = HomeSlider::orderBy('sort_order')->get();
        $destinations = \App\Models\Destination::orderBy('name')->get();
        return view('admin.sliders.index', compact('sliders', 'destinations'));
    }

    public function store(Request $request)
    {
        $type = $request->input('type', 'image');

        if ($type === 'youtube') {
            $request->validate([
                'youtube_url' => 'required|url',
                'title'       => 'nullable|string|max:255',
                'subtitle'    => 'nullable|string|max:255',
            ]);

            HomeSlider::create([
                'type'        => 'youtube',
                'youtube_url' => $request->youtube_url,
                'title'       => $request->title,
                'subtitle'    => $request->subtitle,
                'link'        => $request->link,
                'link_text'   => $request->link_text,
                'link_2'      => $request->link_2,
                'link_2_text' => $request->link_2_text,
                'destination_id' => $request->destination_id,
                'sort_order'  => HomeSlider::count(),
            ]);

        } elseif ($type === 'video') {
            $request->validate([
                'video_path' => 'required|mimetypes:video/mp4,video/webm,video/quicktime,video/x-msvideo|max:204800', // 200 MB
                'title'      => 'nullable|string|max:255',
                'subtitle'   => 'nullable|string|max:255',
            ]);

            $path = $request->file('video_path')->store('sliders/videos', 'public');

            HomeSlider::create([
                'type'       => 'video',
                'video_path' => Storage::url($path),
                'title'      => $request->title,
                'subtitle'   => $request->subtitle,
                'link'       => $request->link,
                'link_text'  => $request->link_text,
                'link_2'     => $request->link_2,
                'link_2_text'=> $request->link_2_text,
                'destination_id' => $request->destination_id,
                'sort_order' => HomeSlider::count(),
            ]);

        } else {
            // image
            $request->validate([
                'image_path' => 'required|image|max:10240',
                'title'      => 'nullable|string|max:255',
                'subtitle'   => 'nullable|string|max:255',
            ]);

            $path = $request->file('image_path')->store('sliders', 'public');

            HomeSlider::create([
                'type'       => 'image',
                'image_path' => Storage::url($path),
                'title'      => $request->title,
                'subtitle'   => $request->subtitle,
                'link'       => $request->link,
                'link_text'  => $request->link_text,
                'link_2'     => $request->link_2,
                'link_2_text'=> $request->link_2_text,
                'destination_id' => $request->destination_id,
                'sort_order' => HomeSlider::count(),
            ]);
        }

        return redirect()->back()->with('success', 'Slide added successfully.');
    }

    public function update(Request $request, HomeSlider $slider)
    {
        $data = $request->validate([
            'title'          => 'nullable|string|max:255',
            'subtitle'       => 'nullable|string|max:255',
            'link'           => 'nullable|string',
            'link_text'      => 'nullable|string',
            'link_2'         => 'nullable|string',
            'link_2_text'    => 'nullable|string',
            'destination_id' => 'nullable|exists:destinations,id',
            'youtube_url'    => 'nullable|url',
            'image_path'     => 'nullable|image|max:10240',
            'video_path'     => 'nullable|mimetypes:video/mp4,video/webm,video/quicktime,video/x-msvideo|max:204800',
        ]);

        if ($request->hasFile('image_path')) {
            $path = $request->file('image_path')->store('sliders', 'public');
            $data['image_path'] = Storage::url($path);
        }

        if ($request->hasFile('video_path')) {
            $path = $request->file('video_path')->store('sliders/videos', 'public');
            $data['video_path'] = Storage::url($path);
        }

        $slider->update($data);

        return redirect()->back()->with('success', 'Slide intelligence updated.');
    }

    public function destroy(HomeSlider $slider)
    {
        // Delete stored file(s)
        foreach (['image_path', 'video_path'] as $field) {
            if ($slider->$field) {
                $file = str_replace('/storage/', '', $slider->$field);
                Storage::disk('public')->delete($file);
            }
        }

        $slider->delete();

        return redirect()->back()->with('success', 'Slide removed.');
    }
}
