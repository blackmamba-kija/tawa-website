<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title>{{ config('app.name', 'TAWA - Management System') }}</title>
        
        <!-- Favicon -->
        <link rel="icon" type="image/png" href="{{ asset('images/tawa_logo_transparent.png') }}">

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
            <!-- Background Layer - Cinematic Safari -->
            <div class="absolute inset-0 z-0">
                <div 
                    class="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-[40s] animate-pan scale-110 opacity-40 brightness-75 contrast-[1.1] saturate-[1.1]"
                    style="background-image: url('{{ asset('images/auth-bg.png') }}')"
                ></div>
                <!-- Premium Dynamic Lighting Overlay -->
                <div class="absolute inset-0 bg-gradient-to-t from-[#020D06] via-[#020D06]/90 to-transparent"></div>
                <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-80"></div>
                <div class="absolute inset-0 backdrop-blur-[1px]"></div>
            </div>

            <!-- Content Area -->
            <div class="relative z-10 w-full max-w-[440px] px-6">
                <!-- Brand Identity -->
                <div class="flex flex-col items-center mb-10 transition-all duration-1000">
                    <div class="relative group cursor-default">
                        <div class="absolute inset-0 bg-[#C5A044]/20 blur-2xl rounded-full scale-150 transition-transform duration-1000"></div>
                        <img src="{{ asset('images/tawa_logo_transparent.png') }}" alt="TAWA" class="h-24 relative z-10 drop-shadow-[0_0_20px_rgba(197,160,68,0.3)] saturate-[1.2]">
                    </div>
                </div>

                <!-- Secure Entry Terminal Card -->
                <div class="w-full bg-[#05140A]/40 backdrop-blur-[40px] rounded-[2.5rem] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)] overflow-hidden relative">
                    {{ $slot }}
                    
                    <!-- Top Gradient Edge -->
                    <div class="absolute -top-[1px] left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-[#C5A044]/40 to-transparent"></div>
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
