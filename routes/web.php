<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HomeSliderController;
use App\Http\Controllers\PublicationController;
use App\Http\Controllers\DestinationController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('login');
});

Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Destinations (Accessible to both admin and assigned users)
    Route::resource('destinations', DestinationController::class)->except(['create', 'store', 'destroy']);

    // Admin Only Routes
    Route::middleware('admin')->group(function () {
        // Home Sliders
        Route::resource('sliders', HomeSliderController::class)->only(['index', 'store', 'destroy']);
        
        // Publications
        Route::resource('publications', PublicationController::class)->except(['show', 'edit', 'update']);
        
        // Users
        // Route::resource('users', UserController::class);
        
        // Media Photos
        // Route::resource('media', MediaPhotoController::class);
    });
});

if (file_exists(__DIR__.'/auth.php')) {
    require __DIR__.'/auth.php';
}
