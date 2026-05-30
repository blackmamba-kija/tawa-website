@props(['disabled' => false])

<input @disabled($disabled) {{ $attributes->merge(['class' => 'bg-black/40 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#4B772E]/40 focus:border-[#4B772E]/50 rounded-2xl shadow-sm px-6 py-4 text-sm font-medium tracking-wide transition-all']) }}>
