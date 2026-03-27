@props(['status'])

@if ($status)
    <div {{ $attributes->merge(['class' => 'inline-flex items-center gap-2 bg-[#4B772E]/20 text-[#4B772E] px-6 py-3 rounded-2xl border border-[#4B772E]/30 text-xs font-black tracking-widest uppercase backdrop-blur-md']) }}>
        {{ $status }}
    </div>
@endif
