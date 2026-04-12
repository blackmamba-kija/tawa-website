@extends('layouts.admin')

@section('header', 'Edit Zone Settings')

@section('content')
<form action="{{ route('admin.zones.update', $zone) }}" method="POST" enctype="multipart/form-data" class="space-y-8">
    @csrf
    @method('PUT')

    <!-- Navigation Bar -->
    <div class="flex items-center justify-between p-6 bg-white border border-gray-100 rounded-3xl shadow-sm sticky top-6 z-40">
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.zones.index') }}" class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-tawa-green hover:bg-tawa-green/10 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            </a>
            <div>
                <h3 class="text-xl font-display font-black text-tawa-green uppercase">Zone: {{ $zone->name }}</h3>
                <p class="text-[10px] font-black uppercase tracking-widest text-gray-400">Manage Headquarters Profile</p>
            </div>
        </div>
        <button type="submit" class="px-8 py-4 bg-tawa-green text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-tawa-green-light transition-all shadow-lg shadow-tawa-green/20 flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
            Save Zone Settings
        </button>
    </div>

    @if ($errors->any())
        <div class="p-6 bg-red-50 border border-red-100 rounded-3xl">
            <ul class="list-disc list-inside text-sm font-semibold text-red-600">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <div class="grid lg:grid-cols-3 gap-8">
        <!-- Main Form Content -->
        <div class="lg:col-span-2 space-y-8">
            <div class="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm">
                <h4 class="text-md font-black text-gray-900 uppercase tracking-widest mb-6 flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Zone Overview
                </h4>

                <div class="space-y-6">
                    <div>
                        <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Zone Name</label>
                        <input type="text" name="name" value="{{ old('name', $zone->name) }}" class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-gray-900 font-semibold focus:ring-2 focus:ring-tawa-green/20 focus:border-tawa-green outline-none transition-all shadow-inner" required />
                    </div>

                    <div>
                        <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Full Covered Location</label>
                        <input type="text" name="full_location" value="{{ old('full_location', $zone->full_location) }}" class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-gray-900 font-semibold focus:ring-2 focus:ring-tawa-green/20 focus:border-tawa-green outline-none transition-all shadow-inner" placeholder="e.g. Arusha, Kilimanjaro & Manyara Regions" />
                    </div>

                    <div>
                        <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Biography & Description</label>
                        <textarea name="description" rows="5" class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-tawa-green/20 focus:border-tawa-green outline-none transition-all shadow-inner custom-scrollbar">{{ old('description', $zone->description) }}</textarea>
                    </div>

                    <div>
                        <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Conservation History</label>
                        <textarea name="history" rows="4" class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-medium text-gray-900 focus:ring-2 focus:ring-tawa-green/20 focus:border-tawa-green outline-none transition-all shadow-inner custom-scrollbar">{{ old('history', $zone->history) }}</textarea>
                    </div>
                </div>
            </div>
        </div>

        <div class="space-y-8">
            <div class="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm">
                <h4 class="text-md font-black text-gray-900 uppercase tracking-widest mb-6 flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    Zone Commander
                </h4>

                <div class="space-y-6">
                    <div>
                        <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Commander Portrait</label>
                        <div class="relative w-full aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-[2rem] overflow-hidden group cursor-pointer flex items-center justify-center">
                            @if($zone->commander_image)
                                <img src="/storage/{{ $zone->commander_image }}" class="absolute inset-0 w-full h-full object-cover">
                            @endif
                            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                <span class="text-white font-bold text-xs">Upload New Photo</span>
                            </div>
                            <input type="file" name="commander_image" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" />
                            @if(!$zone->commander_image)
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            @endif
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Zone Commander Name</label>
                        <input type="text" name="commander_name" value="{{ old('commander_name', $zone->commander_name) }}" class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-2 focus:ring-tawa-green/20 focus:border-tawa-green outline-none" placeholder="e.g. Comm. Jane Lyamuya" />
                    </div>

                    <div>
                        <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Title / Rank</label>
                        <input type="text" name="commander_rank" value="{{ old('commander_rank', $zone->commander_rank) }}" class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-2 focus:ring-tawa-green/20 focus:border-tawa-green outline-none" />
                    </div>

                    <div>
                        <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Biography Quote</label>
                        <textarea name="commander_bio" rows="3" class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-xs font-medium focus:ring-2 focus:ring-tawa-green/20 focus:border-tawa-green outline-none custom-scrollbar">{{ old('commander_bio', $zone->commander_bio) }}</textarea>
                    </div>

                    <div>
                        <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Office Headquarters</label>
                        <input type="text" name="commander_office" value="{{ old('commander_office', $zone->commander_office) }}" class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-2 focus:ring-tawa-green/20 focus:border-tawa-green outline-none" placeholder="TAWA ... Zone HQ" />
                    </div>

                    <div>
                        <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Direct Contact</label>
                        <input type="text" name="commander_contact" value="{{ old('commander_contact', $zone->commander_contact) }}" class="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-2 focus:ring-tawa-green/20 focus:border-tawa-green outline-none" />
                    </div>
                </div>
            </div>

            <!-- Assistants Section -->
            <div class="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm">
                <h4 class="text-md font-black text-gray-900 uppercase tracking-widest mb-6 flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-tawa-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    Assistant Commissioners (ACC)
                </h4>

                <div class="space-y-8" id="acc-container">
                    @php
                        $assistants = old('assistants', $zone->assistants ?? []);
                        if(empty($assistants)) $assistants = [['name' => '', 'role' => '', 'image' => null]];
                    @endphp

                    @foreach($assistants as $index => $acc)
                    <div class="acc-row bg-gray-50 rounded-2xl p-5 border border-gray-100 relative group/acc">
                        <button type="button" onclick="this.parentElement.remove()" class="absolute top-4 right-4 text-gray-300 hover:text-red-500 opacity-0 group-hover/acc:opacity-100 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <div class="space-y-4">
                            <div>
                                <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">ACC Name</label>
                                <input type="text" name="assistants[{{ $index }}][name]" value="{{ $acc['name'] ?? '' }}" class="w-full bg-white border border-gray-100 rounded-xl px-4 py-2 text-sm font-semibold" placeholder="e.g. John Doe">
                            </div>
                            <div>
                                <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">ACC Role (Department)</label>
                                <input type="text" name="assistants[{{ $index }}][role]" value="{{ $acc['role'] ?? '' }}" class="w-full bg-white border border-gray-100 rounded-xl px-4 py-2 text-sm font-semibold" placeholder="e.g. Protection">
                            </div>
                            <div>
                                <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Photo</label>
                                <input type="file" name="assistants[{{ $index }}][image]" class="w-full text-xs" accept="image/*">
                                @if(!empty($acc['image']))
                                    <div class="mt-2 w-12 h-12 rounded-full overflow-hidden border border-gray-200">
                                        <img src="/storage/{{ $acc['image'] }}" class="w-full h-full object-cover">
                                    </div>
                                @endif
                            </div>
                        </div>
                    </div>
                    @endforeach
                </div>
                
                <button type="button" id="add-acc" class="mt-4 w-full py-3 bg-gray-100 text-tawa-green hover:bg-gray-200 rounded-xl font-bold uppercase tracking-widest text-xs transition-colors">
                    + Add Assistant
                </button>
            </div>
            
            <script>
                document.getElementById('add-acc').addEventListener('click', function() {
                    const container = document.getElementById('acc-container');
                    const index = Date.now(); // Use timestamp for unique keys in dynamic forms
                    const html = `
                    <div class="acc-row bg-gray-50 rounded-2xl p-5 border border-gray-100 relative mt-4 group/acc">
                        <button type="button" onclick="this.parentElement.remove()" class="absolute top-4 right-4 text-gray-300 hover:text-red-500 opacity-0 group-hover/acc:opacity-100 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <div class="space-y-4">
                            <div>
                                <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">ACC Name</label>
                                <input type="text" name="assistants[${index}][name]" class="w-full bg-white border border-gray-100 rounded-xl px-4 py-2 text-sm font-semibold" placeholder="e.g. John Doe">
                            </div>
                            <div>
                                <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">ACC Role (Department)</label>
                                <input type="text" name="assistants[${index}][role]" class="w-full bg-white border border-gray-100 rounded-xl px-4 py-2 text-sm font-semibold" placeholder="e.g. Protection">
                            </div>
                            <div>
                                <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Photo</label>
                                <input type="file" name="assistants[${index}][image]" class="w-full text-xs" accept="image/*">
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
