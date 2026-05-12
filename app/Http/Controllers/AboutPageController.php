<?php

namespace App\Http\Controllers;

use App\Models\AboutPageContent;
use App\Models\BoardMember;
use App\Models\ManagementMember;
use App\Models\FooterDetail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AboutPageController extends Controller
{
    public function index()
    {
        try {
            $content = AboutPageContent::first();
            $board = BoardMember::orderBy('sort_order')->get();
            $management = ManagementMember::orderBy('sort_order')->get();
            $footer = FooterDetail::first();
            
            try {
                $navbarSettings = \App\Models\NavbarSetting::all()->pluck('bg_image', 'label');
            } catch (\Throwable $e) {
                $navbarSettings = collect([]);
            }

            return view('admin.about_page.index', compact('content', 'board', 'management', 'footer', 'navbarSettings'));
        } catch (\Throwable $e) {
            // If even basic tables are missing, we still want to show the page with empty data
            $content = new AboutPageContent();
            $board = collect([]);
            $management = collect([]);
            $footer = new FooterDetail();
            $navbarSettings = collect([]);
            return view('admin.about_page.index', compact('content', 'board', 'management', 'footer', 'navbarSettings'))
                ->with('warning', 'Some database tables are missing. Please run migrations.');
        }
    }

    public function getApiData()
    {
        try {
            return response()->json([
                'content' => AboutPageContent::first(),
                'board' => BoardMember::orderBy('sort_order')->get(),
                'management' => ManagementMember::orderBy('sort_order')->get(),
                'footer' => FooterDetail::first(),
                'navbar_settings' => (function() {
                    try {
                        return \App\Models\NavbarSetting::all()->pluck('bg_image', 'label');
                    } catch (\Throwable $e) {
                        return collect([]);
                    }
                })(),
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'content' => null,
                'board' => [],
                'management' => [],
                'footer' => null,
                'navbar_settings' => [],
                'warning' => 'Database tables missing: ' . $e->getMessage()
            ], 200);
        }
    }

    public function updateContent(Request $request)
    {
        $content = AboutPageContent::first() ?? new AboutPageContent();
        
        $data = $request->validate([
            'intro_text' => 'nullable|string',
            'vision_text' => 'nullable|string',
            'mission_text' => 'nullable|string',
            'history_text' => 'nullable|string',
            'core_values' => 'nullable|string',
            'mandate' => 'nullable|string',
            'established_year' => 'nullable|string',
            'legal_status' => 'nullable|string',
            'managed_area' => 'nullable|string',
            'org_structure_image' => 'nullable|image|max:5120',
        ]);
        
        if ($request->hasFile('org_structure_image')) {
            $aboutDir = storage_path('app/public/about');
            if (!file_exists($aboutDir)) mkdir($aboutDir, 0775, true);
            $path = $request->file('org_structure_image')->store('about', 'public');
            $data['org_structure_image'] = $path;
        }
        
        $content->fill($data)->save();
        
        if ($request->wantsJson()) {
            return response()->json(['message' => 'About page content updated successfully.', 'data' => $content]);
        }
        
        return redirect()->back()->with('success', 'About page content updated.');
    }

    public function addBoardMember(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'role' => 'required|string',
            'image' => 'nullable|image|max:5120',
            'is_chairperson' => 'boolean',
            'is_secretary' => 'boolean',
        ]);
        
        if ($request->hasFile('image')) {
            $boardDir = storage_path('app/public/board');
            if (!file_exists($boardDir)) mkdir($boardDir, 0775, true);
            $path = $request->file('image')->store('board', 'public');
            $data['image_path'] = $path;
        }
        
        $member = BoardMember::create($data);

        if ($request->wantsJson()) {
            return response()->json(['message' => 'Board member added successfully.', 'data' => $member]);
        }

        return redirect()->back()->with('success', 'Board member added.');
    }

    public function deleteBoardMember(BoardMember $member)
    {
        if ($member->image_path && Storage::disk('public')->exists(str_replace('/storage/', '', $member->image_path))) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $member->image_path));
        }
        $member->delete();
        return back()->with('success', 'Member removed.');
    }

    public function updateBoardMember(Request $request, BoardMember $member)
    {
        $request->validate([
            'name' => 'required|string',
            'role' => 'required|string',
            'image' => 'nullable|image|max:5120'
        ]);

        $data = $request->only('name', 'role');
        $data['is_chairperson'] = $request->has('is_chairperson');
        $data['is_secretary'] = $request->has('is_secretary');

        if ($request->hasFile('image')) {
            if ($member->getRawOriginal('image_path')) {
                Storage::disk('public')->delete($member->getRawOriginal('image_path'));
            }
            $path = $request->file('image')->store('board', 'public');
            $data['image_path'] = $path;
        }

        $member->update($data);
        return back()->with('success', 'Member updated.');
    }

    public function addManagementMember(Request $request)
    {
        $request->validate(['name' => 'required', 'role' => 'required', 'category' => 'required']);
        
        $path = null;
        if ($request->hasFile('image')) {
            // Ensure the management directory exists
            $managementDir = storage_path('app/public/management');
            if (!file_exists($managementDir)) {
                mkdir($managementDir, 0775, true);
            }
            $path = $request->file('image')->store('management', 'public');
        }
        
        $member = ManagementMember::create([
            'name' => $request->name,
            'role' => $request->role,
            'category' => $request->category,
            'image_path' => $path,
        ]);

        if ($request->wantsJson()) {
            return response()->json(['message' => 'Management member added successfully.', 'data' => $member]);
        }

        return back()->with('success', 'Management member added.');
    }

    public function deleteManagementMember(ManagementMember $member)
    {
        if ($member->image_path && Storage::disk('public')->exists(str_replace('/storage/', '', $member->image_path))) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $member->image_path));
        }
        $member->delete();
        return back()->with('success', 'Member removed.');
    }

    public function updateManagementMember(Request $request, ManagementMember $member)
    {
        $request->validate(['name' => 'required', 'role' => 'required', 'category' => 'required']);
        $data = $request->only('name', 'role', 'category');

        if ($request->hasFile('image')) {
            if ($member->getRawOriginal('image_path')) {
                Storage::disk('public')->delete($member->getRawOriginal('image_path'));
            }
            // Ensure the management directory exists
            $managementDir = storage_path('app/public/management');
            if (!file_exists($managementDir)) {
                mkdir($managementDir, 0775, true);
            }
            $path = $request->file('image')->store('management', 'public');
            $data['image_path'] = $path;
        }

        $member->update($data);
        return back()->with('success', 'Member updated.');
    }

    public function updateFooter(Request $request)
    {
        $data = $request->validate([
            'address' => 'nullable|string',
            'phone' => 'nullable|string',
            'email' => 'nullable|string',
            'facebook' => 'nullable|string',
            'twitter' => 'nullable|string',
            'instagram' => 'nullable|string',
            'youtube' => 'nullable|string',
            'footer_text' => 'nullable|string',
            'quick_links_text' => 'nullable|string',
            'top_reserves_text' => 'nullable|string',
            'footer_image' => 'nullable|image|max:5120',
        ]);

        $footer = FooterDetail::first() ?? new FooterDetail();

        if ($request->hasFile('footer_image')) {
            if ($footer->getRawOriginal('footer_image_path')) {
                Storage::disk('public')->delete($footer->getRawOriginal('footer_image_path'));
            }
            $path = $request->file('footer_image')->store('footer', 'public');
            $data['footer_image_path'] = $path;
        }

        // Parse Quick Links (Format: Name|URL)
        if ($request->filled('quick_links_text')) {
            $links = collect(explode("\n", $request->quick_links_text))->map(function($line) {
                $parts = explode('|', trim($line));
                return ['label' => $parts[0], 'url' => $parts[1] ?? '#'];
            })->filter(fn($l) => !empty($l['label']))->values()->all();
            $data['quick_links'] = $links;
        }

        // Parse Top Reserves (Format: Name|URL)
        if ($request->filled('top_reserves_text')) {
            $reserves = collect(explode("\n", $request->top_reserves_text))->map(function($line) {
                $parts = explode('|', trim($line));
                return ['label' => $parts[0], 'url' => $parts[1] ?? '#'];
            })->filter(fn($l) => !empty($l['label']))->values()->all();
            $data['top_reserves'] = $reserves;
        }

        $footer->fill($data)->save();

        return back()->with('success', 'Footer updated.');
    }

    public function updateNavbarSettings(Request $request)
    {
        try {
            $label = $request->input('label');
            if (!$label) return response()->json(['error' => 'Label required'], 400);

            // Double check if table exists before proceeding to avoid SQL errors
            if (!\Illuminate\Support\Facades\Schema::hasTable('navbar_settings')) {
                throw new \Exception("Database table 'navbar_settings' is missing. Please visit /admin/fix-db to repair your installation.");
            }

            $setting = \App\Models\NavbarSetting::firstOrCreate(['label' => $label]);

            if ($request->hasFile('bg_image')) {
                $file = $request->file('bg_image');
                
                // Ensure the navbar storage directory exists before writing
                $navbarDir = storage_path('app/public/navbar');
                if (!file_exists($navbarDir)) {
                    mkdir($navbarDir, 0775, true);
                }
                
                // Delete old image if it exists
                if ($setting->getRawOriginal('bg_image')) {
                    Storage::disk('public')->delete($setting->getRawOriginal('bg_image'));
                }
                
                $fileName = time() . '_' . preg_replace('/[^a-zA-Z0-9._-]/', '_', $file->getClientOriginalName());
                $file->storeAs('public/navbar', $fileName);
                $setting->bg_image = 'navbar/' . $fileName;
                $setting->save();
            }

            return $request->wantsJson() 
                ? response()->json(['success' => true, 'bg_image' => $setting->bg_image])
                : back()->with('success', 'Navbar image updated successfully!');
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error("Navbar update failed: " . $e->getMessage());
            if ($request->wantsJson()) {
                return response()->json(['error' => $e->getMessage()], 500);
            }
            return back()->with('error', 'Update failed: ' . $e->getMessage());
        }
    }
}
