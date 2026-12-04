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
use App\Models\MediaVideo;
use App\Models\Publication;
use App\Models\NewsEvent;
use App\Models\Announcement;
use App\Http\Controllers\Auth\ApiAuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\ChatbotController;

Route::get('/search', [SearchController::class, 'search']);
Route::post('/chatbot/log', [ChatbotController::class, 'logInteraction']);

// Public Navbar Settings (must be before auth middleware group to avoid 401 for unauthenticated users)
Route::get('/navbar-settings', function() {
    try {
        return response()->json(\App\Models\NavbarSetting::all()->pluck('bg_image', 'label'));
    } catch (\Throwable $e) {
        return response()->json([]);
    }
});

Route::post('/login', [ApiAuthController::class, 'login'])->middleware('throttle:6,1');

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

    // User Management (Strictly protected by can_manage:manage_users)
    Route::middleware('can_manage:manage_users')->group(function () {
        Route::get('/users', [UserController::class, 'apiIndex']);
        Route::post('/users', [UserController::class, 'apiStore']);
        Route::put('/users/{user}', [UserController::class, 'apiUpdate']);
        Route::patch('/users/{user}/toggle', [UserController::class, 'apiToggleStatus']);
        Route::delete('/users/{user}', [UserController::class, 'apiDestroy']);
    });

    // Publication Management
    Route::post('/publications', [\App\Http\Controllers\PublicationController::class, 'apiStore']);
    Route::delete('/publications/{id}', [\App\Http\Controllers\PublicationController::class, 'apiDestroy']);

    // Navbar Settings (update only - GET is public above)
    Route::post('/navbar-settings/update', [\App\Http\Controllers\AboutPageController::class, 'updateNavbarSettings']);
});

// (public /navbar-settings moved to top of file)

// Dummy pages route to prevent frontend 404s
Route::get('/pages/{slug}', function ($slug) {
    return response()->json([
        'success' => true,
        'slug' => $slug,
        'content' => null // Fallback to getHome() data
    ]);
});


Route::get('/home', function () {
    return \Illuminate\Support\Facades\Cache::remember('home_api_data', 3600, function() {
        // Select only necessary fields for performance
        
        return response()->json([
            'success' => true,
            'sliders' => HomeSlider::with('destination')->where('is_active', true)->orderBy('sort_order')->get(),
            'about' => \App\Models\HomeAbout::first(),
            'management' => ManagementMember::orderBy('sort_order')->get(),
            'board' => BoardMember::orderBy('sort_order')->get(),
            'publications' => Publication::where('is_active', true)->where('status', 'published')->latest()->take(3)->get(),
            'media' => MediaPhoto::where('status', 'published')->latest()->take(6)->get(),
            'announcements' => Announcement::where('is_active', true)
                ->where('status', 'published')
                ->where(function($q) {
                    $q->whereNull('destination_id')
                      ->orWhere('show_on_main', true);
                })
                ->latest()->take(10)->get(), 
            'news' => NewsEvent::where('is_published', true)
                ->where('status', 'published')
                ->where(function($q) {
                    $q->whereNull('destination_id')
                      ->orWhere('show_on_main', true);
                })
                ->latest()->take(3)->get()
                ->map(function($item) {
                    $item->summary = \Illuminate\Support\Str::limit(strip_tags($item->content), 160);
                    unset($item->content);
                    return $item;
                }),
            // Exclusive Safaris
            'featured_destinations' => Destination::where('is_active', true)
                ->where(function($q) {
                    $q->where('is_featured', true)
                      ->orWhere('tours', 'like', '%"is_exclusive":true%')
                      ->orWhere('tours', 'like', '%"is_exclusive":1%');
                })
                ->get(),
        ]);
    })->getContent();
});


Route::get('/destinations', function () {
    return \Illuminate\Support\Facades\Cache::remember('all_destinations_list', 3600, function() {
        return response()->json(Destination::with('gallery')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get());
    })->getContent();
});

Route::get('/destinations/{slug}', function ($slug) {
    $query = Destination::with('gallery')->where('is_active', true);
    
    // Fuzzy matching for slug (e.g. wamimbiki matches wami-mbiki)
    if (is_numeric($slug)) {
        $dest = $query->find($slug);
    } else {
        $dest = $query->where('slug', $slug)->first();
        if (!$dest) {
            $dest = Destination::with('gallery')
                ->where('is_active', true)
                ->whereRaw("REPLACE(slug, '-', '') = ?", [str_replace('-', '', $slug)])
                ->first();
        }
    }
    
    if (!$dest) return response()->json(['message' => 'Destination not found'], 404);
    
    // Include linked sliders for this destination
    $dest->sliders = HomeSlider::where('destination_id', $dest->id)->where('is_active', true)->orderBy('sort_order')->get();
    
    $news = \App\Models\NewsEvent::where('destination_id', $dest->id)->where('is_published', true)->where('status', 'published')->latest()->get();
    $announcements = \App\Models\Announcement::where('destination_id', $dest->id)->where('is_active', true)->where('status', 'published')->latest()->get();
    $publications = \App\Models\Publication::where('destination_id', $dest->id)->where('is_active', true)->where('status', 'published')->latest()->get();
    
    $dest->news = $news->merge($announcements)->sortByDesc('created_at')->values();
    $dest->publications = $publications;
    
    return response()->json($dest);
});

Route::get('/zones', function () {
    return response()->json(\App\Models\Zone::with(['destinations' => function($q) {
        $q->where('status', 'published')->where('is_active', true);
    }])->get());
});

