<x-guest-layout>
    <div class="p-10 overflow-hidden relative">
        <!-- Status Bar -->
        <div class="flex items-center justify-between mb-8">
            <div class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-[#C5A044] animate-pulse"></span>
                <span class="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Secure Terminal 01</span>
            </div>
            <div class="px-3 py-1 bg-white/5 rounded-full border border-white/5 flex items-center gap-2">
                <svg class="w-3 h-3 text-[#C5A044]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                <span class="text-[9px] font-black uppercase tracking-widest text-white/60">AES-256</span>
            </div>
        </div>

        <div class="mb-8">
            <h1 class="text-3xl font-black tracking-tighter text-white mb-2 leading-none uppercase font-outfit">
                SYSTEM <span class="text-[#C5A044]">ENTRY</span>
            </h1>
            <p class="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Authorized Personnel Authentication Required</p>
        </div>

        <form method="POST" action="{{ route('login') }}" class="space-y-6">
            @csrf

            <div class="space-y-4">
                <!-- Email Field -->
                <div class="group relative">
                    <div class="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-[#C5A044] transition-colors">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                    </div>
                    <input id="email" type="email" name="email" :value="old('email')" required autofocus
                           placeholder="Identification Email"
                           class="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-sm font-bold text-white placeholder:text-white/10 focus:bg-white/[0.08] focus:border-[#C5A044]/30 focus:ring-4 focus:ring-[#C5A044]/5 outline-none transition-all">
                </div>

                <!-- Password Field -->
                <div class="group relative">
                    <div class="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-[#C5A044] transition-colors">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                    </div>
                    <input id="password" type="password" name="password" required
                           placeholder="Secret Access Code"
                           class="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-sm font-bold text-white placeholder:text-white/10 focus:bg-white/[0.08] focus:border-[#C5A044]/30 focus:ring-4 focus:ring-[#C5A044]/5 outline-none transition-all">
                </div>
            </div>

            <x-input-error :messages="$errors->get('email')" class="mt-2 text-red-500 font-bold text-[10px] uppercase tracking-wider" />
            <x-input-error :messages="$errors->get('password')" class="mt-2 text-red-500 font-bold text-[10px] uppercase tracking-wider" />

            <button type="submit" class="w-full h-14 bg-white text-black hover:bg-[#C5A044] hover:text-black rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 transition-all shadow-[0_10px_30px_rgba(255,255,255,0.1)] active:scale-95 leading-none">
                <span>Establish Connection</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
        </form>

        <!-- Specs Context -->
        <div class="mt-10 pt-8 border-t border-white/5 grid grid-cols-3 gap-4 pb-2">
            <div class="flex flex-col items-center gap-1.5">
                <svg class="w-3 h-3 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>
                <span class="text-[8px] font-black uppercase text-white/20 tracking-[0.2em]">Proxy</span>
                <span class="text-[8px] font-black uppercase text-[#C5A044]/50">LIVE</span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
                <svg class="w-3 h-3 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path></svg>
                <span class="text-[8px] font-black uppercase text-white/20 tracking-[0.2em]">Engine</span>
                <span class="text-[8px] font-black uppercase text-[#C5A044]/50">3.0</span>
            </div>
            <div class="flex flex-col items-center gap-1.5">
                <svg class="w-3 h-3 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1M8 11a1 1 0 011 1v2m4-4a1 1 0 00-1 1v3M10.5 11l.313 3.127a1 1 0 00.994.901h1.127a1 1 0 00.994-.901L14.5 11M17 11h1.945a2 2 0 001.977-1.711l1.125-7.5A2 2 0 0020.07 0H3.93a2 2 0 00-1.977 2.289l1.125 7.5A2 2 0 005.055 11z"></path></svg>
                <span class="text-[8px] font-black uppercase text-white/20 tracking-[0.2em]">Uplink</span>
                <span class="text-[8px] font-black uppercase text-[#C5A044]/50">18ms</span>
            </div>
        </div>
    </div>
</x-guest-layout>
