@extends('layouts.admin')

@section('header', 'About Us Page Management')

@section('content')
<div class="flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-12rem)]">
    <!-- Vertical Local Sidebar -->
    <aside class="w-full lg:w-72 shrink-0 flex flex-col gap-4">
        <div class="dashboard-card p-6 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-xl sticky top-8">
            <div class="mb-6 pb-4 border-b border-white/5">
                <h3 class="text-xs font-black text-tawa-gold uppercase tracking-[0.2em]">Page Sections</h3>
                <p class="text-[10px] text-white/40 font-bold mt-1 uppercase">Configure About Us data</p>
            </div>
            
            <nav class="flex flex-col gap-2" aria-label="Tabs">
                <button onclick="showTab('content')" id="tab-content" class="tab-btn w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 text-sm font-black uppercase tracking-wider group text-tawa-gold bg-tawa-gold/10 border border-tawa-gold/20 shadow-[0_8px_20px_rgba(212,175,55,0.1)]">
                    <span class="w-2 h-2 rounded-full bg-tawa-gold animate-pulse"></span>
                    General Content
                </button>
                <button onclick="showTab('board')" id="tab-board" class="tab-btn w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 text-sm font-black uppercase tracking-wider group text-white/40 hover:text-white hover:bg-white/5 border border-transparent">
                    <span class="w-2 h-2 rounded-full bg-white/10 group-hover:bg-tawa-gold/50 transition-all"></span>
                    Board of Directors
                </button>
                <button onclick="showTab('management')" id="tab-management" class="tab-btn w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 text-sm font-black uppercase tracking-wider group text-white/40 hover:text-white hover:bg-white/5 border border-transparent">
                    <span class="w-2 h-2 rounded-full bg-white/10 group-hover:bg-tawa-gold/50 transition-all"></span>
                    Executive Management
                </button>
                <button onclick="showTab('design')" id="tab-design" class="tab-btn w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 text-sm font-black uppercase tracking-wider group text-white/40 hover:text-white hover:bg-white/5 border border-transparent">
                    <span class="w-2 h-2 rounded-full bg-white/10 group-hover:bg-tawa-gold/50 transition-all"></span>
                    Design & Navbar
                </button>
                <button onclick="showTab('footer')" id="tab-footer" class="tab-btn w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 text-sm font-black uppercase tracking-wider group text-white/40 hover:text-white hover:bg-white/5 border border-transparent">
                    <span class="w-2 h-2 rounded-full bg-white/10 group-hover:bg-tawa-gold/50 transition-all"></span>
                    Footer & Contacts
                </button>
            </nav>

            <div class="mt-12 pt-6 border-t border-white/5">
                <button onclick="submitActiveForm()" class="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-2xl font-black shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 group">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 group-hover:translate-y-[-2px] transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
                    SAVE CHANGES
                </button>
                <p class="text-[9px] text-white/20 font-black uppercase tracking-[0.2em] text-center mt-4">Security Level: Administrative</p>
            </div>
        </div>
    </aside>

    <!-- Main Tab Content Area -->
    <div class="flex-1 flex flex-col gap-8 pb-24">

