@extends('layouts.admin')

@section('header', 'User Access Management')

@section('content')

<style>
    /* Modal Overlay — only covers the main content area, leaves sidebar visible */
    .modal-backdrop {
        display: none;
        position: fixed;
        top: 0; right: 0; bottom: 0;
        left: 18rem; /* matches sidebar w-72 = 18rem */
        z-index: 40;
        background: rgba(0,0,0,0.5);
        backdrop-filter: blur(6px);
        animation: fadeIn 0.2s ease;
    }
    @media (max-width: 1024px) {
        .modal-backdrop { left: 0; } /* Full width on mobile (no sidebar) */
    }
    .modal-backdrop.active { display: flex; align-items: center; justify-content: center; padding: 1rem; overflow-y: auto; }
    .modal-card {
        background: #121812;
        border: 1px solid rgba(255,255,255,0.05);
        border-radius: 1.5rem;
        box-shadow: 0 32px 80px rgba(0,0,0,0.6);
        width: 100%;
        max-width: 640px;
        margin: auto;
        animation: slideUp 0.3s cubic-bezier(0.16,1,0.3,1);
        max-height: calc(100vh - 2rem);
        display: flex;
        flex-direction: column;
    }
    .modal-body { overflow-y: auto; flex: 1; padding: 1.75rem 2rem; }

    @keyframes fadeIn  { from { opacity:0; } to { opacity:1; } }
    @keyframes slideUp {
        from { opacity:0; transform: translateY(24px) scale(0.97); }
        to   { opacity:1; transform: translateY(0) scale(1); }
    }

    /* User row hover */
    .user-row { transition: background 0.15s, box-shadow 0.15s; }
    .user-row:hover { background: rgba(255,255,255,0.02); box-shadow: inset 4px 0 0 #d4af37; }

    /* Input focus ring */
    .form-input:focus { outline: none; border-color: rgba(46,74,48,0.5); box-shadow: 0 0 0 3px rgba(46,74,48,0.08); }

    /* Animated action button */
    .action-btn { transition: all 0.2s; }
    .action-btn:hover { transform: translateY(-1px); }
</style>

{{-- ===== PAGE HEADER ===== --}}
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
    <div>
        <p class="text-sm text-white/40 font-medium">Manage system accounts, roles and access permissions.</p>
    </div>
    <button onclick="openTaWaModal('createModal')"
        class="action-btn inline-flex items-center gap-2 px-6 py-3 bg-tawa-gold hover:bg-white text-tawa-green rounded-2xl text-sm font-black shadow-lg shadow-tawa-gold/20 transition-all uppercase tracking-widest">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
        </svg>
        Add New User
    </button>
</div>

{{-- ===== STATS ROW ===== --}}
<div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
    @php
        $roles = $users->groupBy('role');
        $active = $users->where('is_active', true)->count();
        $admins = $users->where('role', 'admin')->count();
    @endphp
    <div class="bg-white/5 rounded-2xl border border-white/5 shadow-sm p-5 flex flex-col gap-1">
        <p class="text-[10px] font-black text-white/40 uppercase tracking-widest">Total Users</p>
        <p class="text-3xl font-black text-white">{{ $users->count() }}</p>
    </div>
    <div class="bg-white/5 rounded-2xl border border-white/5 shadow-sm p-5 flex flex-col gap-1">
        <p class="text-[10px] font-black text-white/40 uppercase tracking-widest">Active</p>
        <p class="text-3xl font-black text-emerald-400">{{ $active }}</p>
    </div>
    <div class="bg-white/5 rounded-2xl border border-white/5 shadow-sm p-5 flex flex-col gap-1">
        <p class="text-[10px] font-black text-white/40 uppercase tracking-widest">Admins</p>
        <p class="text-3xl font-black text-tawa-gold">{{ $admins }}</p>
    </div>
    <div class="bg-white/5 rounded-2xl border border-white/5 shadow-sm p-5 flex flex-col gap-1">
        <p class="text-[10px] font-black text-white/40 uppercase tracking-widest">Staff</p>
        <p class="text-3xl font-black text-white/20">{{ $users->count() - $admins }}</p>
    </div>
</div>

{{-- ===== USERS TABLE ===== --}}
<div class="bg-white/[0.02] rounded-3xl border border-white/5 shadow-2xl overflow-hidden">
    <div class="px-8 py-5 border-b border-white/5 flex items-center justify-between">
        <h4 class="font-display font-black text-white tracking-tight">System Accounts</h4>
        <span class="text-xs font-bold text-white/20 uppercase tracking-widest">{{ $users->count() }} registered</span>
    </div>

    {{-- Table Header --}}
    <div class="grid grid-cols-12 px-8 py-3 bg-white/[0.02] border-b border-white/5 text-[10px] font-black text-white/30 uppercase tracking-widest">
        <div class="col-span-5">User</div>
        <div class="col-span-2 hidden md:block">Role</div>
        <div class="col-span-2 hidden md:block">Status</div>
        <div class="col-span-3 text-right">Actions</div>
    </div>

    <div>
        @forelse($users as $user)
        <div class="user-row grid grid-cols-12 items-center px-8 py-4 border-b border-white/[0.03] last:border-0">
            {{-- User Info --}}
            <div class="col-span-8 md:col-span-5 flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-gradient-to-br from-tawa-gold/20 to-white/5 flex items-center justify-center text-tawa-gold font-black text-sm border border-white/5 flex-shrink-0">
                    {{ strtoupper(substr($user->name, 0, 2)) }}
                </div>
                <div class="min-w-0">
                    <p class="font-bold text-white text-sm truncate">{{ $user->name }}</p>
                    <p class="text-xs text-white/40 truncate">{{ $user->email }}</p>
                </div>
            </div>

            {{-- Role --}}
            <div class="col-span-2 hidden md:flex">
                <span class="inline-flex px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider {{ $user->role === 'admin' ? 'bg-tawa-gold/10 text-tawa-gold border border-tawa-gold/20' : 'bg-white/5 text-white/40 border border-white/5' }}">
                    {{ $user->role }}
                </span>
            </div>

            {{-- Status --}}
            <div class="col-span-2 hidden md:flex items-center gap-1.5">
                <div class="w-1.5 h-1.5 rounded-full {{ $user->is_active ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.7)]' : 'bg-white/10' }}"></div>
                <span class="text-xs font-bold {{ $user->is_active ? 'text-emerald-500' : 'text-white/20' }}">{{ $user->is_active ? 'Active' : 'Inactive' }}</span>
            </div>

            {{-- Actions --}}
            <div class="col-span-4 md:col-span-3 flex items-center justify-end gap-2">
                {{-- Edit --}}
                <button onclick="openEditModal({{ $user->id }}, '{{ addslashes($user->name) }}', '{{ $user->email }}', '{{ $user->role }}', {{ json_encode($user->permissions ?? []) }}, '{{ $user->zone_slug }}', {{ json_encode($user->destinations->pluck('id')) }})"
                    class="action-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-tawa-gold bg-white/5 hover:bg-tawa-gold hover:text-tawa-green rounded-xl border border-white/10" title="Edit">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    Edit
                </button>

                @if($user->id !== auth()->id())
                {{-- Toggle Status --}}
                <form method="POST" action="{{ route('admin.users.toggle', $user) }}" class="inline">
                    @csrf @method('PATCH')
                    <button type="submit" class="action-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl border {{ $user->is_active ? 'border-amber-500/20 text-amber-400 bg-amber-500/10 hover:bg-amber-500 hover:text-[#0A0F0A]' : 'border-emerald-500/20 text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500 hover:text-[#0A0F0A]' }} transition-all" title="{{ $user->is_active ? 'Deactivate Account' : 'Activate Account' }}">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{{ $user->is_active ? 'M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z' : 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }}" />
                        </svg>
                        {{ $user->is_active ? 'Suspend' : 'Activate' }}
                    </button>
                </form>

                {{-- Delete --}}
                <form method="POST" action="{{ route('admin.users.destroy', $user) }}" class="inline" onsubmit="return confirm('Delete {{ addslashes($user->name) }}? This cannot be undone.')">
                    @csrf @method('DELETE')
                    <button type="submit" class="action-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl border border-red-500/20 text-red-400 bg-red-500/10 hover:bg-red-500 hover:text-white transition-all" title="Delete Account">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        Delete
                    </button>
                </form>
                @else
    <span class="text-[10px] text-white/30 font-bold uppercase tracking-widest px-2">You</span>
                @endif
            </div>
        </div>
        @empty
        <div class="px-8 py-24 text-center">
            <div class="w-16 h-16 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center mx-auto mb-4 text-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <p class="text-xs font-black text-white/20 uppercase tracking-[0.2em]">No operational units found. Initialize user accounts above.</p>
        </div>
        @endforelse
    </div>
</div>

{{-- ===== CREATE MODAL ===== --}}
<div id="createModal" class="modal-backdrop" onclick="handleBackdropClick(event,'createModal')">
    <div class="modal-card" onclick="event.stopPropagation()">
        {{-- Header --}}
        <div class="flex items-center justify-between px-8 py-6 border-b border-white/5 flex-shrink-0">
            <div>
                <h2 class="font-display font-black text-white text-xl tracking-tight">New System User</h2>
                <p class="text-xs text-white/40 font-medium mt-0.5">Fill in the details to create a new account.</p>
            </div>
            <button type="button" onclick="closeTaWaModal('createModal')" class="w-9 h-9 rounded-full flex items-center justify-center text-white/20 hover:bg-white/5 hover:text-white transition-all text-lg leading-none">✕</button>
        </div>

        {{-- Body --}}
        <div class="modal-body">
            <form method="POST" action="{{ route('admin.users.store') }}">
                @csrf
                {{-- Grid Row 1: Name + Email --}}
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5">Full Name <span class="text-red-400">*</span></label>
                        <input type="text" name="name" required placeholder="e.g. John Doe"
                            class="form-input w-full px-4 py-3 rounded-xl border border-white/10 text-sm font-medium bg-white/5 text-white focus:bg-white/10 transition-all outline-none" />
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5">Email Address <span class="text-red-400">*</span></label>
                        <input type="email" name="email" required placeholder="user@tawa.go.tz"
                            class="form-input w-full px-4 py-3 rounded-xl border border-white/10 text-sm font-medium bg-white/5 text-white focus:bg-white/10 transition-all outline-none" />
                    </div>
                </div>

                {{-- Grid Row 2: Role (full width) --}}
                <div class="mb-6">
                    <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Access Role & Permissions</label>
                    <div class="grid grid-cols-2 gap-3 mb-6">
                        <label class="flex items-center gap-3 p-4 rounded-xl border-2 border-white/5 cursor-pointer hover:border-tawa-green/40 has-[:checked]:border-tawa-green has-[:checked]:bg-tawa-green/10 transition-all">
                            <input type="radio" name="role" value="user" checked class="accent-tawa-green" />
                            <div>
                                <p class="text-sm font-bold text-white">Staff User</p>
                                <p class="text-xs text-white/40">Restricted access</p>
                            </div>
                        </label>
                        <label class="flex items-center gap-3 p-4 rounded-xl border-2 border-white/5 cursor-pointer hover:border-tawa-gold/40 has-[:checked]:border-tawa-gold has-[:checked]:bg-tawa-gold/10 transition-all">
                            <input type="radio" name="role" value="admin" class="accent-tawa-gold" />
                            <div>
                                <p class="text-sm font-bold text-white">Administrator</p>
                                <p class="text-xs text-white/40">Full system access</p>
                            </div>
                        </label>
                    </div>

                    <div id="modulePermissionsWrapper" class="bg-white/5 rounded-2xl p-6 border border-white/5 mb-6">
                        <p class="text-[10px] font-black text-white/30 uppercase tracking-widest mb-4">Module Access Control (Tick to enable)</p>
                        <div class="grid grid-cols-2 gap-y-3 gap-x-6">
                            @foreach([
                                'manage_news' => 'News/Events', 
                                'manage_announcements' => 'Announcements', 
                                'manage_media' => 'Media Centre', 
                                'manage_publications' => 'Publications', 
                                'manage_destinations' => 'Destinations', 
                                'manage_about' => 'Home About (Mini)', 
                                'manage_about_page' => 'Full About & History',
                                'manage_sliders' => 'Home Sliders',
                                'manage_zones' => 'Zone Control',
                                'manage_investments'  => 'Investments Portal',
                                'manage_tourism'      => 'Tourism Portal',
                                'manage_users' => 'User Management',
                                'manage_testimonials' => 'Visitor Feedback',
                                'manage_moderation' => 'Moderation Console'
                            ] as $val => $label)
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" name="permissions[]" value="{{ $val }}" class="w-4 h-4 rounded border-white/10 bg-white/5 text-tawa-green focus:ring-tawa-green transition-all" />
                                <span class="text-xs font-bold text-white/60 group-hover:text-tawa-gold transition-colors">{{ $label }}</span>
                            </label>
                            @endforeach
                        </div>
                    </div>

                    @if($roles->has('user'))
                    <div id="zoneWrapper" class="mb-6">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5">Operational Region (Zone)</label>
                        <select name="zone_slug" class="form-input w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white text-sm font-medium focus:bg-white/10 transition-all">
                            <option value="">-- Central Command (All Zones) --</option>
                            <option value="northern_zone">Northern Conservation Zone</option>
                            <option value="southern_zone">Southern Conservation Zone</option>
                            <option value="western_zone">Western Conservation Zone</option>
                            <option value="eastern_zone">Eastern Conservation Zone</option>
                            <option value="lake_zone">Lake Conservation Zone</option>
                        </select>
                        <p class="mt-2 text-[10px] text-white/20 font-medium font-medium">For commanders, assigning a zone limits their management scope to that specific region.</p>
                    </div>
                    @endif

                    <div class="mt-6 bg-blue-500/5 rounded-2xl p-6 border border-blue-500/10">
                        <label class="block text-[10px] font-black text-blue-400 uppercase tracking-widest mb-3 px-1 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            Protected Area Specific Access
                        </label>
                        <div class="grid grid-cols-2 gap-y-2 gap-x-4 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                            @foreach($destinations as $d)
                            <label class="flex items-center gap-2.5 cursor-pointer group">
                                <input type="checkbox" name="destinations[]" value="{{ $d->id }}" class="w-3.5 h-3.5 rounded border-white/10 bg-white/5 text-blue-500 focus:ring-blue-500 transition-all" />
                                <span class="text-[11px] font-bold text-white/60 group-hover:text-white transition-colors">{{ $d->name }}</span>
                            </label>
                            @endforeach
                        </div>
                        <p class="mt-3 text-[9px] text-blue-400/60 font-medium italic">* If assigned, user can manage only these specific areas regardless of zone.</p>
                    </div>
                </div>

                {{-- Grid Row 3: Password + Confirm --}}
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5">Password <span class="text-red-400">*</span></label>
                        <input type="password" name="password" required placeholder="Min. 8 characters"
                            class="form-input w-full px-4 py-3 rounded-xl border border-white/10 text-sm font-medium bg-white/5 text-white focus:bg-white/10 transition-all outline-none" />
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5">Confirm Password <span class="text-red-400">*</span></label>
                        <input type="password" name="password_confirmation" required placeholder="Repeat password"
                            class="form-input w-full px-4 py-3 rounded-xl border border-white/10 text-sm font-medium bg-white/5 text-white focus:bg-white/10 transition-all outline-none" />
                    </div>
                </div>

                {{-- Actions --}}
                <div class="flex items-center gap-3 pt-6 border-t border-white/5">
                    <button type="submit" class="action-btn flex-1 py-3.5 bg-tawa-gold hover:bg-white transition-all text-tawa-green font-black text-sm rounded-xl">
                        Create Account
                    </button>
                    <button type="button" onclick="closeTaWaModal('createModal')" class="px-6 py-3.5 text-white/40 font-bold text-sm rounded-xl border border-white/10 hover:bg-white/5 transition-all">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

{{-- ===== EDIT MODAL ===== --}}
<div id="editModal" class="modal-backdrop" onclick="handleBackdropClick(event,'editModal')">
    <div class="modal-card" onclick="event.stopPropagation()">
        {{-- Header --}}
        <div class="flex items-center justify-between px-8 py-6 border-b border-white/5 flex-shrink-0">
            <div>
                <h2 class="font-display font-black text-white text-xl tracking-tight">Edit User</h2>
                <p id="editSubtitle" class="text-xs text-white/40 font-medium mt-0.5">Update account details and access role.</p>
            </div>
            <button type="button" onclick="closeTaWaModal('editModal')" class="w-9 h-9 rounded-full flex items-center justify-center text-white/20 hover:bg-white/5 hover:text-white transition-all text-lg leading-none">✕</button>
        </div>

        {{-- Body --}}
        <div class="modal-body">
            <form id="editUserForm" method="POST">
                @csrf @method('PUT')
                {{-- Grid Row 1: Name + Email --}}
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5">Full Name <span class="text-red-400">*</span></label>
                        <input type="text" id="editName" name="name" required
                            class="form-input w-full px-4 py-3 rounded-xl border border-white/10 text-sm font-medium bg-white/5 text-white focus:bg-white/10 transition-all outline-none" />
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5">Email Address <span class="text-red-400">*</span></label>
                        <input type="email" id="editEmail" name="email" required
                            class="form-input w-full px-4 py-3 rounded-xl border border-white/10 text-sm font-medium bg-white/5 text-white focus:bg-white/10 transition-all outline-none" />
                    </div>
                </div>

                {{-- Role --}}
                <div class="mb-6">
                    <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Access Role & Permissions</label>
                    <div class="grid grid-cols-2 gap-3 mb-6">
                        <label class="flex items-center gap-3 p-4 rounded-xl border-2 border-white/5 cursor-pointer hover:border-tawa-green/40 has-[:checked]:border-tawa-green has-[:checked]:bg-tawa-green/10 transition-all">
                            <input type="radio" id="editRoleUser" name="role" value="user" class="accent-tawa-green" />
                            <div>
                                <p class="text-sm font-bold text-white">Staff User</p>
                                <p class="text-xs text-white/40">Restricted access</p>
                            </div>
                        </label>
                        <label class="flex items-center gap-3 p-4 rounded-xl border-2 border-white/5 cursor-pointer hover:border-tawa-gold/40 has-[:checked]:border-tawa-gold has-[:checked]:bg-tawa-gold/10 transition-all">
                            <input type="radio" id="editRoleAdmin" name="role" value="admin" class="accent-tawa-gold" />
                            <div>
                                <p class="text-sm font-bold text-white">Administrator</p>
                                <p class="text-xs text-white/40">Full system access</p>
                            </div>
                        </label>
                    </div>

                    <div id="editPermissionsWrapper" class="bg-white/5 rounded-2xl p-6 border border-white/5 mb-6">
                        <p class="text-[10px] font-black text-white/30 uppercase tracking-widest mb-4">Module Access Control (Tick to enable)</p>
                        <div class="grid grid-cols-2 gap-y-3 gap-x-6">
                            @foreach([
                                'manage_news' => 'News/Events', 
                                'manage_announcements' => 'Announcements', 
                                'manage_media' => 'Media Centre', 
                                'manage_publications' => 'Publications', 
                                'manage_destinations' => 'Destinations', 
                                'manage_about' => 'Home About (Mini)', 
                                'manage_about_page' => 'Full About & History',
                                'manage_sliders' => 'Home Sliders',
                                'manage_zones' => 'Zone Control',
                                'manage_investments'  => 'Investments Portal',
                                'manage_tourism'      => 'Tourism Portal',
                                'manage_users' => 'User Management',
                                'manage_testimonials' => 'Visitor Feedback',
                                'manage_moderation' => 'Moderation Console'
                            ] as $val => $label)
                            <label class="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" name="permissions[]" value="{{ $val }}" class="edit-perm-check w-4 h-4 rounded border-white/10 bg-white/5 text-tawa-green focus:ring-tawa-green transition-all" />
                                <span class="text-xs font-bold text-white/60 group-hover:text-tawa-gold transition-colors">{{ $label }}</span>
                            </label>
                            @endforeach
                        </div>
                    </div>
                    @if($roles->has('user'))
                    <div id="editZoneWrapper" class="mb-6">
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5">Operational Region (Zone)</label>
                        <select name="zone_slug" id="editZoneSlug" class="form-input w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white text-sm font-medium focus:bg-white/10 transition-all">
                            <option value="">-- Central Command (All Zones) --</option>
                            <option value="northern_zone">Northern Conservation Zone</option>
                            <option value="southern_zone">Southern Conservation Zone</option>
                            <option value="western_zone">Western Conservation Zone</option>
                            <option value="eastern_zone">Eastern Conservation Zone</option>
                            <option value="lake_zone">Lake Conservation Zone</option>
                        </select>
                    </div>
                    @endif

                    <div class="mt-6 bg-blue-500/5 rounded-2xl p-6 border border-blue-500/10">
                        <label class="block text-[10px] font-black text-blue-400 uppercase tracking-widest mb-3 px-1 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            Protected Area Specific Access
                        </label>
                        <div class="grid grid-cols-2 gap-y-2 gap-x-4 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                            @foreach($destinations as $d)
                            <label class="flex items-center gap-2.5 cursor-pointer group">
                                <input type="checkbox" name="destinations[]" value="{{ $d->id }}" class="edit-dest-check w-3.5 h-3.5 rounded border-white/10 bg-white/5 text-blue-500 focus:ring-blue-500 transition-all" />
                                <span class="text-[11px] font-bold text-white/60 group-hover:text-white transition-colors">{{ $d->name }}</span>
                            </label>
                            @endforeach
                        </div>
                    </div>
                </div>

                {{-- Passwords --}}
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5">New Password <span class="text-white/20 normal-case font-medium text-[9px]">(optional)</span></label>
                        <input type="password" name="password" placeholder="Leave blank to keep"
                            class="form-input w-full px-4 py-3 rounded-xl border border-white/10 text-sm font-medium bg-white/5 text-white focus:bg-white/10 transition-all outline-none" />
                    </div>
                    <div>
                        <label class="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-1.5">Confirm Password</label>
                        <input type="password" name="password_confirmation" placeholder="Repeat new password"
                            class="form-input w-full px-4 py-3 rounded-xl border border-white/10 text-sm font-medium bg-white/5 text-white focus:bg-white/10 transition-all outline-none" />
                    </div>
                </div>

                {{-- Actions --}}
                <div class="flex items-center gap-3 pt-6 border-t border-white/5">
                    <button type="submit" class="action-btn flex-1 py-3.5 bg-tawa-gold hover:bg-white transition-all text-tawa-green font-black text-sm rounded-xl">
                        Save Changes
                    </button>
                    <button type="button" onclick="closeTaWaModal('editModal')" class="px-6 py-3.5 text-white/40 font-bold text-sm rounded-xl border border-white/10 hover:bg-white/5 transition-all">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

<script>
function openTaWaModal(id) {
    try {
        document.getElementById(id).classList.add('active');
        document.body.style.overflow = 'hidden';
    } catch(e) { console.error(e); }
}
function closeTaWaModal(id) {
    try {
        const el = document.getElementById(id);
        if(el) el.classList.remove('active');
        document.body.style.overflow = '';
    } catch(e) { console.error(e); }
}
function handleBackdropClick(e, id) {
    if (e.target === document.getElementById(id)) closeTaWaModal(id);
}
function openEditModal(id, name, email, role, perms, zoneSlug, destIds) {
    document.getElementById('editName').value  = name;
    document.getElementById('editEmail').value = email;
    document.getElementById('editRoleUser').checked  = role === 'user';
    document.getElementById('editRoleAdmin').checked = role === 'admin';
    document.getElementById('editZoneSlug').value = zoneSlug || '';
    document.getElementById('editUserForm').action   = '/admin/users/' + id;
    document.getElementById('editSubtitle').textContent = 'Editing account for ' + name;
    
    // Clear all checkboxes first
    document.querySelectorAll('.edit-perm-check').forEach(c => c.checked = false);
    document.querySelectorAll('.edit-dest-check').forEach(c => c.checked = false);
    
    // Check permissions
    if (Array.isArray(perms)) {
        perms.forEach(p => {
            const checkbox = document.querySelector(`.edit-perm-check[value="${p}"]`);
            if (checkbox) checkbox.checked = true;
        });
    }

    // Check destinations
    if (Array.isArray(destIds)) {
        destIds.forEach(did => {
            const checkbox = document.querySelector(`.edit-dest-check[value="${did}"]`);
            if (checkbox) checkbox.checked = true;
        });
    }

    openTaWaModal('editModal');
}
// Close on Escape key
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeTaWaModal('createModal');
        closeTaWaModal('editModal');
    }
});
</script>
@endsection
