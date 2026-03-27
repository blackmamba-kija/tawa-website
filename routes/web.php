<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HomeSliderController;
use App\Http\Controllers\PublicationController;
use App\Http\Controllers\DestinationController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\HomeAboutController;
use App\Http\Controllers\AboutPageController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('login');
});

Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', function() {
        return redirect()->route('admin.dashboard');
    });
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Destinations (Accessible to both admin and assigned users)
    Route::resource('destinations', DestinationController::class)->except(['create', 'store', 'destroy']);

    // Admin Only Routes
    Route::middleware('admin')->group(function () {
        // Home Sliders
        Route::resource('sliders', HomeSliderController::class)->only(['index', 'store', 'destroy']);
        
        // Publications
        Route::resource('publications', PublicationController::class)->except(['show', 'edit', 'update']);

        // Home About
        Route::get('/about', [HomeAboutController::class, 'index'])->name('about.index');
        Route::put('/about', [HomeAboutController::class, 'update'])->name('about.update');

        // Full About Page
        Route::prefix('about-page')->name('about-page.')->group(function () {
            Route::get('/', [AboutPageController::class, 'index'])->name('index');
            Route::put('/content', [AboutPageController::class, 'updateContent'])->name('update-content');
            Route::post('/board', [AboutPageController::class, 'addBoardMember'])->name('add-board');
            Route::put('/board/{member}', [AboutPageController::class, 'updateBoardMember'])->name('update-board');
            Route::delete('/board/{member}', [AboutPageController::class, 'deleteBoardMember'])->name('delete-board');
            Route::post('/management', [AboutPageController::class, 'addManagementMember'])->name('add-management');
            Route::put('/management/{member}', [AboutPageController::class, 'updateManagementMember'])->name('update-management');
            Route::delete('/management/{member}', [AboutPageController::class, 'deleteManagementMember'])->name('delete-management');
            Route::put('/footer', [AboutPageController::class, 'updateFooter'])->name('update-footer');
        });
        
        // Users
        Route::get('/users', [UserController::class, 'index'])->name('users.index');
        Route::post('/users', [UserController::class, 'store'])->name('users.store');
        Route::put('/users/{user}', [UserController::class, 'update'])->name('users.update');
        Route::patch('/users/{user}/toggle', [UserController::class, 'toggleStatus'])->name('users.toggle');
        Route::delete('/users/{user}', [UserController::class, 'destroy'])->name('users.destroy');
        
        // Media Photos
        // Route::resource('media', MediaPhotoController::class);
    });
});

// Redirect the default Breeze dashboard directly to your CMS dashboard
Route::get('/dashboard', function () {
    return redirect()->route('admin.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