<!-- General Content Tab -->
<div id="content-tab" class="tab-pane">
    <div class="bg-white/5 p-6 rounded-lg border border-white/10 mb-8">
        <h3 class="text-lg font-bold mb-4 text-white">Vision, Mission & History</h3>
        <form action="{{ route('admin.about-page.update-content') }}" method="POST" enctype="multipart/form-data">
            @csrf @method('PUT')
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-white/60 mb-1">Introduction (Subtitle)</label>
                    <textarea name="intro_text" rows="2" class="w-full rounded border border-white/10 bg-white/8 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white placeholder-white/30" style="background:rgba(255,255,255,0.07)">{{ $content->intro_text ?? "Learn about our history, mission, vision, and the diverse conservation efforts across the United Republic of Tanzania." }}</textarea>
                </div>
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Our Vision</label>
                    <textarea name="vision_text" rows="3" class="w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white placeholder-white/30" style="background:rgba(255,255,255,0.07)">{{ $content->vision_text ?? "To become a leading institution in the sustainable management of wildlife resources for the benefit of present and future generations of Tanzanians and the global community." }}</textarea>
                </div>
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Our Mission</label>
                    <textarea name="mission_text" rows="3" class="w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white placeholder-white/30" style="background:rgba(255,255,255,0.07)">{{ $content->mission_text ?? "To conserve and sustainably manage wildlife resources in Game Reserves, Game Controlled Areas, and wildlife corridors through effective partnerships, anti-poaching operations, and community engagement." }}</textarea>
                </div>
                <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-white/60 mb-1">History & Establishment Text</label>
                    <textarea name="history_text" rows="5" class="rich-editor w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white placeholder-white/30" style="background:rgba(255,255,255,0.07)">{{ $content->history_text ?? "Tanzania Wildlife Management Authority (TAWA) was established as a body corporate with perpetual succession and a common seal..." }}</textarea>
                </div>
            </div>

            <h4 class="font-bold border-b border-white/10 pb-2 mb-4 text-white/80">Establishment Stats</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Established Date</label>
                    <input type="text" name="established_year" value="{{ $content->established_year ?? 'May 2014' }}" class="w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white" style="background:rgba(255,255,255,0.07)">
                </div>
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Legal Status</label>
                    <input type="text" name="legal_status" value="{{ $content->legal_status ?? 'Body Corporate' }}" class="w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white" style="background:rgba(255,255,255,0.07)">
                </div>
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Managed Area</label>
                    <input type="text" name="managed_area" value="{{ $content->managed_area ?? '163,056.96 km²' }}" class="w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white" style="background:rgba(255,255,255,0.07)">
                </div>
            </div>
            
            <h4 class="font-bold border-b border-white/10 pb-2 mb-4 text-white/80">Organization Structure</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
                <div class="p-6 rounded-2xl border border-dashed border-white/20" style="background:rgba(255,255,255,0.04)">
                    <label class="block text-sm font-black text-white/60 mb-3 uppercase tracking-wider">Upload New Chart</label>
                    <p class="text-xs text-white/40 mb-4 font-medium">Recommended: High-resolution PNG or JPG. Maximum size 5MB.</p>
                    <div class="flex items-center gap-4">
                        <input type="file" name="org_structure_image" id="org_structure_image" class="block w-full text-sm text-white/40 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer transition-all">
                    </div>
                </div>

                <div class="relative group">
                    <label class="block text-sm font-black text-white/40 mb-3 uppercase tracking-wider text-center">Current Active Chart</label>
                    <div class="h-48 w-full rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden relative" style="background:rgba(255,255,255,0.04)">
                        @if($content && $content->org_structure_image)
                            <img src="{{ $content->org_structure_image }}" class="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500" id="org-preview">
                            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <a href="{{ $content->org_structure_image }}" target="_blank" class="bg-yellow-400 text-black px-4 py-2 rounded-lg font-black text-xs scale-90 group-hover:scale-100 transition-transform shadow-xl">VIEW FULL SIZE</a>
                            </div>
                        @else
                            <div class="text-white/20 flex flex-col items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <span class="text-[10px] font-black uppercase tracking-widest">No Image Uploaded</span>
                            </div>
                        @endif
                    </div>
                </div>
            </div>
            
            <button type="submit" class="px-6 py-2 bg-blue-600 text-white rounded font-bold shadow hover:bg-blue-700">Save Content</button>
        </form>
    </div>
</div>

