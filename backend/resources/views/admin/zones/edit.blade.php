@extends('layouts.admin')

@section('header', 'Edit Zone Settings')

@section('content')
<form action="{{ route('admin.zones.update', $zone) }}" method="POST" enctype="multipart/form-data" class="space-y-8">
    @csrf
    @method('PUT')

    <!-- Navigation Bar -->
    <div class="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-3xl shadow-2xl backdrop-blur-md sticky top-6 z-40">
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.zones.index') }}" class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 hover:text-tawa-gold hover:bg-white/10 border border-white/10 transition-all group">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            </a>
            <div>
                <h3 class="text-xl font-display font-black text-white uppercase tracking-tight">Zone: {{ $zone->name }}</h3>
                <p class="text-[10px] font-black uppercase tracking-[0.2em] text-white/20">Headquarters Strategic Configuration</p>
            </div>
        </div>
        <button type="submit" class="px-8 py-4 bg-tawa-gold text-tawa-green font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-xl shadow-gold/10 flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
            Commit Settings
        </button>
    </div>

    @if ($errors->any())
        <div class="p-6 bg-red-500/10 border border-red-500/20 rounded-3xl">
            <ul class="list-disc list-inside text-xs font-black uppercase tracking-widest text-red-500">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <div class="grid lg:grid-cols-3 gap-8">
        <!-- Main Form Content -->
        <div class="lg:col-span-2 space-y-8">
            <div class="bg-white/5 rounded-[2.5rem] border border-white/5 p-10 shadow-2xl backdrop-blur-md">
                <h4 class="text-md font-display font-black text-white uppercase tracking-tight mb-8 flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Operational Overview
                </h4>

                <div class="space-y-8">
                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Zone Designation</label>
                        <input type="text" name="name" value="{{ old('name', $zone->name) }}" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" required />
                    </div>

                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Regional Jurisdiction Coverage</label>
                        <input type="text" name="full_location" value="{{ old('full_location', $zone->full_location) }}" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner" placeholder="e.g. Arusha, Kilimanjaro & Manyara Regions" />
                    </div>

                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Strategic Mission & Description</label>
                        <textarea name="description" rows="5" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner custom-scrollbar resize-none">{{ old('description', $zone->description) }}</textarea>
                    </div>

                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Operational Heritage / History</label>
                        <textarea name="history" rows="4" class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all shadow-inner custom-scrollbar resize-none">{{ old('history', $zone->history) }}</textarea>
                    </div>
                </div>
            </div>
        </div>

        <div class="space-y-8">
            <div class="bg-white/5 rounded-[2.5rem] border border-white/5 p-10 shadow-2xl backdrop-blur-md">
                <h4 class="text-md font-display font-black text-white uppercase tracking-tight mb-8 flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    Commander High-Command
                </h4>

                <div class="space-y-6">
                    <div>
                        <label class="block text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-4">Commander Portrait</label>
                        <div class="relative w-full aspect-square bg-white/5 border-2 border-dashed border-white/10 rounded-[2.5rem] overflow-hidden group cursor-pointer flex items-center justify-center shadow-inner">
                            @if($zone->commander_image)
                                <img src="/storage/{{ $zone->commander_image }}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                            @endif
                            <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                <span class="px-5 py-2 rounded-xl bg-white/10 text-white font-black text-[10px] uppercase tracking-widest border border-white/20">Replace Resource</span>
                            </div>
                            <input type="file" name="commander_image" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" accept="image/*" />
                            @if(!$zone->commander_image)
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-white/5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            @endif
                        </div>
                    </div>

                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Full Legal Name</label>
                        <input type="text" name="commander_name" value="{{ old('commander_name', $zone->commander_name) }}" class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all" placeholder="e.g. Comm. Jane Lyamuya" />
                    </div>

                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Officer Rank / Grade</label>
                        <input type="text" name="commander_rank" value="{{ old('commander_rank', $zone->commander_rank) }}" class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all" />
                    </div>

                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Officer Mission Statement</label>
                        <textarea name="commander_bio" rows="3" class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-xs font-bold text-white focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none custom-scrollbar resize-none">{{ old('commander_bio', $zone->commander_bio) }}</textarea>
                    </div>

                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">HQ Station Hub</label>
                        <input type="text" name="commander_office" value="{{ old('commander_office', $zone->commander_office) }}" class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all" placeholder="TAWA ... Zone HQ" />
                    </div>

                    <div>
                        <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-3 px-1">Direct Secure Line</label>
                        <input type="text" name="commander_contact" value="{{ old('commander_contact', $zone->commander_contact) }}" class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold text-sm focus:ring-4 focus:ring-tawa-gold/20 focus:border-tawa-gold outline-none transition-all" />
                    </div>
                </div>
            </div>

            <!-- Assistants Section -->
            <div class="bg-white/5 rounded-[2.5rem] border border-white/5 p-10 shadow-2xl backdrop-blur-md">
                <h4 class="text-md font-display font-black text-white uppercase tracking-tight mb-8 flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    Command Staff (ACC)
                </h4>

                <div class="space-y-8" id="acc-container">
                    @php
                        $assistants = old('assistants', $zone->assistants ?? []);
                        if(empty($assistants)) $assistants = [['name' => '', 'role' => '', 'image' => null]];
                    @endphp

                    @foreach($assistants as $index => $acc)
                    <div class="acc-row bg-white/5 rounded-2xl p-6 border border-white/10 relative group/acc shadow-inner">
                        <button type="button" onclick="this.parentElement.remove()" class="absolute top-4 right-4 text-white/10 hover:text-red-500 opacity-0 group-hover/acc:opacity-100 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <div class="space-y-4">
                            <div>
                                <label class="block text-[9px] font-black uppercase tracking-[0.2em] text-white/20 mb-1.5 px-1">Staff Officer Name</label>
                                <input type="text" name="assistants[{{ $index }}][name]" value="{{ $acc['name'] ?? '' }}" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-tawa-gold/40 transition-all">
                            </div>
                            <div>
                                <label class="block text-[9px] font-black uppercase tracking-[0.2em] text-white/20 mb-1.5 px-1">Departmental Designation</label>
                                <input type="text" name="assistants[{{ $index }}][role]" value="{{ $acc['role'] ?? '' }}" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-tawa-gold/40 transition-all">
                            </div>
                            <div>
                                <label class="block text-[9px] font-black uppercase tracking-[0.2em] text-white/20 mb-2 px-1">Officer Portrait</label>
                                <input type="file" name="assistants[{{ $index }}][image]" class="w-full text-[10px] text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-[9px] file:font-black file:bg-white/5 file:text-white" accept="image/*">
                                @if(!empty($acc['image']))
                                    <div class="mt-3 w-12 h-12 rounded-full overflow-hidden border border-white/10 shadow-xl">
                                        <img src="/storage/{{ $acc['image'] }}" class="w-full h-full object-cover">
                                    </div>
                                @endif
                            </div>
                        </div>
                    </div>
                    @endforeach
                </div>
                
                <button type="button" id="add-acc" class="mt-6 w-full py-4 bg-white/5 text-tawa-gold hover:bg-white/10 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all border border-dashed border-white/10 shadow-xl">
                    + Induct Staff Officer
                </button>
            </div>
            
            <script>
                document.getElementById('add-acc').addEventListener('click', function() {
                    const container = document.getElementById('acc-container');
                    const index = Date.now();
                    const html = `
                    <div class="acc-row bg-white/5 rounded-2xl p-6 border border-white/10 relative mt-4 group/acc shadow-inner animate-fade-up">
                        <button type="button" onclick="this.parentElement.remove()" class="absolute top-4 right-4 text-white/10 hover:text-red-500 opacity-0 group-hover/acc:opacity-100 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <div class="space-y-4">
                            <div>
                                <label class="block text-[9px] font-black uppercase tracking-[0.2em] text-white/20 mb-1.5 px-1">Staff Officer Name</label>
                                <input type="text" name="assistants[${index}][name]" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-tawa-gold/40 transition-all">
                            </div>
                            <div>
                                <label class="block text-[9px] font-black uppercase tracking-[0.2em] text-white/20 mb-1.5 px-1">Departmental Designation</label>
                                <input type="text" name="assistants[${index}][role]" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:border-tawa-gold/40 transition-all">
                            </div>
                            <div>
                                <label class="block text-[9px] font-black uppercase tracking-[0.2em] text-white/20 mb-2 px-1">Officer Portrait</label>
                                <input type="file" name="assistants[${index}][image]" class="w-full text-[10px] text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-[9px] file:font-black file:bg-white/5 file:text-white" accept="image/*">
                            </div>
                        </div>
                    </div>`;
                    container.insertAdjacentHTML('beforeend', html);
                });
            </script>
        </div>
    </div>
</form>
@endsection
