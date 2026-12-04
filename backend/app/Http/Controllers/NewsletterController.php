<?php

namespace App\Http\Controllers;

use App\Models\Subscriber;
use Illuminate\Http\Request;

class NewsletterController extends Controller
{
    /**
     * Handle public newsletter subscription (API)
     */
    public function subscribe(Request $request)
    {
        $request->validate([
            'email' => 'required|email:rfc,dns|max:254',
        ]);

        // Extra sanitation: strip any tags and normalize
        $email = strtolower(strip_tags(trim($request->email)));

        $subscriber = Subscriber::firstOrCreate(
            ['email' => $email],
            ['is_active' => true]
        );

        if (!$subscriber->is_active) {
            $subscriber->update(['is_active' => true]);
        }


        \Illuminate\Support\Facades\Log::info('Newsletter subscription successful', ['email' => $request->email]);

        return response()->json([
            'success' => true,
            'message' => 'Thank you for joining our community!'
        ])->header('Access-Control-Allow-Origin', '*')
          ->header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS, PUT, DELETE')
          ->header('Access-Control-Allow-Headers', 'Content-Type, X-Auth-Token, Origin, Authorization');
    }

    /**
     * Admin view to see subscribers
     */
    public function index()
    {
        if (!auth()->user()->isAdmin() && !auth()->user()->hasPermission('manage_users')) {
            abort(403);
        }

        try {
            $subscribers = Subscriber::latest()->paginate(50);
        } catch (\Illuminate\Database\QueryException $e) {
            // Auto-repair if table is missing
            if (str_contains($e->getMessage(), "Base table or view not found")) {
                if (!\Illuminate\Support\Facades\Schema::hasTable('subscribers')) {
                    \Illuminate\Support\Facades\Schema::create('subscribers', function (\Illuminate\Database\Schema\Blueprint $table) {
                        $table->id();
                        $table->string('email')->unique();
                        $table->boolean('is_active')->default(true);
                        $table->timestamps();
                    });
                    return redirect()->route('admin.subscribers.index')->with('success', 'Database table was missing and has been auto-repaired.');
                }
            }
            throw $e;
        }
        
        return view('admin.subscribers.index', compact('subscribers'));
    }

    public function destroy(Subscriber $subscriber)
    {
        if (!auth()->user()->isAdmin()) abort(403);
        
        $subscriber->delete();
        return back()->with('success', 'Subscriber removed successfully.');
    }
}
