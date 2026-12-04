<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TAWA CMS | Central Management</title>
    <!-- Favicon -->
    <link rel="icon" type="image/png" href="{{ asset('images/tawa_logo_transparent.png') }}">
    <!-- Google Fonts: Inter & Outfit -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@600;800;900&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    <style>
        html, body {
            background-color: #0A0F0A !important;
            margin: 0;
            padding: 0;
            height: 100%;
            overflow: hidden;
        }
        .glass-sidebar {
            background: linear-gradient(180deg, #1a2a1b 0%, #101810 100%);
            border-right: 1px solid rgba(212, 175, 55, 0.2);
        }
        .nav-item-active {
            background: linear-gradient(90deg, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0) 100%);
            border-left: 4px solid #d4af37;
            color: #d4af37 !important;
        }
        .dashboard-card {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.05);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .dashboard-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 20px -5px rgba(0, 0, 0, 0.5);
            border-color: rgba(212, 175, 55, 0.3);
        }
        .custom-scrollbar::-webkit-scrollbar {
            width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.02);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(212, 175, 55, 0.3);
            border-radius: 10px;
        }
        .premium-btn {
            background: linear-gradient(135deg, #2e4a30 0%, #1a2a1b 100%);
            transition: all 0.3s;
        }
        .premium-btn:hover {
            background: linear-gradient(135deg, #3d6140 0%, #2e4a30 100%);
            box-shadow: 0 4px 12px rgba(46, 74, 48, 0.3);
        }
        /* ── Form text-color fix ──────────────────────────────────── */
        /* Ensure all form elements inside the main content area     */
        /* always render dark, readable text on their light bgs.     */
        main input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="hidden"]):not([type="submit"]),
        main textarea,
        main select,
        .modal-card input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="hidden"]):not([type="submit"]),
        .modal-card textarea,
        .modal-card select {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.05);
            border-color: rgba(255, 255, 255, 0.1);
        }
        main input::placeholder,
        main textarea::placeholder,
        .modal-card input::placeholder,
        .modal-card textarea::placeholder {
            color: rgba(255, 255, 255, 0.3);
        }

        @keyframes pulse-gold {
            0% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.4); }
            70% { box-shadow: 0 0 0 10px rgba(212, 175, 55, 0); }
            100% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0); }
        }
        .pulse-gold {
            animation: pulse-gold 2s infinite;
        }
        /* Anti-black text enforcement */
        main *, .modal-card * {
            color-scheme: dark;
        }

        /* Ensure dropdown options are readable on all OS themes */
        option {
            background-color: #121812 !important;
            color: #ffffff !important;
        }

        .text-black, .text-gray-900, .text-gray-800, [class*="text-gray-7"], [class*="text-gray-8"], [class*="text-gray-9"], [class*="text-slate-"] {
            color: #ffffff !important;
        }
        .text-gray-700, .text-gray-600 {
            color: rgba(255, 255, 255, 0.7) !important;
        }
        .text-gray-500, .text-gray-400 {
            color: rgba(255, 255, 255, 0.4) !important;
        }
        @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
        }
        .animate-marquee {
            display: inline-block;
            animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
            animation-play-state: paused;
        }
    </style>