<!-- Board of Directors Tab -->
<div id="board-tab" class="tab-pane hidden">
    <div class="bg-white/5 p-6 rounded-lg border border-white/10 mb-8">
        <h3 class="text-lg font-bold mb-4 text-white">Add Board Member</h3>
        <form action="{{ route('admin.about-page.add-board') }}" method="POST" enctype="multipart/form-data">
            @csrf
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-white/60 mb-1">Full Name</label>
                    <input type="text" name="name" required class="w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white" style="background:rgba(255,255,255,0.07)">
                </div>
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Role/Title</label>
                    <input type="text" name="role" required class="w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white" style="background:rgba(255,255,255,0.07)" placeholder="Board Member">
                </div>
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Image</label>
                    <input type="file" name="image" class="text-sm text-white/40">
                </div>
                <div class="flex items-center space-x-4 mb-2">
                    <label class="flex items-center text-white/60"><input type="checkbox" name="is_chairperson" value="1" class="mr-2"> Chair</label>
                    <label class="flex items-center text-white/60"><input type="checkbox" name="is_secretary" value="1" class="mr-2"> Secretary</label>
                </div>
                <button type="submit" class="bg-green-600 text-white px-4 py-2 rounded font-bold hover:bg-green-700">Add Member</button>
            </div>
        </form>
    </div>

    <form action="{{ route('admin.about-page.index') }}" id="bulk-board-form" method="POST" class="hidden">@csrf @method('PUT')</form>

    <div class="rounded-lg border border-white/10 flex flex-col" style="background:rgba(255,255,255,0.03)">
        <div class="px-6 py-4 border-b border-white/10 font-bold flex justify-between items-center text-white">
            <span>Current Board Members</span>
            <span class="text-xs text-white/30 font-normal">Edit details and click "Update Member"</span>
        </div>

            <div class="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
                @foreach($board as $member)
                    @php
                        $displayImage = $member->image_path;
                        if ($displayImage && !str_starts_with($displayImage, 'http')) {
                            $displayImage = (str_starts_with($displayImage, '/') ? '' : '/') . $displayImage;
                        }
                    @endphp
                    <div class="border border-white/10 rounded-xl p-6 flex flex-col items-center transition-all hover:border-yellow-400/30" style="background:rgba(255,255,255,0.04)">
                        <div class="relative mb-4">
                            <img src="{{ $displayImage ?? 'https://via.placeholder.com/150' }}" class="w-24 h-24 rounded-full object-cover border-4 border-white/10 shadow-lg">
                        </div>
                        
                        <form action="{{ route('admin.about-page.update-board', $member) }}" method="POST" enctype="multipart/form-data" class="w-full space-y-4">
                            @csrf @method('PUT')
                            
                            <div>
                                <label class="text-[10px] uppercase text-white/40 font-bold block mb-1 px-1">Full Name</label>
                                <input type="text" name="name" value="{{ $member->name }}" class="w-full text-sm rounded-lg border border-white/10 px-3 py-2 outline-none focus:border-blue-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)">
                            </div>

                            <div>
                                <label class="text-[10px] uppercase text-white/40 font-bold block mb-1 px-1">Role / Job Title</label>
                                <input type="text" name="role" value="{{ $member->role }}" class="w-full text-sm rounded-lg border border-white/10 px-3 py-2 outline-none text-yellow-300 font-medium focus:border-blue-400/50 transition-all" style="background:rgba(255,255,255,0.07)">
                            </div>

                            <div class="flex items-center justify-around p-2 rounded-lg border border-white/10" style="background:rgba(255,255,255,0.04)">
                                <label class="flex items-center text-xs text-white/60 font-semibold cursor-pointer"><input type="checkbox" name="is_chairperson" value="1" {{ $member->is_chairperson ? 'checked' : '' }} class="mr-2 rounded"> Chair</label>
                                <label class="flex items-center text-xs text-white/60 font-semibold cursor-pointer"><input type="checkbox" name="is_secretary" value="1" {{ $member->is_secretary ? 'checked' : '' }} class="mr-2 rounded"> Sec</label>
                            </div>

                            <div>
                                <label class="text-[10px] uppercase text-white/40 font-bold block mb-1 px-1">Update Photo</label>
                                <input type="file" name="image" class="w-full text-[10px] text-white/40 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:bg-white/10 hover:file:bg-white/20 file:text-white">
                            </div>

                            <div class="flex gap-2 pt-2">
                                <button type="submit" class="flex-1 py-2.5 bg-blue-600 text-white text-xs font-black rounded-lg hover:bg-blue-700 shadow-sm transition-all active:scale-95">Update Member</button>
                                <button type="button" onclick="if(confirm('Delete {{ $member->name }}?')) this.nextElementSibling.submit()" class="px-3 py-2.5 bg-red-900/30 text-red-400 font-bold text-xs rounded-lg hover:bg-red-900/50 transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                </button>
                            </div>
                        </form>
                        <form action="{{ route('admin.about-page.delete-board', $member) }}" method="POST" class="hidden">
                            @csrf @method('DELETE')
                        </form>
                    </div>
                @endforeach
            </div>

    </div>
</div>

