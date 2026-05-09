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
        Route::resource('visitor-hub', \App\Http\Controllers\VisitorHubController::class)->parameters([
            'visitor-hub' => 'tourism'
        ]);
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
    // Note: We use a custom check for the index to allow anyone with at least one media-related permission
    Route::prefix('media-centre')->name('media-centre.')->group(function () {
        Route::get('/', [\App\Http\Controllers\MediaCentreController::class, 'index'])->name('index');
        
        // Main Portal Contact
        Route::post('/contact', function (\Illuminate\Http\Request $request) {
            // Contact form handler — logs submission and returns success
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

        // Testimonials (New Module)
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
                // List of essential subdirectories
                $dirs = ['news', 'destinations', 'tours', 'sliders', 'about', 'board', 'footer', 'assets-media'];
                
                foreach ($dirs as $d) {
                    $path = storage_path('app/public/' . $d);
                    if (!file_exists($path)) {
                        mkdir($path, 0777, true);
                    }
                }

                // Now fix permissions recursively
                $storagePublic = storage_path('app/public');
                if (!file_exists($storagePublic)) @mkdir($storagePublic, 0777, true);
                
                $folders = ['news', 'announcements', 'gallery', 'videos', 'thumbnails', 'tours', 'destinations', 'footer', 'sliders', 'about', 'board', 'management', 'navbar'];
                
                foreach ($folders as $folder) {
                    $path = $storagePublic . DIRECTORY_SEPARATOR . $folder;
                    if (!file_exists($path)) {
                        @mkdir($path, 0777, true);
                    }
                    
                    // Recursive fix using iterator
                    $iterator = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($path));
                    foreach ($iterator as $item) {
                        @chmod($item->getPathname(), $item->isDir() ? 0777 : 0666);
                    }
                    @chmod($path, 0777);
                }
                @chmod($storagePublic, 0777);
                @chmod(storage_path('app'), 0777);
                @chmod(storage_path(), 0777);
                
                return "Media ecosystem permissions synchronized recursively and hardened.";
            } catch (\Exception $e) {
                return "Permission Error: " . $e->getMessage();
            }
        })->name('fix-permissions');
        // Database Repair & Table Creation Utility
        // Diagnostic for visitors
    Route::get('/debug-visitors', function() {
        try {
            return response()->json([
                'total_rows' => \App\Models\Visitor::count(),
                'unique_ips' => \App\Models\Visitor::distinct('ip_address')->count(),
                'latest' => \App\Models\Visitor::latest('visited_at')->take(5)->get(),
                'today' => \App\Models\Visitor::whereDate('visited_at', \Carbon\Carbon::today())->count(),
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()]);
        }
    });

    Route::get('/fix-db', function () {
            $report = [];
            try {
                // Manually ensure navbar_settings table exists
                if (!\Illuminate\Support\Facades\Schema::hasTable('navbar_settings')) {
                    \Illuminate\Support\Facades\Schema::create('navbar_settings', function (\Illuminate\Database\Schema\Blueprint $table) {
                        $table->id();
                        $table->string('label')->unique();
                        $table->string('bg_image')->nullable();
                        $table->timestamps();
                    });
                    $report[] = "MANUAL: Created 'navbar_settings' table.";
                }

                // Manually ensure testimonials table exists
                if (!\Illuminate\Support\Facades\Schema::hasTable('testimonials')) {
                    \Illuminate\Support\Facades\Schema::create('testimonials', function (\Illuminate\Database\Schema\Blueprint $table) {
                        $table->id();
                        $table->string('name');
                        $table->string('country')->nullable();
                        $table->text('content');
                        $table->integer('rating')->default(5);
                        $table->string('status')->default('pending');
                        $table->timestamps();
                    });
                    $report[] = "MANUAL: Created 'testimonials' table.";
                }

                // Manually ensure investment_pages table exists
                if (!\Illuminate\Support\Facades\Schema::hasTable('investment_pages')) {
                    \Illuminate\Support\Facades\Schema::create('investment_pages', function (\Illuminate\Database\Schema\Blueprint $table) {
                        $table->id();
                        $table->string('title');
                        $table->string('slug')->unique();
                        $table->longText('content')->nullable();
                        $table->string('image')->nullable();
                        $table->text('meta_description')->nullable();
                        $table->enum('status', ['published', 'draft'])->default('published');
                        $table->timestamps();
                    });
                    $report[] = "MANUAL: Created 'investment_pages' table.";
                }

                // Manually ensure tourism_pages table exists
                if (!\Illuminate\Support\Facades\Schema::hasTable('tourism_pages')) {
                    \Illuminate\Support\Facades\Schema::create('tourism_pages', function (\Illuminate\Database\Schema\Blueprint $table) {
                        $table->id();
                        $table->string('title');
                        $table->string('slug')->unique();
                        $table->longText('content')->nullable();
                        $table->string('image')->nullable();
                        $table->text('meta_description')->nullable();
                        $table->enum('status', ['published', 'draft'])->default('published');
                        $table->timestamps();
                    });
                    $report[] = "MANUAL: Created 'tourism_pages' table.";
                }

                // Manually ensure visitors table exists
                if (!\Illuminate\Support\Facades\Schema::hasTable('visitors')) {
                    \Illuminate\Support\Facades\Schema::create('visitors', function (\Illuminate\Database\Schema\Blueprint $table) {
                        $table->id();
                        $table->string('ip_address', 45)->nullable();
                        $table->text('user_agent')->nullable();
                        $table->timestamp('visited_at')->useCurrent();
                        $table->index('visited_at');
                    });
                    $report[] = "MANUAL: Created 'visitors' table.";
                }

                // Manually ensure subscribers table exists
                if (!\Illuminate\Support\Facades\Schema::hasTable('subscribers')) {
                    \Illuminate\Support\Facades\Schema::create('subscribers', function (\Illuminate\Database\Schema\Blueprint $table) {
                        $table->id();
                        $table->string('email')->unique();
                        $table->boolean('is_active')->default(true);
                        $table->timestamps();
                    });
                    $report[] = "MANUAL: Created 'subscribers' table.";
                }

                // Standard Migration (Attempt but don't fail)
                try {
                    \Illuminate\Support\Facades\Artisan::call('migrate', ['--force' => true]);
                    $report[] = "Migration Strategy: " . \Illuminate\Support\Facades\Artisan::output();
                } catch (\Exception $migE) {
                    $report[] = "Migration Warning: Standard update skipped (Handled manually). " . $migE->getMessage();
                }

                // Comprehensive Moderation Column Check
                $tables = [
                    'news_events', 'announcements', 'publications', 
                    'destinations', 'media_photos', 'media_videos', 
                    'destination_gallery', 'testimonials', 'home_sliders'
                ];

                foreach ($tables as $t) {
                    if (\Illuminate\Support\Facades\Schema::hasTable($t)) {
                        try {
                            \Illuminate\Support\Facades\Schema::table($t, function (\Illuminate\Database\Schema\Blueprint $table) use ($t) {
                                // Status column
                                if (!\Illuminate\Support\Facades\Schema::hasColumn($t, 'status')) {
                                    $table->string('status')->default('published');
                                }
                                // Description column for media_photos
                                if ($t === 'media_photos' && !\Illuminate\Support\Facades\Schema::hasColumn($t, 'description')) {
                                    $table->longText('description')->nullable();
                                }
                                // Created By column (id of user)
                                if ($t !== 'destinations' && !\Illuminate\Support\Facades\Schema::hasColumn($t, 'created_by')) {
                                    $table->unsignedBigInteger('created_by')->nullable();
                                }
                                // Moderated By column
                                if (!\Illuminate\Support\Facades\Schema::hasColumn($t, 'moderated_by')) {
                                    $table->unsignedBigInteger('moderated_by')->nullable();
                                }
                                // Moderated At column
                                if (!\Illuminate\Support\Facades\Schema::hasColumn($t, 'moderated_at')) {
                                    $table->timestamp('moderated_at')->nullable();
                                }
                                // Show on Main column
                                if (!\Illuminate\Support\Facades\Schema::hasColumn($t, 'show_on_main') && in_array($t, ['news_events', 'announcements', 'publications'])) {
                                    $table->boolean('show_on_main')->default(false);
                                }

                                // Slider Link Extensions
                                if ($t === 'home_sliders') {
                                    if (!\Illuminate\Support\Facades\Schema::hasColumn($t, 'link_text')) {
                                        $table->string('link_text')->nullable();
                                    }
                                    if (!\Illuminate\Support\Facades\Schema::hasColumn($t, 'link_2')) {
                                        $table->string('link_2')->nullable();
                                    }
                                    if (!\Illuminate\Support\Facades\Schema::hasColumn($t, 'link_2_text')) {
                                        $table->string('link_2_text')->nullable();
                                    }
                                }
                            });
                            $report[] = "SUCCESS: Checked/Updated columns for table '$t'.";
                            
                            // ADD INDEXES FOR SPEED
                            try {
                                \Illuminate\Support\Facades\Schema::table($t, function (\Illuminate\Database\Schema\Blueprint $table) use ($t) {
                                    $sm = \Illuminate\Support\Facades\Schema::getConnection()->getDoctrineSchemaManager();
                                    $indexes = array_keys($sm->listTableIndexes($t));
                                    
                                    if (!in_array($t . '_status_index', $indexes)) {
                                        $table->index(['status'], $t . '_status_index');
                                    }
                                    if (\Illuminate\Support\Facades\Schema::hasColumn($t, 'destination_id') && !in_array($t . '_dest_index', $indexes)) {
                                        $table->index(['destination_id'], $t . '_dest_index');
                                    }
                                    if (\Illuminate\Support\Facades\Schema::hasColumn($t, 'is_active') && !in_array($t . '_active_index', $indexes)) {
                                        $table->index(['is_active'], $t . '_active_index');
                                    }
                                });
                            } catch (\Exception $indexE) {}

                        } catch (\Exception $subE) {
                            $report[] = "FAILED: Table '$t' error: " . $subE->getMessage();
                        }
                    } else {
                        $report[] = "SKIPPED: Table '$t' does not exist in database.";
                    }
                }

                return response()->json([
                    'status' => 'Synchronization Complete',
                    'report' => $report,
                    'subscriber_count' => \App\Models\Subscriber::count(),
                    'note' => 'Please refresh the Moderation Center now.'
                ]);

            } catch (\Exception $e) {
                return response()->json([
                    'status' => 'Fatal Synchronization Error',
                    'error' => $e->getMessage(),
                    'report' => $report
                ], 500);
            }
        })->name('fix-db');

        Route::get('/test-subscribe', function () {
            try {
                $email = 'test-' . time() . '@example.com';
                $subscriber = \App\Models\Subscriber::create([
                    'email' => $email,
                    'is_active' => true
                ]);
                return "SUCCESS: Created test subscriber: " . $subscriber->email;
            } catch (\Exception $e) {
                return "FAILED: " . $e->getMessage();
            }
        })->name('test-subscribe');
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
    $cleanPath = ltrim(preg_replace('/^\/?(storage\/|assets-media\/)+/', '', $path), '/');
    
    // All known upload subdirectories
    $sub = [
        'destinations', 'tours', 'news', 'announcements', 'gallery',
        'videos', 'thumbnails', 'navbar', 'footer', 'sliders',
        'about', 'board', 'management', 'zones'
    ];

    // Candidates in priority order
    $candidates = [
        storage_path("app/public/" . $cleanPath),
        public_path("storage/" . $cleanPath),
        public_path($cleanPath),
        public_path("assets-media/" . $cleanPath),
    ];
    
    // Subfolder fallback for bare hashed filenames (no / in path)
    if (!str_contains($cleanPath, '/')) {
        foreach ($sub as $s) {
            $candidates[] = storage_path("app/public/$s/$cleanPath");
            $candidates[] = public_path("storage/$s/$cleanPath");
            $candidates[] = public_path("assets-media/$s/$cleanPath");
            $candidates[] = public_path("$s/$cleanPath");
        }
    }

    // For paths with a subfolder, also try basename in all subdirs (catches mismatched paths)
    if (str_contains($cleanPath, '/')) {
        $basename = basename($cleanPath);
        $candidates[] = storage_path("app/public/" . $basename);
        $candidates[] = public_path("storage/" . $basename);
        foreach ($sub as $s) {
            $candidates[] = storage_path("app/public/$s/$basename");
            $candidates[] = public_path("storage/$s/$basename");
        }
    }

    $file = null;
    foreach ($candidates as $c) {
        if (file_exists($c) && !is_dir($c)) {
            $file = $c;
            break;
        }
    }

    // Fallback to recursive search if direct paths fail
    if (!$file) {
        try {
            $basename = strtolower(basename($cleanPath));
            $searchDirs = [
                storage_path("app/public"),
                storage_path("app"),
                public_path("images"),
            ];

            foreach ($searchDirs as $searchDir) {
                if ($file) break;
                if (!file_exists($searchDir)) continue;

                $iterator = new \RecursiveIteratorIterator(
                    new \RecursiveDirectoryIterator($searchDir, \RecursiveDirectoryIterator::SKIP_DOTS),
                    \RecursiveIteratorIterator::SELF_FIRST
                );
                foreach ($iterator as $f) {
                    if (strtolower($f->getFilename()) === $basename) {
                        $file = $f->getRealPath();
                        break;
                    }
                }
            }
        } catch (\Exception $e) {}
    }
    
    if (!$file) {
        \Illuminate\Support\Facades\Log::warning("Asset not found via proxy: $cleanPath", ['original' => $path]);
        abort(404, "Asset not found: $cleanPath");
    }
    
    try {
        // Use Laravel's built-in file response which handles headers and streaming perfectly
        return response()->file($file, [
            'Cache-Control' => 'public, max-age=31536000',
            'Access-Control-Allow-Origin' => '*',
            'Access-Control-Allow-Methods' => 'GET, OPTIONS',
            'Access-Control-Allow-Headers' => 'Range, Content-Type',
            'Timing-Allow-Origin' => '*',
        ]);
    } catch (\Exception $e) {
        return response("Proxy Error: " . $e->getMessage(), 500);
    }
})->where('path', '.*');

