<x-guest-layout>
    <!-- Branding Context -->
    <div class="mb-14 text-center">
        <h2 class="text-4xl font-extrabold text-white mb-3 tracking-tight font-outfit uppercase">Portal Access</h2>
        <p class="text-white/40 text-[10px] font-black tracking-[0.2em] uppercase">Authorized Personnel Only</p>
    </div>

    <!-- Session Status -->
    @if (session('status'))
        <div class="mb-10 text-center animate-in fade-in transition-all duration-300">
            <div class="inline-flex items-center gap-2 bg-[#4B772E]/20 text-[#4B772E] px-6 py-3 rounded-2xl border border-[#4B772E]/30 text-xs font-black tracking-widest uppercase backdrop-blur-md">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                </svg>
                {{ session('status') }}
            </div>
        </div>
    @endif

    <form method="POST" action="{{ route('login') }}" class="space-y-12">
        @csrf

        <!-- Email Address -->
        <div class="relative group">
            <label for="email" class="block text-[10px] font-black text-white/50 ml-1 mb-4 tracking-[0.3em] uppercase transition-colors group-focus-within:text-[#4B772E]">Registered Email</label>
            <div class="relative overflow-hidden rounded-[1.5rem] transition-all duration-500 group-focus-within:ring-2 group-focus-within:ring-[#4B772E]/40 group-focus-within:bg-white/[0.05]">
                <input id="email" 
                       class="block w-full h-18 bg-black/40 border border-white/10 text-white placeholder:text-white/10 focus:outline-none focus:ring-0 focus:border-[#4B772E]/50 transition-all px-8 py-5 text-lg font-medium tracking-wide" 
                       type="email" name="email" 
                       :value="old('email')" 
                       placeholder="admin@tawa.go.tz"
                       required autofocus autocomplete="username" />
            </div>
            <x-input-error :messages="$errors->get('email')" class="mt-4 text-red-500 font-bold text-[9px] ml-2 tracking-widest uppercase" />
        </div>

        <!-- Password -->
        <div class="relative group">
            <div class="flex items-center justify-between ml-1 mb-4">
                <label for="password" class="block text-[10px] font-black text-white/50 tracking-[0.3em] uppercase transition-colors group-focus-within:text-[#4B772E]">Security Key</label>
                @if (Route::has('password.request'))
                    <a class="text-[9px] font-black text-[#C5A044] hover:text-white transition-all uppercase tracking-[0.2em]" href="{{ route('password.request') }}">
                        Recovery?
                    </a>
                @endif
            </div>
            <div class="relative overflow-hidden rounded-[1.5rem] transition-all duration-500 group-focus-within:ring-2 group-focus-within:ring-[#4B772E]/40 group-focus-within:bg-white/[0.05]">
                <input id="password" 
                       class="block w-full h-18 bg-black/40 border border-white/10 text-white placeholder:text-white/10 focus:outline-none focus:ring-0 focus:border-[#4B772E]/50 transition-all px-8 py-5 text-lg font-medium tracking-wide"
                       type="password"
                       name="password"
                       placeholder="••••••••••••"
                       required autocomplete="current-password" />
            </div>
            <x-input-error :messages="$errors->get('password')" class="mt-4 text-red-500 font-bold text-[9px] ml-2 tracking-widest uppercase" />
        </div>

        <!-- Remember Me Toggle -->
        <div class="flex items-center px-2">
            <label for="remember_me" class="inline-flex items-center cursor-pointer group select-none">
                <div class="relative">
                    <input id="remember_me" type="checkbox" class="w-6 h-6 rounded-lg border-white/20 bg-white/5 text-[#4B772E] focus:ring-0 transition-all cursor-pointer" name="remember">
                </div>
                <span class="ms-5 text-[10px] font-black text-white/30 group-hover:text-[#4B772E] transition-colors uppercase tracking-[0.3em]">{{ __('Trust Device') }}</span>
            </label>
        </div>

        <!-- Submit Portal Access -->
        <div class="pt-6 relative group">
            <!-- Branded Shadow Glow -->
            <div class="absolute -inset-1 bg-gradient-to-r from-[#4B772E] to-[#C5A044] rounded-[2rem] blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            
            <button type="submit" class="relative w-full h-24 bg-[#C5A044] hover:bg-white text-black font-black py-6 text-2xl tracking-[0.4em] uppercase transition-all duration-500 rounded-[2rem] shadow-3xl flex items-center justify-center gap-6 overflow-hidden active:scale-95">
                <span class="relative z-10">{{ __('Enter Portal') }}</span>
                <svg class="h-8 w-8 relative z-10 transform group-hover:translate-x-6 transition-transform duration-700 stroke-[4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
            </button>
        </div>
    </form>
</x-guest-layout>
