<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * SecurityHeaders Middleware
 *
 * Adds hardened HTTP security headers to every response to protect against:
 * - Clickjacking (X-Frame-Options)
 * - MIME-type sniffing attacks (X-Content-Type-Options)
 * - XSS via reflected scripts (Content-Security-Policy, X-XSS-Protection)
 * - Information leakage (X-Powered-By removal, Referrer-Policy)
 * - Protocol downgrade attacks (Strict-Transport-Security for HTTPS)
 */
class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Prevent Clickjacking: Block page from being embedded in iframes
        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');

        // Prevent MIME Sniffing: Force browser to use declared Content-Type
        $response->headers->set('X-Content-Type-Options', 'nosniff');

        // XSS Filter for older browsers
        $response->headers->set('X-XSS-Protection', '1; mode=block');

        // Control referrer information leakage
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');

        // Remove server/technology fingerprinting headers
        $response->headers->remove('X-Powered-By');
        $response->headers->remove('Server');

        // Permissions Policy: Restrict access to sensitive browser APIs
        $response->headers->set(
            'Permissions-Policy',
            'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=()'
        );

        // HTTP Strict Transport Security (only applies in production over HTTPS)
        if (app()->environment('production')) {
            $response->headers->set(
                'Strict-Transport-Security',
                'max-age=31536000; includeSubDomains; preload'
            );
        }

        // Content Security Policy - configured for TAWA frontend and API
        $frontendUrl = config('app.frontend_url', 'https://tawa.go.tz');
        $csp = implode('; ', [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline' 'unsafe-eval' {$frontendUrl}",
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com {$frontendUrl}",
            "font-src 'self' https://fonts.gstatic.com data:",
            "img-src 'self' data: blob: https: {$frontendUrl}",
            "connect-src 'self' {$frontendUrl}",
            "media-src 'self' blob: {$frontendUrl}",
            "frame-ancestors 'self'",
            "base-uri 'self'",
            "form-action 'self'",
        ]);
        $response->headers->set('Content-Security-Policy', $csp);

        return $response;
    }
}
