<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function index()
    {
        $users = User::with('destinations')->latest()->get();
        $zones = \App\Models\Zone::orderBy('name')->get();
        $destinations = \App\Models\Destination::orderBy('name')->get();
        return view('admin.users.index', compact('users', 'zones', 'destinations'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'email'       => 'required|email|unique:users,email',
            'password'    => 'required|string|min:8|confirmed',
            'role'        => 'required|in:admin,user',
            'permissions' => 'nullable|array',
            'zone_slug'   => 'nullable|string|max:255',
            'destinations' => 'nullable|array',
        ]);

        $user = User::create([
            'name'        => $validated['name'],
            'email'       => $validated['email'],
            'password'    => Hash::make($validated['password']),
            'role'        => $validated['role'],
            'zone_slug'   => $request->zone_slug ?? null,
            'permissions' => $request->permissions ?? [],
            'is_active'   => true,
        ]);

        if ($request->has('destinations')) {
            $user->destinations()->sync($request->destinations);
        }

        return redirect()->route('admin.users.index')->with('success', 'User account created successfully.');
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'email'       => ['required', 'email', Rule::unique('users')->ignore($user->id)],
            'role'        => 'required|in:admin,user',
            'permissions' => 'nullable|array',
            'zone_slug'   => 'nullable|string|max:255',
            'destinations' => 'nullable|array',
        ]);

        $user->update([
            'name'        => $validated['name'],
            'email'       => $validated['email'],
            'role'        => $validated['role'],
            'zone_slug'   => $request->zone_slug ?? null,
            'permissions' => $request->permissions ?? [],
        ]);

        $user->destinations()->sync($request->destinations ?? []);

        if ($request->filled('password')) {
            $request->validate(['password' => 'min:8|confirmed']);
            $user->update(['password' => Hash::make($request->password)]);
        }

        return redirect()->route('admin.users.index')->with('success', 'User account updated successfully.');
    }

    public function toggleStatus(User $user)
    {
        // Prevent deactivating the currently logged-in admin
        if ($user->id === auth()->id()) {
            return redirect()->route('admin.users.index')->with('error', 'You cannot deactivate your own account.');
        }

        $user->update(['is_active' => !$user->is_active]);
        $status = $user->is_active ? 'activated' : 'deactivated';

        return redirect()->route('admin.users.index')->with('success', "User account {$status} successfully.");
    }

    public function destroy(User $user)
    {
        if ($user->id === auth()->id()) {
            return redirect()->route('admin.users.index')->with('error', 'You cannot delete your own account.');
        }

        $user->delete();
        return redirect()->route('admin.users.index')->with('success', 'User account deleted successfully.');
    }

    // API Methods for React Frontend
    public function apiIndex()
    {
        return response()->json([
            'success' => true,
            'users' => User::latest()->get()
        ]);
    }

    public function apiStore(Request $request)
    {
        if (!auth()->user()->isAdmin() && !auth()->user()->hasPermission('manage_users')) {
            return response()->json(['success' => false, 'message' => 'Unauthorized action.'], 403);
        }

        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'email'       => 'required|email|unique:users,email',
            'password'    => 'required|string|min:8|confirmed',
            'role'        => 'required|in:admin,user',
            'permissions' => 'nullable|array',
            'zone_slug'   => 'nullable|string|max:255',
        ]);

        if ($validated['role'] === 'admin' && !auth()->user()->isAdmin()) {
            return response()->json(['success' => false, 'message' => 'Only system administrators can create admin accounts.'], 403);
        }

        $user = User::create([
            'name'        => $validated['name'],
            'email'       => $validated['email'],
            'password'    => Hash::make($validated['password']),
            'role'        => $validated['role'],
            'zone_slug'   => $validated['zone_slug'] ?? null,
            'permissions' => $request->permissions ?? [],
            'is_active'   => true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'User account created successfully.',
            'user' => $user
        ]);
    }

    public function apiUpdate(Request $request, User $user)
    {
        if (!auth()->user()->isAdmin() && !auth()->user()->hasPermission('manage_users')) {
            return response()->json(['success' => false, 'message' => 'Unauthorized action.'], 403);
        }

        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'email'       => ['required', 'email', Rule::unique('users')->ignore($user->id)],
            'role'        => 'required|in:admin,user',
            'permissions' => 'nullable|array',
            'zone_slug'   => 'nullable|string|max:255',
        ]);

        if ($validated['role'] === 'admin' && !auth()->user()->isAdmin()) {
            return response()->json(['success' => false, 'message' => 'Only system administrators can assign admin privileges.'], 403);
        }

        $user->update([
            'name'        => $validated['name'],
            'email'       => $validated['email'],
            'role'        => $validated['role'],
            'zone_slug'   => $validated['zone_slug'] ?? null,
            'permissions' => $request->permissions ?? [],
        ]);

        if ($request->filled('password')) {
            $request->validate(['password' => 'min:8|confirmed']);
            $user->update(['password' => Hash::make($request->password)]);
        }

        return response()->json([
            'success' => true,
            'message' => 'User account updated successfully.',
            'user' => $user
        ]);
    }

    public function apiToggleStatus(User $user)
    {
        if (!auth()->user()->isAdmin() && !auth()->user()->hasPermission('manage_users')) {
            return response()->json(['success' => false, 'message' => 'Unauthorized action.'], 403);
        }

        if ($user->id === auth()->id()) {
            return response()->json(['success' => false, 'message' => 'You cannot deactivate your own account.'], 403);
        }

        $user->update(['is_active' => !$user->is_active]);
        $status = $user->is_active ? 'activated' : 'deactivated';

        return response()->json([
            'success' => true,
            'message' => "User account {$status} successfully.",
            'user' => $user
        ]);
    }

    public function apiDestroy(User $user)
    {
        if (!auth()->user()->isAdmin() && !auth()->user()->hasPermission('manage_users')) {
            return response()->json(['success' => false, 'message' => 'Unauthorized action.'], 403);
        }

        if ($user->id === auth()->id()) {
            return response()->json(['success' => false, 'message' => 'You cannot delete your own account.'], 403);
        }

        $user->delete();
        return response()->json([
            'success' => true,
            'message' => 'User account deleted successfully.'
        ]);
    }
}
