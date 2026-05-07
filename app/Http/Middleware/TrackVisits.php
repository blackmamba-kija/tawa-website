<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use App\Models\Visitor;
use Symfony\Component\HttpFoundation\Response;

class TrackVisits
{
    public function handle(Request $request, Closure $next): Response
    {
        // Simple tracking: Log unique IP per hour or just every request for simplicity
        // To avoid flooding, we could check if this IP has visited in the last hour
        $ip = $request->ip();
        
        // Don't track if it's an admin request or a common bot
        if (!$request->is('admin*') && !$request->is('api/admin*')) {
            try {
                // To ensure "one refresh = one count", we prevent duplicate logs from the same IP
                // within a short 5-second window (handling multiple simultaneous API calls on one page load)
                $alreadyTracked = Visitor::where('ip_address', $ip)
                    ->where('visited_at', '>=', now()->subSeconds(5))
                    ->exists();

                if (!$alreadyTracked) {
                    Visitor::create([
                        'ip_address' => $ip,
                        'user_agent' => $request->userAgent(),
                        'visited_at' => now(),
                    ]);
                }
            } catch (\Exception $e) {
                // Table might not exist yet, skip tracking silently
            }
        }

        return $next($request);
    }
}
