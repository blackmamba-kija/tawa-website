<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title>{{ config('app.name', 'TAWA - Management System') }}</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">

        <!-- Scripts -->
        @vite(['resources/css/app.css', 'resources/js/app.js'])
        
        <style>
            :root {
                --tawa-green: #4B772E; /* From the Logo text/hills */
                --tawa-green-dark: #2D4B1F; /* From the Logo border */
                --tawa-gold: #C5A044; /* Premium brand gold */
                --tawa-tan: #BA9C5E; /* From the Logo paths */
            }
            body { font-family: 'Plus Jakarta Sans', sans-serif; }
            .font-outfit { font-family: 'Outfit', sans-serif; }
            
            @keyframes pan-slow {
                0% { transform: scale(1.1) translateX(0); }
                100% { transform: scale(1) translateX(-2%); }
            }
            .animate-pan {
                animation: pan-slow 40s linear infinite alternate;
            }
            .glass-panel {
                background: rgba(10, 30, 15, 0.7);
                backdrop-filter: blur(20px) saturate(160%);
                -webkit-backdrop-filter: blur(20px) saturate(160%);
                border: 1px solid rgba(255, 255, 255, 0.1);
                box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.7);
            }
        </style>
    </head>
    <body class="antialiased text-white selection:bg-[#C5A044]/30 bg-black">
        <div class="min-h-screen relative flex flex-col items-center justify-center p-4 overflow-hidden">
            <!-- Background Layer - Safari Adventure -->
            <div class="absolute inset-0 z-0">
                <div 
                    class="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[40s] animate-pan scale-110"
                    style="background-image: url('{{ asset('images/login-bg.webp') }}')"
                ></div>
                <!-- Dynamic Lighting Overlay -->
                <div class="absolute inset-0 bg-gradient-to-tr from-[#071a0f]/95 via-transparent to-black/40"></div>
                <div class="absolute inset-0 bg-black/30 backdrop-blur-[1px]"></div>
            </div>

            <!-- Content Area -->
            <div class="relative z-10 w-full max-w-[500px] animate-in fade-in slide-in-from-bottom-12 duration-1000">
                <!-- Branded Header -->
                <div class="flex flex-col items-center mb-12">
                    <div class="mb-8 drop-shadow-[0_15px_15px_rgba(0,0,0,0.4)] transform hover:scale-105 transition-transform duration-700">
                        <img src="{{ asset('images/tawa_logo_transparent.png') }}" alt="TAWA Logo" class="h-36 w-auto">
                    </div>
                    <div class="text-center">
                        <h1 class="text-4xl font-extrabold tracking-tight font-outfit text-white drop-shadow-lg mb-1">
                             <span class="text-[#4B772E]">TAWA</span> PORTAL
                        </h1>
                        <p class="text-[#C5A044] font-bold text-[11px] tracking-[0.5em] uppercase opacity-80">
                            Management & Administration
                        </p>
                    </div>
                </div>

                <!-- Form Card -->
                <div class="glass-panel rounded-[3rem] overflow-hidden border-t border-white/20">
                    <div class="p-10 sm:p-14">
                        {{ $slot }}
                    </div>
                </div>

                <!-- Footer Signage -->
                <div class="mt-12 text-center">
                    <p class="text-white/20 text-[9px] font-black tracking-[0.6em] uppercase">
                        &copy; {{ date('Y') }} Tanzania Wildlife Management Authority
                    </p>
                </div>
            </div>
        </div>
    </body>
</html>
