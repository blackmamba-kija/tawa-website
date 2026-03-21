<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TAWA CMS</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        .safari-green { background-color: #2e4a30; }
        .safari-gold { background-color: #d4af37; }
    </style>
</head>
<body class="bg-gray-100 flex h-screen overflow-hidden">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-900 text-white flex flex-col hidden md:flex">
        <div class="h-16 flex items-center justify-center font-bold text-xl border-b border-gray-800">
            TAWA CMS
        </div>
        <nav class="flex-1 overflow-y-auto py-4 px-3 space-y-1">
            <a href="{{ route('admin.dashboard') }}" class="block px-3 py-2 rounded text-gray-300 hover:bg-gray-800 hover:text-white">Dashboard</a>
            <a href="{{ route('admin.destinations.index') }}" class="block px-3 py-2 rounded text-gray-300 hover:bg-gray-800 hover:text-white">Destinations</a>
            
            @if(auth()->user()->isAdmin())
            <a href="{{ route('admin.sliders.index') }}" class="block px-3 py-2 rounded text-gray-300 hover:bg-gray-800 hover:text-white">Home Sliders</a>
            <a href="{{ route('admin.publications.index') }}" class="block px-3 py-2 rounded text-gray-300 hover:bg-gray-800 hover:text-white">Publications</a>
            @endif
        </nav>
        <div class="p-4 border-t border-gray-800 text-sm font-semibold">
            {{ auth()->user()->name ?? 'User' }}
            <form method="POST" action="/logout" class="mt-2 text-red-400">
                @csrf
                <button type="submit" class="hover:underline">Logout</button>
            </form>
        </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col overflow-hidden">
        <header class="h-16 bg-white border-b flex items-center px-6">
            <h1 class="text-xl font-bold text-gray-800">@yield('header', 'Dashboard')</h1>
        </header>

        <div class="flex-1 overflow-y-auto p-6 bg-gray-50">
            @if(session('success'))
                <div class="mb-4 bg-green-100 text-green-700 p-3 rounded shadow-sm border border-green-200">
                    {{ session('success') }}
                </div>
            @endif
            @if(session('error'))
                <div class="mb-4 bg-red-100 text-red-700 p-3 rounded shadow-sm border border-red-200">
                    {{ session('error') }}
                </div>
            @endif
            
            @yield('content')
        </div>
    </main>
</body>
</html>
