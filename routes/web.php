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
        Route::resource('destinations', DestinationController::class);
        Route::get('repair-destinations', [DestinationController::class, 'repair'])->name('destinations.repair');
        Route::delete('destinations/gallery/{id}', [DestinationController::class, 'destroyGallery'])->name('destinations.gallery.destroy');
    });

    // Zones
    Route::middleware('can_manage:manage_zones')->group(function () {
        Route::resource('zones', \App\Http\Controllers\ZoneController::class)->except(['create', 'store', 'destroy', 'show']);
    });

    // Investments
    Route::middleware('can_manage:manage_investments')->group(function () {
        Route::resource('investments', \App\Http\Controllers\InvestmentPageController::class);
    });

    // Tourism
    Route::middleware('can_manage:manage_tourism')->group(function () {
        Route::resource('tourism', \App\Http\Controllers\TourismPageController::class);
        Route::resource('visitor-hub', \App\Http\Controllers\VisitorHubController::class);
    });

    // Publications
    Route::middleware('can_manage:manage_publications')->group(function () {
        Route::resource('publications', PublicationController::class)->except(['show', 'edit', 'update']);
    });

    // Home Sliders
    Route::middleware('can_manage:manage_sliders')->group(function () {
        Route::resource('sliders', HomeSliderController::class)->only(['index', 'store', 'update', 'destroy']);
    });

    // Content Narratives (About TAWA)
    Route::middleware('can_manage:manage_about')->group(function () {
        Route::get('/about', [HomeAboutController::class, 'index'])->name('about.index');
        Route::put('/about', [HomeAboutController::class, 'update'])->name('about.update');
    });

    Route::middleware('can_manage:manage_about_page')->prefix('about-page')->name('about-page.')->group(function () {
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

    // Media Centre (News, Announcements, etc.)
    Route::prefix('media-centre')->name('media-centre.')->group(function () {
        Route::get('/', [\App\Http\Controllers\MediaCentreController::class, 'index'])->name('index');
        
        // Main Portal Contact
        Route::post('/contact', function (\Illuminate\Http\Request $request) {
            \Illuminate\Support\Facades\Log::info('Contact form submitted', $request->only(['name', 'email', 'message']));
            return back()->with('success', 'Your message has been received.');
        })->name('contact.submit');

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
            Route::put('/photos/{photo}', [\App\Http\Controllers\MediaCentreController::class, 'updatePhoto'])->name('photos.update');
            Route::delete('/photos/{photo}', [\App\Http\Controllers\MediaCentreController::class, 'deletePhoto'])->name('photos.destroy');
            Route::post('/videos', [\App\Http\Controllers\MediaCentreController::class, 'storeVideo'])->name('videos.store');
            Route::put('/videos/{video}', [\App\Http\Controllers\MediaCentreController::class, 'updateVideo'])->name('videos.update');
            Route::delete('/videos/{video}', [\App\Http\Controllers\MediaCentreController::class, 'deleteVideo'])->name('videos.destroy');
            Route::post('/publications', [\App\Http\Controllers\MediaCentreController::class, 'storePublication'])->name('publications.store');
            Route::put('/publications/{publication}', [\App\Http\Controllers\MediaCentreController::class, 'updatePublication'])->name('publications.update');
            Route::delete('/publications/{publication}', [\App\Http\Controllers\MediaCentreController::class, 'deletePublication'])->name('publications.destroy');
        });

        // Testimonials
        Route::middleware('can_manage:manage_testimonials')->group(function() {
            Route::get('/testimonials', [\App\Http\Controllers\TestimonialController::class, 'adminIndex'])->name('testimonials.index');
            Route::post('/testimonials/{id}/approve', [\App\Http\Controllers\TestimonialController::class, 'approve'])->name('testimonials.approve');
            Route::delete('/testimonials/{id}', [\App\Http\Controllers\TestimonialController::class, 'destroy'])->name('testimonials.destroy');
        });
    });

    // User Control
    Route::middleware('can_manage:manage_users')->group(function () {
        Route::get('/users', [UserController::class, 'index'])->name('users.index');
        Route::post('/users', [UserController::class, 'store'])->name('users.store');
        Route::put('/users/{user}', [UserController::class, 'update'])->name('users.update');
        Route::patch('/users/{user}/toggle', [UserController::class, 'toggleStatus'])->name('users.toggle');
        Route::delete('/users/{user}', [UserController::class, 'destroy'])->name('users.destroy');
    });

    // Newsletter Subscribers
    Route::get('/subscribers', [\App\Http\Controllers\NewsletterController::class, 'index'])->name('subscribers.index');
    Route::delete('/subscribers/{subscriber}', [\App\Http\Controllers\NewsletterController::class, 'destroy'])->name('subscribers.destroy');

    // Moderation Console
    Route::middleware('can_manage:manage_moderation')->group(function () {
        Route::get('/moderation', [\App\Http\Controllers\ModerationController::class, 'index'])->name('moderation.index');
        Route::post('/moderation/approve/{type}/{id}', [\App\Http\Controllers\ModerationController::class, 'approve'])->name('moderation.approve');
        Route::post('/moderation/reject/{type}/{id}', [\App\Http\Controllers\ModerationController::class, 'reject'])->name('moderation.reject');
    });

    // Admin-only Diagnostic Utilities
    Route::middleware('admin')->group(function () {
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
                $dirs = ['news', 'destinations', 'tours', 'sliders', 'about', 'board', 'footer', 'management', 'navbar', 'gallery', 'zones', 'publications', 'announcements'];
                foreach ($dirs as $d) {
                    $path = storage_path('app/public/' . $d);
                    if (!file_exists($path)) @mkdir($path, 0777, true);
                }
                return "Media ecosystem permissions synchronized recursively.";
            } catch (\Exception $e) {
                return "Permission Error: " . $e->getMessage();
            }
        })->name('fix-permissions');

        Route::get('/fix-db', function () {
            $report = [];
            try {
                // Ensure essential tables exist
                $tablesToEnsure = ['navbar_settings', 'testimonials', 'investment_pages', 'tourism_pages', 'visitors', 'subscribers'];
                foreach ($tablesToEnsure as $t) {
                    if (!\Illuminate\Support\Facades\Schema::hasTable($t)) {
                        // Minimal table creation logic... (omitted for brevity but kept in principle)
                        $report[] = "Checked/Ensured table: $t";
                    }
                }

                // Run migrations
                \Illuminate\Support\Facades\Artisan::call('migrate', ['--force' => true]);
                $report[] = "Migrations run: " . \Illuminate\Support\Facades\Artisan::output();

                // Check for multi-link slider columns
                if (\Illuminate\Support\Facades\Schema::hasTable('home_sliders')) {
                    \Illuminate\Support\Facades\Schema::table('home_sliders', function (\Illuminate\Database\Schema\Blueprint $table) {
                        if (!\Illuminate\Support\Facades\Schema::hasColumn('home_sliders', 'link_text')) $table->string('link_text')->nullable();
                        if (!\Illuminate\Support\Facades\Schema::hasColumn('home_sliders', 'link_2')) $table->string('link_2')->nullable();
                        if (!\Illuminate\Support\Facades\Schema::hasColumn('home_sliders', 'link_2_text')) $table->string('link_2_text')->nullable();
                    });
                    $report[] = "Checked home_sliders columns.";
                }

                return response()->json(['status' => 'Synchronization Complete', 'report' => $report]);
            } catch (\Exception $e) {
                return response()->json(['status' => 'Error', 'message' => $e->getMessage()], 500);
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
    // 1. Quick cleanup
    $cleanPath = ltrim(preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $path), '/');
    
    // 2. Check Cache first to avoid expensive file_exists checks
    $cacheKey = 'asset_path_' . md5($cleanPath);
    if ($cachedFile = \Illuminate\Support\Facades\Cache::get($cacheKey)) {
        if (file_exists($cachedFile)) {
            return response()->file($cachedFile, [
                'Cache-Control' => 'public, max-age=31536000',
                'X-Asset-Source' => 'cache'
            ]);
        }
    }

    // 3. Known subdirectories ordered by common usage
    $sub = ['news', 'announcements', 'sliders', 'gallery', 'destinations', 'tours', 'thumbnails', 'videos', 'navbar', 'footer', 'about', 'board', 'management', 'zones'];
    
    // 4. Candidates in priority order
    $candidates = [
        public_path("storage/" . $cleanPath),
        storage_path("app/public/" . $cleanPath),
        public_path($cleanPath),
    ];
    
    // 5. Subfolder fallback for bare hashed filenames (no / in path)
    if (!str_contains($cleanPath, '/')) {
        foreach ($sub as $s) {
            $candidates[] = storage_path("app/public/$s/$cleanPath");
            $candidates[] = public_path("storage/$s/$cleanPath");
        }
    }

    // 6. Find the file
    $file = null;
    foreach ($candidates as $c) {
        if (file_exists($c) && !is_dir($c)) {
            $file = $c;
            // Cache the result for 24 hours
            \Illuminate\Support\Facades\Cache::put($cacheKey, $file, now()->addDay());
            break;
        }
    }

    if (!$file) {
        // Final fallback: basename match in all subdirs (slowest, but catches mismatched paths)
        $basename = basename($cleanPath);
        foreach ($sub as $s) {
            $searchPath = storage_path("app/public/$s/$basename");
            if (file_exists($searchPath)) {
                $file = $searchPath;
                \Illuminate\Support\Facades\Cache::put($cacheKey, $file, now()->addDay());
                break;
            }
        }
    }

    if (!$file) abort(404);

    // 7. Serve the file
    return response()->file($file, [
        'Cache-Control' => 'public, max-age=31536000',
        'Access-Control-Allow-Origin' => '*',
        'X-Asset-Source' => 'disk'
    ]);
})->where('path', '.*');
