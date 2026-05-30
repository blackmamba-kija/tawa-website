@props(['messages'])

@if ($messages)
    <ul {{ $attributes->merge(['class' => 'text-[9px] font-bold text-red-500 uppercase tracking-widest space-y-1 mt-1']) }}>
        @foreach ((array) $messages as $message)
            <li>{{ $message }}</li>
        @endforeach
    </ul>
@endif