<!-- Management Tab -->
<div id="management-tab" class="tab-pane hidden">
    <div class="bg-white/5 p-6 rounded-lg border border-white/10 mb-8">
        <h3 class="text-lg font-bold mb-4 text-white">Add Management Member</h3>
        <form action="{{ route('admin.about-page.add-management') }}" method="POST" enctype="multipart/form-data">
            @csrf
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Full Name</label>
                    <input type="text" name="name" required class="w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white" style="background:rgba(255,255,255,0.07)">
                </div>
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Role/Title</label>
                    <input type="text" name="role" required class="w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white" style="background:rgba(255,255,255,0.07)">
                </div>
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Category</label>
                    <select name="category" class="w-full rounded border border-white/10 px-3 py-2 outline-none focus:border-yellow-400/50 transition-colors text-white" style="background:rgba(30,45,30,0.95)">
                        <option value="commissioner">Commissioner</option>
                        <option value="deputy">Deputy Commissioner</option>
                        <option value="assistant">Assistant Commissioner</option>
                        <option value="director">Director/Manager</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1">Image</label>
                    <input type="file" name="image" class="text-sm text-white/40">
                </div>
                <button type="submit" class="bg-green-600 text-white px-4 py-2 rounded font-bold hover:bg-green-700">Add Member</button>
            </div>
        </form>
    </div>

    <div class="rounded-lg border border-white/10" style="background:rgba(255,255,255,0.03)">
        <div class="px-6 py-4 border-b border-white/10 font-bold flex justify-between items-center text-white">
            <span>Executive Management</span>
            <span class="text-xs text-white/30 font-normal">Edit details and click "Update"</span>
        </div>
        <div class="p-6 space-y-12">
            @php
                $categories = [
                    'commissioner' => 'Commissioners',
                    'deputy' => 'Deputy Commissioners',
                    'assistant' => 'Assistant Commissioners',
                    'director' => 'Directors & Managers'
                ];
            @endphp

            @foreach($categories as $slug => $label)
                @php
                    $members = $management->filter(fn($m) => $m->category === $slug);
                @endphp
                
                @if($members->count() > 0)
                    <div>
                        <h4 class="text-tawa-gold font-black uppercase tracking-widest text-xs mb-6 border-b border-tawa-gold/20 pb-2 flex items-center gap-2">
                            <span class="w-1.5 h-4 bg-tawa-gold rounded-full"></span>
                            {{ $label }}
                        </h4>
                        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                            @foreach($members as $member)
                                @php
                                    $displayMImage = $member->image_path;
                                    if ($displayMImage && !str_starts_with($displayMImage, 'http')) {
                                        $displayMImage = (str_starts_with($displayMImage, '/') ? '' : '/') . $displayMImage;
                                    }
                                @endphp
                                <div class="border border-white/10 rounded-xl p-6 flex flex-col items-center transition-all hover:border-green-400/30" style="background:rgba(255,255,255,0.04)">
                                    <div class="relative mb-4">
                                        <img src="{{ $displayMImage ?? 'https://via.placeholder.com/150' }}" class="w-24 h-24 rounded-full object-cover border-4 border-white/10 shadow-lg">
                                    </div>
                                    
                                    <div class="w-full">
                                        <form action="{{ route('admin.about-page.update-management', $member) }}" method="POST" enctype="multipart/form-data" class="space-y-4">
                                            @csrf @method('PUT')
                                            
                                            <div>
                                                <label class="text-[10px] uppercase text-white/40 font-bold block mb-1 px-1">Full Name</label>
                                                <input type="text" name="name" value="{{ $member->name }}" class="w-full text-sm rounded-lg border border-white/10 px-3 py-2 outline-none focus:border-green-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)">
                                            </div>

                                            <div>
                                                <label class="text-[10px] uppercase text-white/40 font-bold block mb-1 px-1">Role / Job Title</label>
                                                <input type="text" name="role" value="{{ $member->role }}" class="w-full text-sm rounded-lg border border-white/10 px-3 py-2 outline-none text-green-300 font-medium focus:border-green-400/50 transition-all" style="background:rgba(255,255,255,0.07)">
                                            </div>

                                            <div>
                                                <label class="text-[10px] uppercase text-white/40 font-bold block mb-1 px-1">Category</label>
                                                <select name="category" class="w-full text-xs rounded-lg border border-white/10 px-3 py-2 outline-none focus:border-green-400/50 transition-all text-white" style="background:rgba(30,45,30,0.95)">
                                                    <option value="commissioner" {{ $member->category == 'commissioner' ? 'selected' : '' }}>Commissioner</option>
                                                    <option value="deputy" {{ $member->category == 'deputy' ? 'selected' : '' }}>Deputy Commissioner</option>
                                                    <option value="assistant" {{ $member->category == 'assistant' ? 'selected' : '' }}>Assistant Commissioner</option>
                                                    <option value="director" {{ $member->category == 'director' ? 'selected' : '' }}>Director/Manager</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label class="text-[10px] uppercase text-white/40 font-bold block mb-1 px-1">Update Photo</label>
                                                <input type="file" name="image" class="w-full text-[10px] text-white/40 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:bg-white/10 hover:file:bg-white/20 file:text-white">
                                            </div>

                                            <div class="flex gap-2 pt-2">
                                                <button type="submit" class="flex-1 py-2.5 bg-green-600 text-white text-xs font-black rounded-lg hover:bg-green-700 shadow-sm transition-all active:scale-95">Update</button>
                                                <button type="button" onclick="if(confirm('Delete {{ $member->name }}?')) this.nextElementSibling.submit()" class="px-3 py-2.5 bg-red-900/30 text-red-400 font-bold text-xs rounded-lg hover:bg-red-900/50 transition-all">
                                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                </button>
                                            </div>
                                        </form>
                                        
                                        <form action="{{ route('admin.about-page.delete-management', $member) }}" method="POST" class="hidden">
                                            @csrf @method('DELETE')
                                        </form>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    </div>
                @endif
            @endforeach
        </div>
    </div>
