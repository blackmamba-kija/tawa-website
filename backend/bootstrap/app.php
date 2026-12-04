<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->append(\App\Http\Middleware\TrackVisits::class);
        $middleware->append(\App\Http\Middleware\SecurityHeaders::class);
        $middleware->statefulApi();
        $middleware->validateCsrfTokens(except: [
            'api/login',
            'api/subscribe',
            'api/testimonials',
        ]);
        $middleware->alias([
            'admin'      => \App\Http\Middleware\IsAdmin::class,
            'can_manage' => \App\Http\Middleware\CheckPermission::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(function (\Symfony\Component\HttpKernel\Exception\NotFoundHttpException $e, \Illuminate\Http\Request $request) {
            if ($request->is('api/*') || $request->expectsJson()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Requested endpoint not found.'
                ], 404);
            }

            // For all non-API web routes that don't exist: redirect to main frontend site
            $frontendUrl = config('app.frontend_url', env('FRONTEND_URL', 'http://localhost:8080'));
            return redirect($frontendUrl);
        });
    })->create();
