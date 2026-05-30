<button {{ $attributes->merge(['type' => 'submit', 'class' => 'inline-flex items-center justify-center px-8 py-4 bg-[#C5A044] hover:bg-white text-black font-black text-xs tracking-[0.3em] uppercase transition-all duration-500 rounded-2xl shadow-xl active:scale-95 overflow-hidden']) }}>
    {{ $slot }}
</button>
