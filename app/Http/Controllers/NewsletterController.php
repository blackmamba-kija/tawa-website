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
            'email' => 'required|email'
        ]);

        $subscriber = Subscriber::firstOrCreate(
            ['email' => $request->email],
            ['is_active' => true]
        );

        if (!$subscriber->is_active) {
            $subscriber->update(['is_active' => true]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Thank you for joining our community!'
        ]);
    }

    /**
     * Admin view to see subscribers
     */
    public function index()
    {
        if (!auth()->user()->isAdmin() && !auth()->user()->hasPermission('manage_users')) {
            abort(403);
        }

        $subscribers = Subscriber::latest()->paginate(50);
        return view('admin.subscribers.index', compact('subscribers'));
    }

    public function destroy(Subscriber $subscriber)
    {
        if (!auth()->user()->isAdmin()) abort(403);
        
        $subscriber->delete();
        return back()->with('success', 'Subscriber removed successfully.');
    }
}
