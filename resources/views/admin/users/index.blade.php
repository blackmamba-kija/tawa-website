@extends('layouts.admin')

@section('header', 'User Access Management')

@section('content')
<div class="flex items-center justify-between mb-8">
    <div>
        <p class="text-sm text-gray-500 font-medium">Manage system accounts and permission roles.</p>
    </div>
    <button onclick="document.getElementById('createUserModal').classList.remove('hidden')"
        class="flex items-center gap-2 px-5 py-2.5 bg-tawa-green text-white rounded-xl text-sm font-bold hover:bg-tawa-green/90 transition-all shadow-lg shadow-tawa-green/20">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Add New User
    </button>
</div>

{{-- Users Table --}}
<div class="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden">
    <div class="px-8 py-5 border-b border-gray-50 flex items-center justify-between">
        <h4 class="font-display font-black text-tawa-green tracking-tight">System Accounts</h4>
        <span class="text-xs font-bold text-gray-400 uppercase tracking-widest">{{ $users->count() }} Total</span>
    </div>
    <div class="divide-y divide-gray-50">
        @forelse($users as $user)
        <div class="px-8 py-5 flex items-center justify-between hover:bg-gray-50/50 transition-colors group">
            <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-tawa-green/10 flex items-center justify-center text-tawa-green font-black text-base border border-tawa-green/20">
                    {{ strtoupper(substr($user->name, 0, 1)) }}
                </div>
                <div>
                    <p class="font-bold text-gray-900 group-hover:text-tawa-green transition-colors">{{ $user->name }}</p>
                    <p class="text-xs text-gray-400 font-medium">{{ $user->email }}</p>
                </div>
            </div>
            <div class="flex items-center gap-6">
                {{-- Role Badge --}}
                <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest {{ $user->role === 'admin' ? 'bg-tawa-gold/10 text-tawa-gold' : 'bg-gray-100 text-gray-500' }}">
                    {{ $user->role }}
                </span>

                {{-- Status Badge --}}
                <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest {{ $user->is_active ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500' }}">
                    {{ $user->is_active ? 'Active' : 'Inactive' }}
                </span>

                {{-- Actions --}}
                <div class="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {{-- Edit --}}
                    <button onclick="openEditModal({{ $user->id }}, '{{ addslashes($user->name) }}', '{{ $user->email }}', '{{ $user->role }}')"
                        class="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-tawa-green hover:border-tawa-green/30 transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>

                    {{-- Toggle Status --}}
                    @if($user->id !== auth()->id())
                    <form method="POST" action="{{ route('admin.users.toggle', $user) }}">
                        @csrf @method('PATCH')
                        <button type="submit" class="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-yellow-500 hover:border-yellow-300 transition-all" title="{{ $user->is_active ? 'Deactivate' : 'Activate' }}">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{{ $user->is_active ? 'M10 9v6m4-6v6' : 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z' }}M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </button>
                    </form>

                    {{-- Delete --}}
                    <form method="POST" action="{{ route('admin.users.destroy', $user) }}" onsubmit="return confirm('Delete {{ addslashes($user->name) }}? This action cannot be undone.')">
                        @csrf @method('DELETE')
                        <button type="submit" class="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-300 transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </form>
                    @endif
                </div>
            </div>
        </div>
        @empty
        <div class="px-8 py-16 text-center">
            <p class="text-sm font-bold text-gray-400">No users found in the system.</p>
        </div>
        @endforelse
    </div>
</div>

{{-- CREATE USER MODAL --}}
<div id="createUserModal" class="hidden fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg mx-auto my-auto flex flex-col" style="max-height:calc(100vh - 2rem)">
        <div class="px-6 py-5 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
            <h3 class="font-display font-black text-tawa-green text-lg">Create New User</h3>
            <button onclick="document.getElementById('createUserModal').classList.add('hidden')" class="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-all flex-shrink-0">✕</button>
        </div>
        <div class="overflow-y-auto flex-1 px-6 py-5">
            <form method="POST" action="{{ route('admin.users.store') }}" class="space-y-4">
                @csrf
                <div>
                    <label class="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                    <input type="text" name="name" required placeholder="e.g. John Doe" class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-tawa-green/50 focus:ring-2 focus:ring-tawa-green/10 transition-all" />
                </div>
                <div>
                    <label class="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                    <input type="email" name="email" required placeholder="e.g. user@tawa.go.tz" class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-tawa-green/50 focus:ring-2 focus:ring-tawa-green/10 transition-all" />
                </div>
                <div>
                    <label class="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Role</label>
                    <select name="role" required class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-tawa-green/50 focus:ring-2 focus:ring-tawa-green/10 transition-all">
                        <option value="user">User (Restricted Access)</option>
                        <option value="admin">Admin (Full Access)</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Password</label>
                    <input type="password" name="password" required placeholder="Min. 8 characters" class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-tawa-green/50 focus:ring-2 focus:ring-tawa-green/10 transition-all" />
                </div>
                <div>
                    <label class="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Confirm Password</label>
                    <input type="password" name="password_confirmation" required placeholder="Repeat password" class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-tawa-green/50 focus:ring-2 focus:ring-tawa-green/10 transition-all" />
                </div>
                <div class="pt-2 flex gap-3">
                    <button type="submit" class="flex-1 py-3 bg-tawa-green text-white font-black text-sm rounded-xl hover:bg-tawa-green/90 transition-all shadow-lg shadow-tawa-green/20">Create Account</button>
                    <button type="button" onclick="document.getElementById('createUserModal').classList.add('hidden')" class="px-6 py-3 text-gray-500 font-bold text-sm rounded-xl border border-gray-200 hover:bg-gray-50 transition-all">Cancel</button>
                </div>
            </form>
        </div>
    </div>
</div>

{{-- EDIT USER MODAL --}}
<div id="editUserModal" class="hidden fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg mx-auto my-auto flex flex-col" style="max-height:calc(100vh - 2rem)">
        <div class="px-6 py-5 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
            <h3 class="font-display font-black text-tawa-green text-lg">Edit User</h3>
            <button onclick="document.getElementById('editUserModal').classList.add('hidden')" class="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-all flex-shrink-0">✕</button>
        </div>
        <div class="overflow-y-auto flex-1 px-6 py-5">
            <form id="editUserForm" method="POST" class="space-y-4">
                @csrf @method('PUT')
                <div>
                    <label class="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                    <input type="text" id="editName" name="name" required class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-tawa-green/50 focus:ring-2 focus:ring-tawa-green/10 transition-all" />
                </div>
                <div>
                    <label class="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                    <input type="email" id="editEmail" name="email" required class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-tawa-green/50 focus:ring-2 focus:ring-tawa-green/10 transition-all" />
                </div>
                <div>
                    <label class="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Role</label>
                    <select id="editRole" name="role" required class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-tawa-green/50 focus:ring-2 focus:ring-tawa-green/10 transition-all">
                        <option value="user">User (Restricted Access)</option>
                        <option value="admin">Admin (Full Access)</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">New Password <span class="normal-case text-gray-400 font-medium">(leave blank to keep existing)</span></label>
                    <input type="password" name="password" placeholder="Min. 8 characters" class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-tawa-green/50 focus:ring-2 focus:ring-tawa-green/10 transition-all" />
                </div>
                <div>
                    <label class="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Confirm New Password</label>
                    <input type="password" name="password_confirmation" placeholder="Repeat new password" class="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-tawa-green/50 focus:ring-2 focus:ring-tawa-green/10 transition-all" />
                </div>
                <div class="pt-2 flex gap-3">
                    <button type="submit" class="flex-1 py-3 bg-tawa-green text-white font-black text-sm rounded-xl hover:bg-tawa-green/90 transition-all shadow-lg shadow-tawa-green/20">Save Changes</button>
                    <button type="button" onclick="document.getElementById('editUserModal').classList.add('hidden')" class="px-6 py-3 text-gray-500 font-bold text-sm rounded-xl border border-gray-200 hover:bg-gray-50 transition-all">Cancel</button>
                </div>
            </form>
        </div>
    </div>
</div>

<script>
function openEditModal(id, name, email, role) {
    document.getElementById('editName').value  = name;
    document.getElementById('editEmail').value = email;
    document.getElementById('editRole').value  = role;
    document.getElementById('editUserForm').action = '/admin/users/' + id;
    document.getElementById('editUserModal').classList.remove('hidden');
}
</script>
@endsection
