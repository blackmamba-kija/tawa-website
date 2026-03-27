@props(['value'])

<label {{ $attributes->merge(['class' => 'block text-[10px] font-black text-white/50 tracking-[0.3em] uppercase mb-2']) }}>
    {{ $value ?? $slot }}
</label>