</div>

<!-- Design & Navbar Tab -->
<div id="design-tab" class="tab-pane hidden">
    <div class="p-8 rounded-xl border border-white/10 mb-8" style="background:rgba(255,255,255,0.04)">
        <h3 class="text-xl font-black mb-6 flex items-center gap-2 text-yellow-400">
            <span class="p-2 rounded-lg" style="background:rgba(212,175,55,0.15)">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd" /></svg>
            </span>
            Navbar Category Images
        </h3>
        <p class="text-sm text-white/40 mb-8">Change the featured image that appears on the left side of the dropdown menus in the main navigation bar.</p>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            @php
                $categories = [
                    'About Us' => '/images/destinations/general/about-min.jpeg',
                    'Conservation' => '/images/destinations/general/conservation-min.jpeg',
                    'Tourism' => '/images/destinations/general/tourism-min.jpeg',
                    'Investments' => '/images/destinations/general/investiment-min.jpeg',
                    'Media Centre' => '/images/destinations/general/media-min.jpeg',
                    'Publication' => '/images/destinations/general/media-min.jpeg',
                    'E-Service' => '/images/destinations/general/services-min.jpeg',
                ];
            @endphp

            @foreach($categories as $label => $default)
                @php
                    $displayImg = $navbarSettings[$label] ?? $default;
                    if ($displayImg && !str_starts_with($displayImg, 'http') && !str_starts_with($displayImg, '/images/')) {
                        $displayImg = preg_replace('/^\\/?(storage\\/|assets-media\\/)+/', '', $displayImg);
                        $displayImg = '/assets-media/' . ltrim($displayImg, '/');
                    }
                @endphp
                <div class="p-6 rounded-2xl border border-white/10 hover:border-yellow-400/30 transition-all group" style="background:rgba(255,255,255,0.04)">
                    <h4 class="font-black text-white/70 mb-4 uppercase tracking-wider text-xs">{{ $label }}</h4>
                    
                    <div class="aspect-video w-full rounded-xl overflow-hidden mb-4 border border-white/10 relative shadow-sm" style="background:rgba(255,255,255,0.05)">
                        <img src="{{ $displayImg }}" class="w-full h-full object-cover">
                        <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                            <span class="text-white font-black text-[10px] uppercase tracking-widest px-3 py-1 bg-blue-600 rounded-full">New Image</span>
                        </div>
                    </div>

                    <form action="{{ route('admin.about-page.update-navbar') }}" method="POST" enctype="multipart/form-data" class="space-y-3 navbar-single-form">
                        @csrf
                        <input type="hidden" name="label" value="{{ $label }}">
                        <input type="file" name="bg_image" onchange="this.parentElement.submit()" class="block w-full text-[10px] text-white/40 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer">
                    </form>
                </div>
            @endforeach
        </div>
    </div>
</div>