</head>
<body class="bg-[#0A0F0A] font-sans text-gray-100 antialiased flex min-h-screen">
    <!-- Sidebar -->
    <aside class="w-72 glass-sidebar text-white flex flex-col hidden lg:flex relative z-50">
        <!-- Logo Area -->
        <div class="h-24 flex flex-col items-center justify-center border-b border-white/5 px-6">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-tawa-gold rounded-lg flex items-center justify-center shadow-lg transform rotate-3 pulse-gold">
                    <span class="text-tawa-green font-black text-xl italic">T</span>
                </div>
                <div>
                    <h2 class="font-display font-black text-lg leading-none tracking-tight">TAWA <span class="text-tawa-gold">CMS</span></h2>
                    <p class="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">Management Suite</p>
                </div>
            </div>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 overflow-y-auto py-8 px-4 space-y-2 custom-scrollbar">
            <p class="px-4 text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-4">Core Console</p>
            
            <a href="{{ route('admin.dashboard') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.dashboard') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.dashboard') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span class="font-semibold text-sm">Dashboard</span>
            </a>

            @if(auth()->user()->hasPermission('manage_destinations'))
            <a href="{{ route('admin.destinations.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.destinations.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.destinations.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span class="font-semibold text-sm">Destinations</span>
            </a>
            @endif

            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_zones'))
            <a href="{{ route('admin.zones.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.zones.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.zones.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span class="font-semibold text-sm">Zone Control</span>
            </a>
            @endif
            
            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_news') || auth()->user()->hasPermission('manage_announcements') || auth()->user()->hasPermission('manage_media'))
            <p class="px-4 text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mt-8 mb-4">Content Library</p>
            
            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_sliders'))
            <a href="{{ route('admin.sliders.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.sliders.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.sliders.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span class="font-semibold text-sm">Home Sliders</span>
            </a>
            @endif

            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_news') || auth()->user()->hasPermission('manage_announcements') || auth()->user()->hasPermission('manage_media'))
            <a href="{{ route('admin.media-centre.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.media-centre.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.media-centre.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span class="font-semibold text-sm">Media Centre</span>
            </a>
            @endif

            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_publications'))
            <a href="{{ route('admin.publications.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.publications.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.publications.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h12M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span class="font-semibold text-sm">Publications</span>
            </a>
            @endif

            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_investments'))
            <a href="{{ route('admin.investments.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.investments.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.investments.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span class="font-semibold text-sm">Investments</span>
            </a>
            @endif

            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_tourism'))
            <a href="{{ route('admin.tourism.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.tourism.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.tourism.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2 2 2 0 012 2v.621M14.4 9L14 20M3 12a9 9 0 1118 0 9 9 0 01-18 0z" />
                </svg>
                <span class="font-semibold text-sm">Tourism</span>
            </a>
            <a href="{{ route('admin.visitor-hub.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.visitor-hub.*') || request()->routeIs('admin.plan-visit.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.visitor-hub.*') || request()->routeIs('admin.plan-visit.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <div class="flex-1">
                    <div class="flex items-center justify-between">
                        <span class="font-semibold text-sm">Plan to Visit</span>
                        <span class="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-tawa-gold/20 text-tawa-gold">Tariffs</span>
                    </div>
                    <p class="text-[9px] text-white/30 font-medium tracking-wide">Tariffs, Rules & Permits</p>
                </div>
            </a>
            @endif
            
            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_testimonials'))
            <a href="{{ route('admin.media-centre.testimonials.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.media-centre.testimonials.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.media-centre.testimonials.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <span class="font-semibold text-sm">Comments & Testimonials</span>
            </a>
            @endif
            @endif

            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_about') || auth()->user()->hasPermission('manage_about_page') || auth()->user()->hasPermission('manage_moderation') || auth()->user()->hasPermission('manage_users'))
            <p class="px-4 text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mt-8 mb-4">Institutional</p>
            
            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_about'))
            <a href="{{ route('admin.about.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.about.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.about.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span class="font-semibold text-sm">Home About (Mini)</span>
            </a>
            @endif

            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_about_page'))
            <a href="{{ route('admin.about-page.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.about-page.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.about-page.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168 0.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332 0.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332 0.477-4.5 1.253" />
                </svg>
                <span class="font-semibold text-sm">Full About & History</span>
            </a>
            @endif

            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_moderation'))
            <a href="{{ route('admin.moderation.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.moderation.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.moderation.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span class="font-semibold text-sm">Request for Approval</span>
            </a>
            @endif

            @if(auth()->user()->isAdmin() || auth()->user()->hasPermission('manage_users'))
            <a href="{{ route('admin.users.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.users.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.users.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 01-12 0v1zm0 0h6v-1a6 6 0 0112 0v1z" />
                </svg>
                <span class="font-semibold text-sm">User Access</span>
            </a>
            <a href="{{ route('admin.subscribers.index') }}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group {{ request()->routeIs('admin.subscribers.*') ? 'nav-item-active' : 'text-white/60 hover:text-white hover:bg-white/5' }}">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 {{ request()->routeIs('admin.subscribers.*') ? 'text-tawa-gold' : 'text-white/30 group-hover:text-tawa-gold' }}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span class="font-semibold text-sm">Newsletter Subs</span>
            </a>
            @endif
            @endif
        </nav>

        <!-- User Profile -->
        <div class="p-6 border-t border-white/5 bg-black/20">
            <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-full bg-tawa-green-light flex items-center justify-center text-tawa-gold font-black shadow-inner border border-tawa-gold/20">
                    {{ substr(auth()->user()->name ?? 'A', 0, 1) }}
                </div>
                <div class="flex-1 min-w-0">
                    <p class="text-sm font-bold text-white truncate">{{ auth()->user()->name ?? 'Administrator' }}</p>
                    <p class="text-[10px] font-black text-tawa-gold uppercase tracking-wider">{{ auth()->user()->role ?? 'Super Admin' }}</p>
                </div>
            </div>
            <form method="POST" action="/logout">
                @csrf
                <button type="submit" class="w-full py-2.5 rounded-lg border border-white/10 text-white/60 text-xs font-bold uppercase tracking-widest hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all">
                    Sign Out
                </button>
            </form>
        </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col overflow-hidden relative">
        <!-- Background Decoration -->
        <div class="absolute top-0 right-0 w-1/3 h-64 bg-tawa-gold/5 blur-[120px] pointer-events-none"></div>
        <div class="absolute bottom-0 left-0 w-1/4 h-64 bg-tawa-green/5 blur-[100px] pointer-events-none"></div>

        <!-- Top Header -->
        <header class="h-24 bg-white/[0.02] backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-8 relative z-40" x-data="{ notificationOpen: false }">
            <div>
                <h1 class="text-2xl font-display font-black text-white tracking-tight">@yield('header', 'Dashboard Console')</h1>
                <p class="text-xs font-semibold text-white/40 mt-0.5">Welcome back to your command center.</p>
            </div>
            
            <div class="flex-1 max-w-4xl mx-8 hidden lg:flex items-center">
                <div class="w-full flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-5 py-2 overflow-hidden backdrop-blur-md">
                    <div class="flex-shrink-0 flex items-center gap-2">
                        <span class="w-2 h-2 bg-tawa-gold rounded-full animate-ping"></span>
                        <span class="text-[9px] font-black text-tawa-gold uppercase tracking-[0.2em] whitespace-nowrap">Intelligence Stream</span>
                    </div>
                    <div class="w-px h-4 bg-white/10 mx-2"></div>
                    <div class="flex-1 overflow-hidden relative">
                        <div class="whitespace-nowrap animate-marquee inline-block text-[11px] font-bold text-white/50">
                            @php
                                $upEvents = \App\Models\NewsEvent::where('category', 'Upcoming')->latest()->take(2)->get();
                                $ltNews = \App\Models\NewsEvent::where('category', '!=', 'Upcoming')->latest()->take(2)->get();
                                $announcements = \App\Models\Announcement::latest()->take(2) ->get();
                                
                                $tickerItems = collect();
                                foreach($upEvents as $e) $tickerItems->push("UPCOMING: {$e->title}");
                                foreach($ltNews as $n) $tickerItems->push("NEWS: {$n->title}");
                                foreach($announcements as $a) $tickerItems->push("ANNOUNCEMENT: {$a->title}");
                            @endphp
                            
                            @if($tickerItems->isNotEmpty())
                                @foreach($tickerItems as $item)
                                    <span class="mx-10">{{ $item }}</span>
                                @endforeach
                                {{-- Duplicate for seamless loop --}}
                                @foreach($tickerItems as $item)
                                    <span class="mx-10">{{ $item }}</span>
                                @endforeach
                            @else
                                <span class="mx-10">All systems operational. Ecosystem monitoring active. No active broadcasts.</span>
                                <span class="mx-10">All systems operational. Ecosystem monitoring active. No active broadcasts.</span>
                            @endif
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="flex items-center gap-4">
                <!-- Notification Bell -->
                <div class="relative">
                    <button @click="notificationOpen = !notificationOpen" class="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/30 hover:text-tawa-gold hover:border-tawa-gold/30 transition-all relative">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        @php 
                            $pendingCount = \App\Models\NewsEvent::where('status', 'pending')->count() +
                                           \App\Models\Announcement::where('status', 'pending')->count() +
                                           \App\Models\Publication::where('status', 'pending')->count() +
                                           \App\Models\Destination::where('status', 'pending')->count() +
                                           \App\Models\MediaPhoto::where('status', 'pending')->count() +
                                           \App\Models\MediaVideo::where('status', 'pending')->count() +
                                           \App\Models\DestinationGallery::where('status', 'pending')->count() +
                                           \App\Models\Testimonial::where('status', 'pending')->count();
                        @endphp
                        @if($pendingCount > 0)
                            <span class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-[#0A0F0A] text-[8px] font-black text-white flex items-center justify-center animate-pulse">{{ $pendingCount }}</span>
                        @endif
                    </button>

                    <!-- Notification Dropdown -->
                    <div x-show="notificationOpen" @click.away="notificationOpen = false" x-transition:enter="transition ease-out duration-200" x-transition:enter-start="opacity-0 scale-95" x-transition:enter-end="opacity-100 scale-100" class="absolute right-0 mt-4 w-80 bg-[#121812] border border-white/10 rounded-3xl shadow-2xl overflow-hidden z-[100]">
                        <div class="p-5 border-b border-white/5 bg-white/[0.02]">
                            <h3 class="text-sm font-black text-white uppercase tracking-widest">Tactical Alerts</h3>
                        </div>
                        <div class="max-h-96 overflow-y-auto custom-scrollbar">
                            @if($pendingCount > 0)
                                <a href="{{ route('admin.moderation.index') }}" class="p-5 flex items-start gap-4 hover:bg-white/[0.03] transition-colors border-b border-white/[0.02] group">
                                    <div class="w-10 h-10 rounded-2xl bg-tawa-gold/10 flex items-center justify-center text-tawa-gold group-hover:bg-tawa-gold group-hover:text-tawa-green transition-all">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                    </div>
                                    <div>
                                        <p class="text-xs font-bold text-white">Pending Approvals</p>
                                        <p class="text-[10px] text-white/40 mt-1 uppercase tracking-tight">You have {{ $pendingCount }} items waiting for moderation review.</p>
                                    </div>
                                </a>
                            @else
                                <div class="p-12 text-center">
                                    <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/10 mx-auto mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                                    </div>
                                    <p class="text-[10px] font-black text-white/20 uppercase tracking-widest">No Alerts</p>
                                </div>
                            @endif
                        </div>
                        <a href="{{ route('admin.moderation.index') }}" class="p-4 bg-white/[0.03] block text-center text-[10px] font-black text-tawa-gold uppercase tracking-[0.2em] hover:bg-tawa-gold hover:text-tawa-green transition-all">View All Activity</a>
                    </div>
                </div>

                <div class="h-8 w-px bg-white/5 mx-2"></div>
                <div class="text-right hidden sm:block">
                    <p class="text-[10px] font-black text-white/20 uppercase tracking-widest">Local Server Time</p>
                    <p class="text-xs font-bold text-white/60">{{ now()->format('H:i') }} • {{ now()->format('d M, Y') }}</p>
                </div>
            </div>
        </header>

        <!-- Scrollable Area -->
        <div class="flex-1 overflow-y-auto p-8 custom-scrollbar relative z-30" x-data="{ 
            successVisible: true, 
            errorVisible: true,
            init() {
                setTimeout(() => this.successVisible = false, 5000);
                setTimeout(() => this.errorVisible = false, 8000);
            }
        }">
            @if(session('success'))
                <div x-show="successVisible" x-transition:leave="transition ease-in duration-500" x-transition:leave-start="opacity-100 translate-y-0" x-transition:leave-end="opacity-0 -translate-y-4" class="mb-6 flex items-center gap-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-6 py-4 rounded-2xl shadow-lg animate-in fade-in slide-in-from-top-4 duration-500 backdrop-blur-md">
                    <div class="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-[#0A0F0A]">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
                    </div>
                    <div class="flex-1">
                        <p class="font-bold text-sm">Success Resolution</p>
                        <p class="text-xs font-medium opacity-80">{{ session('success') }}</p>
                    </div>
                    <button @click="successVisible = false" class="text-emerald-400/40 hover:text-emerald-400"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
                </div>
            @endif

            @if(session('error'))
                <div x-show="errorVisible" x-transition:leave="transition ease-in duration-500" x-transition:leave-start="opacity-100 translate-y-0" x-transition:leave-end="opacity-0 -translate-y-4" class="mb-6 flex items-center gap-4 bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-4 rounded-2xl shadow-lg backdrop-blur-md">
                    <div class="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-[#0A0F0A]">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
                    </div>
                    <div class="flex-1">
                        <p class="font-bold text-sm">Security Alert</p>
                        <p class="text-xs font-medium opacity-80">{{ session('error') }}</p>
                    </div>
                    <button @click="errorVisible = false" class="text-red-400/40 hover:text-red-400"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
                </div>
            @endif
            
            @yield('content')
        </div>
        
        <!-- Subtle Footer -->
        <footer class="h-12 px-8 flex items-center justify-between text-[10px] font-bold text-white/20 border-t border-white/5 bg-black/20 relative z-40">
            <span class="uppercase tracking-widest">&copy; {{ date('Y') }} TAWA - CMS V2.5</span>
            <div class="flex gap-4">
                <span class="text-tawa-gold uppercase tracking-widest">Protected Environment</span>
                <span class="uppercase tracking-widest">Digital Conservation Support</span>
            </div>
        </footer>
    </main>
    @stack('scripts')
</body>
</html>
