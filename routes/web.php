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

// Magic login for Single Sign On from frontend React app
Route::get('/magic-login', function (\Illuminate\Http\Request $request) {
    $tokenString = $request->query('token');
    if (!$tokenString) return redirect()->route('login');
    
    $token = \Laravel\Sanctum\PersonalAccessToken::findToken($tokenString);
    if (!$token || !$token->tokenable) return redirect()->route('login');
    
    \Illuminate\Support\Facades\Auth::guard('web')->login($token->tokenable);
    
    return redirect()->route('admin.dashboard');
});

Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', function() {
        return redirect()->route('admin.dashboard');
    });
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Destinations
    Route::middleware('can_manage:manage_destinations')->group(function () {
        Route::resource('destinations', DestinationController::class)->except(['create', 'store', 'destroy']);
    });

    // Zones
    Route::middleware('can_manage:manage_zone')->group(function () {
        Route::resource('zones', \App\Http\Controllers\ZoneController::class)->except(['create', 'store', 'destroy', 'show']);
    });

    // Publications
    Route::middleware('can_manage:manage_publications')->group(function () {
        Route::resource('publications', PublicationController::class)->except(['show', 'edit', 'update']);
    });

    // Home Sliders (Admin Only)
    Route::middleware('admin')->group(function () {
        Route::resource('sliders', HomeSliderController::class)->only(['index', 'store', 'destroy']);
    });

    // Content Narratives (About TAWA)
    Route::middleware('can_manage:manage_about')->group(function () {
        Route::get('/about', [HomeAboutController::class, 'index'])->name('about.index');
        Route::put('/about', [HomeAboutController::class, 'update'])->name('about.update');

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
            Route::post('/navbar-settings/update', [AboutPageController::class, 'updateNavbarSettings'])->name('update-navbar');
        });
    });

    // Media Centre (News, Announcements, etc.)
    // Note: We use a custom check for the index to allow anyone with at least one media-related permission
    Route::prefix('media-centre')->name('media-centre.')->group(function () {
        Route::get('/', [\App\Http\Controllers\MediaCentreController::class, 'index'])->name('index');
        
        // Public Zones Data
        Route::get('/zones', function() {
            return \App\Models\Zone::with('destinations')->get();
        });
        Route::get('/zones/{slug}', function($slug) {
            $zone = \App\Models\Zone::with('destinations')->where('slug', $slug)->first();
            if (!$zone) return response()->json(['message' => 'Zone not found'], 404);
            return $zone;
        });

        // Main Portal Contact
        Route::post('/contact', [\App\Http\Controllers\HomeController::class, 'contact']);

        // News
        Route::middleware('can_manage:manage_news')->group(function() {
            Route::post('/news', [\App\Http\Controllers\MediaCentreController::class, 'storeNews'])->name('news.store');
            Route::put('/news/{news}', [\App\Http\Controllers\MediaCentreController::class, 'updateNews'])->name('news.update');
            Route::delete('/news/{news}', [\App\Http\Controllers\MediaCentreController::class, 'deleteNews'])->name('news.destroy');
        });

        // Announcements
        Route::middleware('can_manage:manage_announcements')->group(function() {
            Route::post('/announcements', [\App\Http\Controllers\MediaCentreController::class, 'storeAnnouncement'])->name('announcements.store');
            Route::put('/announcements/{announcement}', [\App\Http\Controllers\MediaCentreController::class, 'updateAnnouncement'])->name('announcements.update');
            Route::delete('/announcements/{announcement}', [\App\Http\Controllers\MediaCentreController::class, 'deleteAnnouncement'])->name('announcements.destroy');
        });

        // Gallery & Videos
        Route::middleware('can_manage:manage_media')->group(function() {
            Route::post('/photos', [\App\Http\Controllers\MediaCentreController::class, 'storePhoto'])->name('photos.store');
            Route::delete('/photos/{photo}', [\App\Http\Controllers\MediaCentreController::class, 'deletePhoto'])->name('photos.destroy');
            Route::post('/videos', [\App\Http\Controllers\MediaCentreController::class, 'storeVideo'])->name('videos.store');
            Route::delete('/videos/{video}', [\App\Http\Controllers\MediaCentreController::class, 'deleteVideo'])->name('videos.destroy');
            Route::post('/publications', [\App\Http\Controllers\MediaCentreController::class, 'storePublication'])->name('publications.store');
            Route::delete('/publications/{publication}', [\App\Http\Controllers\MediaCentreController::class, 'deletePublication'])->name('publications.destroy');
        });
    });
    
    // User Control (Admin Only)
    Route::middleware('admin')->group(function () {
        Route::get('/users', [UserController::class, 'index'])->name('users.index');
        Route::post('/users', [UserController::class, 'store'])->name('users.store');
        Route::put('/users/{user}', [UserController::class, 'update'])->name('users.update');
        Route::patch('/users/{user}/toggle', [UserController::class, 'toggleStatus'])->name('users.toggle');
        Route::delete('/users/{user}', [UserController::class, 'destroy'])->name('users.destroy');
        
        // Diagnostic Utilities
        Route::get('/storage-link', function () {
            try {
                \Illuminate\Support\Facades\Artisan::call('storage:link');
                return "Storage link created successfully: " . \Illuminate\Support\Facades\Artisan::output();
            } catch (\Exception $e) {
                return "Error: " . $e->getMessage();
            }
        })->name('storage-link');

        Route::get('/fix-permissions', function () {
            try {
                $storagePath = storage_path('app/public');
                $folders = ['news', 'announcements', 'gallery', 'videos', 'thumbnails'];
                
                foreach ($folders as $folder) {
                    $path = $storagePath . DIRECTORY_SEPARATOR . $folder;
                    if (!file_exists($path)) {
                        mkdir($path, 0755, true);
                    }
                    @chmod($path, 0755);
                    $files = glob($path . '/*');
                    foreach ($files as $file) {
                        @chmod($file, 0644);
                    }
                }
                @chmod($storagePath, 0755);
                return "Public storage permissions fixed.";
            } catch (\Exception $e) {
                return "Error: " . $e->getMessage();
            }
        })->name('fix-permissions');
        // Database Repair & Table Creation Utility
        Route::get('/fix-db', function () {
            try {
                // Try standard migration first
                \Illuminate\Support\Facades\Artisan::call('migrate', ['--force' => true]);
                $output = \Illuminate\Support\Facades\Artisan::output();

                // Manually ensure navbar_settings table exists just in case
                if (!\Illuminate\Support\Facades\Schema::hasTable('navbar_settings')) {
                    \Illuminate\Support\Facades\Schema::create('navbar_settings', function (\Illuminate\Database\Schema\Blueprint $table) {
                        $table->id();
                        $table->string('label')->unique();
                        $table->string('bg_image')->nullable();
                        $table->timestamps();
                    });
                    $output .= "\nManually created 'navbar_settings' table.";
                }

                return "Database fixed successfully (Live): " . $output;
            } catch (\Exception $e) {
                // Fallback to manual creation if migration fails
                try {
                    if (!\Illuminate\Support\Facades\Schema::hasTable('navbar_settings')) {
                        \Illuminate\Support\Facades\Schema::create('navbar_settings', function (\Illuminate\Database\Schema\Blueprint $table) {
                            $table->id();
                            $table->string('label')->unique();
                            $table->string('bg_image')->nullable();
                            $table->timestamps();
                        });
                        return "Standard Migration Failed, but 'navbar_settings' table was MANUALLY CREATED successfully!";
                    }
                    return "Table already exists: " . $e->getMessage();
                } catch (\Exception $manualError) {
                    \Illuminate\Support\Facades\Log::error("Manual Fix Failed: " . $manualError->getMessage());
                    return "Fatal Table Error: " . $manualError->getMessage();
                }
            }
        })->name('fix-db');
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

// Fallback Storage & Public Asset Serving
Route::get('/assets-media/{path}', function ($path) {
    // Strip common redundant prefixes that might have slipped into the URL/DB
    $cleanPath = preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $path);
    
    // Attempt 1: Standard storage resolution
    $fullPath = storage_path("app/public/" . $cleanPath);
    
    // Attempt 2: Direct public folder fallback
    if (!file_exists($fullPath)) {
        $fullPath = public_path($cleanPath);
    }
    
    // Attempt 3: Deep storage search (for things like navbar/ news/ etc.)
    if (!file_exists($fullPath)) {
        // If the path doesn't contain a slash, try common subfolders
        if (!str_contains($cleanPath, '/')) {
            $folders = ['footer', 'news', 'announcements', 'navbar', 'board', 'management', 'background video', 'images'];
            foreach ($folders as $folder) {
                // Try storage first
                $testPath = storage_path("app/public/" . $folder . "/" . $cleanPath);
                if (file_exists($testPath)) {
                    $fullPath = $testPath;
                    break;
                }
                // Try public second (some files might be manually moved)
                $testPathPublic = public_path("assets-media/" . $folder . "/" . $cleanPath);
                if (file_exists($testPathPublic)) {
                    $fullPath = $testPathPublic;
                    break;
                }
            }
        } else {
            // If path contains a slash, try to match it directly in assets-media public folder
            $testPathPublic = public_path("assets-media/" . $cleanPath);
            if (file_exists($testPathPublic)) {
                $fullPath = $testPathPublic;
            }
        }
    }
    
    if (!file_exists($fullPath) || is_dir($fullPath)) {
        abort(404);
    }
    
    $mime = \Illuminate\Support\Facades\File::mimeType($fullPath);
    return response()->file($fullPath, [
        'Content-Type' => $mime,
        'Cache-Control' => 'public, max-age=31536000',
        'Access-Control-Allow-Origin' => '*',
        'Access-Control-Allow-Methods' => 'GET, OPTIONS',
    ]);
})->where('path', '.*');