<!-- Footer Tab -->
<div id="footer-tab" class="tab-pane hidden">
    <div class="p-8 rounded-xl border border-white/10 mb-8" style="background:rgba(255,255,255,0.04)">
        <h3 class="text-xl font-black mb-6 flex items-center gap-2 text-purple-400">
            <span class="p-2 rounded-lg" style="background:rgba(168,85,247,0.15)">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" /></svg>
            </span>
            Footer & Social Media
        </h3>
        
        <form action="{{ route('admin.about-page.update-footer') }}" method="POST" enctype="multipart/form-data" class="space-y-8">
            @csrf @method('PUT')

            <div class="p-6 rounded-xl border border-white/10 flex items-center justify-between gap-8 mb-8" style="background:rgba(255,255,255,0.04)">
                <div class="flex-1">
                    <h4 class="font-bold text-white/80 mb-2">Footer Background Image</h4>
                    <p class="text-xs text-white/40 mb-4 tracking-tight">Upload a landscape image (suggested 1920x600). This will appear faintly behind your footer text.</p>
                    <input type="file" name="footer_image" class="w-full text-sm text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-black file:bg-purple-600 file:text-white hover:file:bg-purple-700 cursor-pointer">
                </div>
                <div class="w-48 h-32 rounded-xl border-4 border-white/10 shadow-xl overflow-hidden flex items-center justify-center" style="background:rgba(30,30,50,0.8)">
                    @if($footer && $footer->footer_image_path)
                        @php
                            $footerImg = $footer->footer_image_path;
                            if ($footerImg && !str_starts_with($footerImg, 'http')) {
                                $footerImg = (str_starts_with($footerImg, '/') ? '' : '/') . $footerImg;
                            }
                        @endphp
                        <img src="{{ $footerImg }}" class="w-full h-full object-cover">
                    @else
                        <div class="text-white/20 text-center p-2"><svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg><p class="text-[10px] mt-1">NO IMAGE</p></div>
                    @endif
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-4">
                    <h4 class="font-bold text-white/80 border-b border-white/10 pb-2">Contact Details</h4>
                    <div>
                        <label class="block text-sm font-bold text-white/60 mb-1 px-1">Headquarters Address</label>
                        <textarea name="address" rows="2" class="w-full rounded-lg border border-white/10 px-4 py-3 outline-none focus:border-purple-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)">{{ $footer->address ?? 'P.O. Box 4606, Morogoro, Tanzania' }}</textarea>
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-white/60 mb-1 px-1">Phone Number</label>
                        <input type="text" name="phone" value="{{ $footer->phone ?? '+255 23 293 3300' }}" class="w-full rounded-lg border border-white/10 px-4 py-3 outline-none focus:border-purple-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)">
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-white/60 mb-1 px-1">Email Address</label>
                        <input type="email" name="email" value="{{ $footer->email ?? 'info@tawa.go.tz' }}" class="w-full rounded-lg border border-white/10 px-4 py-3 outline-none focus:border-purple-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)">
                    </div>
                </div>

                <div class="space-y-4">
                    <h4 class="font-bold text-white/80 border-b border-white/10 pb-2">Social Hub</h4>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-[10px] font-bold text-white/40 uppercase mb-1 px-1">Facebook</label>
                            <input type="text" name="facebook" value="{{ $footer->facebook ?? '#' }}" class="w-full rounded-lg border border-white/10 px-4 py-3 outline-none focus:border-purple-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)">
                        </div>
                        <div>
                            <label class="block text-[10px] font-bold text-white/40 uppercase mb-1 px-1">Twitter</label>
                            <input type="text" name="twitter" value="{{ $footer->twitter ?? '#' }}" class="w-full rounded-lg border border-white/10 px-4 py-3 outline-none focus:border-purple-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)">
                        </div>
                        <div>
                            <label class="block text-[10px] font-bold text-white/40 uppercase mb-1 px-1">Instagram</label>
                            <input type="text" name="instagram" value="{{ $footer->instagram ?? '#' }}" class="w-full rounded-lg border border-white/10 px-4 py-3 outline-none focus:border-purple-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)">
                        </div>
                        <div>
                            <label class="block text-[10px] font-bold text-white/40 uppercase mb-1 px-1">YouTube</label>
                            <input type="text" name="youtube" value="{{ $footer->youtube ?? '#' }}" class="w-full rounded-lg border border-white/10 px-4 py-3 outline-none focus:border-purple-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)">
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1 px-1">Quick Links (Format: Name|URL — one per line)</label>
                    <textarea name="quick_links_text" rows="5" class="w-full rounded-lg border border-white/10 px-4 py-3 font-mono text-sm outline-none focus:border-purple-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)" placeholder="About TAWA|/about&#10;Destinations|/destinations">@if($footer && $footer->quick_links)@foreach($footer->quick_links as $link){{ $link['label'] }}|{{ $link['url'] }}&#10;@endforeach @else About TAWA|/about
