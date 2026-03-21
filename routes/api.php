<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\HomeSlider;
use App\Models\Destination;
use App\Models\Publication;
use App\Models\MediaPhoto;

Route::get('/home', function () {
    return response()->json([
        'success' => true,
        'sliders' => HomeSlider::where('is_active', true)->orderBy('sort_order')->get(),
        'publications' => Publication::where('is_active', true)->latest()->take(3)->get(),
        'media' => MediaPhoto::latest()->take(6)->get(),
    ]);
});

Route::get('/destinations', function () {
    // Including relations carefully to not overload Payload
    return response()->json(Destination::with('gallery')->where('is_active', true)->orderBy('sort_order')->get());
});

Route::get('/publications', function (Request $request) {
    $cat = $request->query('category');
    $query = Publication::where('is_active', true);
    
    if ($cat && $cat !== 'All Publications') {
        $query->where('category', $cat);
    }
    
    return response()->json($query->orderBy('id', 'desc')->get());
});

Route::get('/media', function () {
    return response()->json(MediaPhoto::orderBy('sort_order')->get());
});