Route::get('/zones/{slug}', function ($slug) {
    $zone = \App\Models\Zone::with(['destinations' => function($q) {
        $q->where('status', 'published')->where('is_active', true);
    }])->where('slug', $slug)->first();
    if (!$zone) return response()->json(['message' => 'Zone not found'], 404);
    return response()->json($zone);
});

Route::get('/publications', function (Request $request) {
    $cat = $request->query('category');
    $cacheKey = 'publications_list_' . ($cat ?? 'all');
    
    return \Illuminate\Support\Facades\Cache::remember($cacheKey, 3600, function() use ($cat) {
        $query = Publication::where('is_active', true)->where('status', 'published');
        
        $query->where(function($q) {
            $q->whereNull('destination_id')
              ->orWhere('show_on_main', true);
        });

        if ($cat && $cat !== 'All Publications') {
            $query->where('category', $cat);
        }
        
        return response()->json($query->orderBy('id', 'desc')->get());
    })->getContent();
});

Route::get('/news', function (Request $request) {
    $destId = $request->query('destination_id');
    $cacheKey = 'news_list_' . ($destId ?? 'main');
    
    return \Illuminate\Support\Facades\Cache::remember($cacheKey, 1800, function() use ($destId) {
        $query = NewsEvent::where('is_published', true)->where('status', 'published');
        
        if ($destId) {
            $query->where('destination_id', $destId);
        } else {
            $query->where(function($q) {
                $q->whereNull('destination_id')
                ->orWhere('show_on_main', true);
            });
        }
        
        return response()->json($query->latest()->get()->map(function($item) {
            $item->summary = \Illuminate\Support\Str::limit(strip_tags($item->content), 200);
            unset($item->content);
            return $item;
        }));
    })->getContent();
});

Route::get('/news/latest', function () {
    return \Illuminate\Support\Facades\Cache::remember('news_latest_compact', 1800, function() {
        $news = NewsEvent::where('is_published', true)
            ->where('status', 'published')
            ->where(function($q) {
                $q->whereNull('destination_id')
                  ->orWhere('show_on_main', true);
            })
            ->latest()->take(6)->get();

        // Attach plain text summary for fast loading
        foreach ($news as $item) {
            $item->summary = \Illuminate\Support\Str::limit(strip_tags($item->content), 160);
            unset($item->content); // Exclude heavy HTML
        }
        
        return response()->json($news);
    })->getContent();
});

Route::get('/news/{slug}', function ($slug) {
    // Single article view SHOULD return full content, but we still cache it
    $cacheKey = "article_detail_{$slug}";
    
    return \Illuminate\Support\Facades\Cache::remember($cacheKey, 3600, function() use ($slug) {
        $article = NewsEvent::with('gallery')->where('slug', $slug)->where('status', 'published')->first();
        
        if (!$article && is_numeric($slug)) {
            $article = NewsEvent::with('gallery')->where('id', $slug)->where('status', 'published')->first();
        }
        
        if (!$article) {
            $id = str_replace('ann-', '', $slug);
            if (is_numeric($id)) {
                $article = Announcement::where('id', $id)->where('status', 'published')->first();
                if ($article) {
                    $article->category = $article->type ?? 'General';
                    $article->image = $article->image_path;
                }
            }
        }
        
        return $article ? response()->json($article) : abort(404);
    })->getContent();
});

Route::get('/announcements', function () {
    return \Illuminate\Support\Facades\Cache::remember('announcements_all', 1800, function() {
        return response()->json(Announcement::where('is_active', true)
            ->where('status', 'published')
            ->where(function($q) {
                $q->whereNull('destination_id')
                  ->orWhere('show_on_main', true);
            })
            ->latest()->get());
    })->getContent();
});

Route::get('/media/featured', function () {
    return \Illuminate\Support\Facades\Cache::remember('media_featured', 3600, function() {
        return response()->json(MediaPhoto::where('is_featured', true)->latest()->take(6)->get());
    })->getContent();
});

Route::get('/media/gallery', function () {
    return \Illuminate\Support\Facades\Cache::remember('media_gallery_all', 3600, function() {
        return response()->json(MediaPhoto::orderBy('sort_order')->get());
    })->getContent();
});

Route::get('/media/videos', function () {
    return \Illuminate\Support\Facades\Cache::remember('media_videos_all', 3600, function() {
        return response()->json(MediaVideo::orderBy('sort_order')->get());
    })->getContent();
});


// Testimonials (Throttled against bot flooding)
Route::get('/testimonials', [\App\Http\Controllers\TestimonialController::class, 'index']);
Route::post('/testimonials', [\App\Http\Controllers\TestimonialController::class, 'store'])->middleware('throttle:10,1');

// Public About Page Data
Route::get('/about-page', [\App\Http\Controllers\AboutPageController::class, 'getApiData']);

// Investments & Tourism
Route::get('/investments', [\App\Http\Controllers\InvestmentPageController::class, 'getApiData']);
Route::get('/tourism', [\App\Http\Controllers\TourismPageController::class, 'getApiData']);
Route::get('/calculator-rates', [\App\Http\Controllers\TourismPageController::class, 'getCalculatorRates']);

// Visitor Stats
Route::get('/visitor-stats', [\App\Http\Controllers\VisitorStatsController::class, 'getStats']);

// Newsletter Subscription (Throttled against email bombing)
Route::post('/subscribe', [\App\Http\Controllers\NewsletterController::class, 'subscribe'])->middleware('throttle:10,1');

// API Fallback: Clean JSON 404 response for unknown API endpoints
Route::fallback(function () {
    return response()->json([
        'success' => false,
        'message' => 'API endpoint not found.'
    ], 404);
});
