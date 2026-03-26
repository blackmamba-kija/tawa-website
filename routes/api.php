<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\HomeSlider;
use App\Models\AboutPageContent;
use App\Models\BoardMember;
use App\Models\Destination;
use App\Models\FooterDetail;
use App\Models\ManagementMember;
use App\Models\MediaPhoto;
use App\Models\Publication;
use App\Http\Controllers\Auth\ApiAuthController;

Route::post('/login', [ApiAuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [ApiAuthController::class, 'user']);
    Route::post('/logout', [ApiAuthController::class, 'logout']);
    Route::get('/dashboard-stats', [\App\Http\Controllers\DashboardController::class, 'getStats']);
    Route::get('/about-page', [\App\Http\Controllers\AboutPageController::class, 'getApiData']);
    Route::post('/about-page/update', [\App\Http\Controllers\AboutPageController::class, 'updateContent']);
    Route::post('/about-page/board/add', [\App\Http\Controllers\AboutPageController::class, 'addBoardMember']);
    Route::delete('/about-page/board/{member}', [\App\Http\Controllers\AboutPageController::class, 'deleteBoardMember']);
    
    Route::post('/about-page/management/add', [\App\Http\Controllers\AboutPageController::class, 'addManagementMember']);
    Route::delete('/about-page/management/{member}', [\App\Http\Controllers\AboutPageController::class, 'deleteManagementMember']);
});

// Dummy pages route to prevent frontend 404s
Route::get('/pages/{slug}', function ($slug) {
    return response()->json([
        'success' => true,
        'slug' => $slug,
        'content' => null // Fallback to getHome() data
    ]);
});


Route::get('/home', function () {
    return response()->json([
        'success' => true,
        'sliders' => HomeSlider::where('is_active', true)->orderBy('sort_order')->get(),
        'about' => \App\Models\HomeAbout::first(),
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


// Public About Page Data
Route::get('/about-page', [\App\Http\Controllers\AboutPageController::class, 'getApiData']);
