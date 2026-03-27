<x-guest-layout>
    <div class="mb-10 text-center text-sm font-medium text-white/60 leading-relaxed max-w-sm mx-auto">
        {{ __('Thanks for signing up! Before getting started, could you verify your email address by clicking on the link we just emailed to you? If you didn\'t receive the email, we will gladly send you another.') }}
    </div>

    @if (session('status') == 'verification-link-sent')
        <div class="mb-10 text-center animate-in fade-in transition-all duration-300">
            <div class="inline-flex items-center gap-2 bg-[#4B772E]/20 text-[#4B772E] px-6 py-3 rounded-2xl border border-[#4B772E]/30 text-xs font-black tracking-widest uppercase backdrop-blur-md">
                {{ __('A new verification link has been sent to the email address you provided during registration.') }}
            </div>
        </div>
    @endif

    <div class="mt-4 flex items-center justify-between">
        <form method="POST" action="{{ route('verification.send') }}">
            @csrf

            <div>
                <x-primary-button>
                    {{ __('Resend Verification Email') }}
                </x-primary-button>
            </div>
        </form>

        <form method="POST" action="{{ route('logout') }}">
            @csrf

            <button type="submit" class="text-[9px] font-black text-[#C5A044] hover:text-white transition-all uppercase tracking-[0.2em]">
                {{ __('Log Out') }}
            </button>
        </form>
    </div>
</x-guest-layout>