Destinations|/destinations
Gallery|/gallery
News|/news @endif</textarea>
                </div>
                <div>
                    <label class="block text-sm font-bold text-white/60 mb-1 px-1">Top Reserves (Format: Name|URL — one per line)</label>
                    <textarea name="top_reserves_text" rows="5" class="w-full rounded-lg border border-white/10 px-4 py-3 font-mono text-sm outline-none focus:border-purple-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)" placeholder="Selous|/destinations&#10;Maswa|/destinations">@if($footer && $footer->top_reserves)@foreach($footer->top_reserves as $link){{ $link['label'] }}|{{ $link['url'] }}&#10;@endforeach @else Selous Game Reserve|/destinations
Maswa Game Reserve|/destinations
Pande Game Reserve|/destinations @endif</textarea>
                </div>
            </div>

            <div>
                <label class="block text-sm font-bold text-white/60 mb-1 px-1">Footer Description Text</label>
                <textarea name="footer_text" rows="3" class="w-full rounded-lg border border-white/10 px-4 py-3 outline-none focus:border-purple-400/50 transition-all text-white" style="background:rgba(255,255,255,0.07)">{{ $footer->footer_text ?? 'Conserving wildlife for the benefit of present and future generations.' }}</textarea>
            </div>
            <div class="pt-6">
                <button type="submit" class="w-full bg-purple-600 hover:bg-purple-700 text-white font-black py-5 rounded-2xl shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-4 text-xl">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
                    SAVE FOOTER DETAILS
                </button>
            </div>
        </form>
    </div>
</div>

<!-- Success Message Toast -->
@if(session('success'))
<div id="success-toast" class="fixed top-20 right-10 z-[100] animate-bounce">
    <div class="bg-green-600 text-white px-8 py-4 rounded-2xl shadow-2xl font-black flex items-center gap-3 text-lg">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
        {{ session('success') }}
    </div>
</div>
<script>setTimeout(() => document.getElementById('success-toast').remove(), 3000);</script>
@endif

<!-- Floating Save Button -->
<div id="global-save-btn" class="fixed bottom-10 right-10 z-[100]">
    <button onclick="submitActiveForm()" class="group bg-blue-600 hover:bg-blue-700 text-white p-5 rounded-full shadow-[0_20px_50px_rgba(37,99,235,0.4)] transition-all hover:scale-110 active:scale-95 flex items-center gap-3">
        <span class="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-black whitespace-nowrap text-lg">SAVE ALL CHANGES</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
    </button>
</div>

<script>
function submitActiveForm() {
    const activeTab = document.querySelector('.tab-pane:not(.hidden)');
    if (!activeTab || activeTab.id === 'board-tab' || activeTab.id === 'management-tab') {
        alert("Please use the individual 'Update Member' buttons on this tab to save specific members.");
        return;
    }
    const form = activeTab.querySelector('form');
    if (form) form.submit();
}

function showTab(tab) {
    document.querySelectorAll('.tab-pane').forEach(el => el.classList.add('hidden'));
    document.getElementById(tab + '-tab').classList.remove('hidden');
    
    document.querySelectorAll('.tab-btn').forEach(el => {
        el.classList.remove('border-yellow-400', 'text-yellow-400');
        el.classList.add('border-transparent', 'text-white/40');
    });
    
    document.getElementById('tab-' + tab).classList.remove('border-transparent', 'text-white/40');
    document.getElementById('tab-' + tab).classList.add('border-yellow-400', 'text-yellow-400');

    const floatingSaveBtn = document.getElementById('global-save-btn');
    if (floatingSaveBtn) {
        if (tab === 'board' || tab === 'management') {
            floatingSaveBtn.classList.add('hidden');
        } else {
            floatingSaveBtn.classList.remove('hidden');
        }
    }
}
</script>
@push('scripts')
<script src="https://cdn.tiny.cloud/1/no-api-key/tinymce/6/tinymce.min.js" referrerpolicy="origin"></script>
<script>
tinymce.init({
    selector: '.rich-editor',
    plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount',
    toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat',
    skin: 'oxide-dark',
    content_css: 'dark',
    height: 400,
    promotion: false,
    branding: false,
    setup: function (editor) {
        editor.on('change', function () {
            tinymce.triggerSave();
        });
    }
});
</script>
@endpush
