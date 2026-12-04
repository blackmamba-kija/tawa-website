<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class TourismPage extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'content',
        'image',
        'meta_description',
        'status',
        'rates',
        'photos',
    ];

    protected $casts = [
        'status' => 'string',
        'rates'  => 'array',
        'photos' => 'array',
    ];

    protected $appends = [
        'rates',
        'photos',
    ];

    /**
     * Standard baseline fee matrix used by the Fee Calculator.
     */
    public static function defaultRates(): array
    {
        return [
            'rates' => [
                'entry' => [
                    'citizen'      => ['adult' => 2360,  'child' => 1180],
                    'eac'          => ['adult' => 11.8,  'child' => 5.9],
                    'non_resident' => ['adult' => 23.6,  'child' => 11.8],
                ],
                'camping' => [
                    'citizen'      => ['adult' => 5900,  'child' => 2360],
                    'eac'          => ['adult' => 35.4,  'child' => 17.7],
                    'non_resident' => ['adult' => 35.4,  'child' => 17.7],
                ],
                'walking' => [
                    'citizen'      => ['adult' => 11800, 'child' => 5900],
                    'eac'          => ['adult' => 23.6,  'child' => 11.8],
                    'non_resident' => ['adult' => 23.6,  'child' => 11.8],
                ],
            ],
            'vehicle_rates' => [
                'small'  => ['local' => 11800, 'foreign' => 47.2],
                'medium' => ['local' => 23600, 'foreign' => 118.0],
                'heavy'  => ['local' => 59000, 'foreign' => 236.0],
            ],
            'usd_to_tzs' => 2650,
        ];
    }

    /**
     * Accessor to get rates safely from column or embedded comment.
     */
    public function getRatesAttribute()
    {
        // 1. Direct column if populated
        if (array_key_exists('rates', $this->attributes) && !empty($this->attributes['rates'])) {
            return is_array($this->attributes['rates'])
                ? $this->attributes['rates']
                : json_decode($this->attributes['rates'], true);
        }

        // 2. Embedded comment inside content <!--RATES_DATA:...-->
        if (!empty($this->attributes['content']) && preg_match('/<!--RATES_DATA:(.*?)-->/s', $this->attributes['content'], $matches)) {
            $decoded = json_decode($matches[1], true);
            if (is_array($decoded)) {
                return $decoded;
            }
        }

        // 3. Return defaults if this is the tariffs or fee-calculator page
        if (in_array($this->slug ?? '', ['tariffs', 'fee-calculator'])) {
            return self::defaultRates();
        }

        return null;
    }

    /**
     * Mutator to store rates into column (if exists) and embed inside content as fallback.
     */
    public function setRatesAttribute($value): void
    {
        if (is_null($value)) {
            return;
        }

        $json = is_array($value) ? json_encode($value) : $value;

        // If table column 'rates' exists, populate it
        try {
            if (Schema::hasColumn('tourism_pages', 'rates')) {
                $this->attributes['rates'] = $json;
            }
        } catch (\Throwable $e) {
            // Silently fallback to embedding in content
        }

        // Always also embed inside content as a safe persistence guarantee
        $currentContent = $this->attributes['content'] ?? '';
        $cleanContent = preg_replace('/<!--RATES_DATA:.*?-->\s*/s', '', $currentContent);
        $this->attributes['content'] = "<!--RATES_DATA:{$json}-->\n" . $cleanContent;
    }

    /**
     * Accessor to retrieve photos safely from column, embedded comments, or defaults.
     */
    public function getPhotosAttribute()
    {
        $raw = null;

        // 1. Direct table column if available
        if (array_key_exists('photos', $this->attributes) && !empty($this->attributes['photos'])) {
            $raw = is_array($this->attributes['photos'])
                ? $this->attributes['photos']
                : json_decode($this->attributes['photos'], true);
        }

        // 2. Embedded comment inside content <!--PHOTOS_DATA:...-->
        if (empty($raw) && !empty($this->attributes['content']) && preg_match('/<!--PHOTOS_DATA:(.*?)-->/s', $this->attributes['content'], $matches)) {
            $decoded = json_decode($matches[1], true);
            if (is_array($decoded)) {
                $raw = $decoded;
            }
        }

        // Normalize photos into standard array of objects
        if (is_array($raw)) {
            $normalized = [];
            foreach ($raw as $idx => $item) {
                if (is_string($item)) {
                    $normalized[] = [
                        'id'         => 'photo-' . ($idx + 1),
                        'url'        => $item,
                        'title'      => 'Tariff Schedule ' . ($idx + 1),
                        'caption'    => '',
                        'created_at' => now()->toIso8601String(),
                    ];
                } elseif (is_array($item)) {
                    $normalized[] = [
                        'id'         => $item['id'] ?? (string) Str::uuid(),
                        'url'        => $item['url'] ?? ($item['image'] ?? ($item['path'] ?? '')),
                        'title'      => $item['title'] ?? 'Tariff Schedule ' . ($idx + 1),
                        'caption'    => $item['caption'] ?? '',
                        'created_at' => $item['created_at'] ?? now()->toIso8601String(),
                    ];
                }
            }
            return $normalized;
        }

        return [];
    }

    /**
     * Mutator to store photos into column (if exists) and embed inside content as fallback.
     */
    public function setPhotosAttribute($value): void
    {
        if (is_null($value)) {
            $value = [];
        }

        $json = is_array($value) ? json_encode(array_values($value)) : $value;

        // If the table column 'photos' exists, populate it
        try {
            if (Schema::hasColumn('tourism_pages', 'photos')) {
                $this->attributes['photos'] = $json;
            }
        } catch (\Throwable $e) {
            // Silently fallback to embedding in content
        }

        // Always also embed inside content as safe persistence guarantee
        $currentContent = $this->attributes['content'] ?? '';
        $cleanContent = preg_replace('/<!--PHOTOS_DATA:.*?-->\s*/s', '', $currentContent);
        $this->attributes['content'] = "<!--PHOTOS_DATA:{$json}-->\n" . $cleanContent;
    }

    /**
     * Synchronize photos from an incoming Request.
     * Handles removals, metadata edits, and new uploads.
     */
    public function syncTariffPhotos(Request $request, string $folder = 'tourism/tariffs'): void
    {
        $photos = $this->photos ?? [];
        if (!is_array($photos)) {
            $photos = [];
        }

        // 1. Process Removals
        $removeList = $request->input('remove_photos', []);
        if (!empty($removeList)) {
            $removeList = is_array($removeList) ? $removeList : [$removeList];
            $kept = [];
            foreach ($photos as $p) {
                $pId = $p['id'] ?? '';
                $pUrl = $p['url'] ?? '';
                if (in_array($pId, $removeList) || in_array($pUrl, $removeList)) {
                    // Delete physical file if managed locally
                    if (!empty($pUrl) && !str_starts_with($pUrl, 'http') && !str_starts_with($pUrl, '/images/')) {
                        try {
                            Storage::disk('public')->delete($pUrl);
                        } catch (\Throwable $e) {
                            // Ignore missing files
                        }
                    }
                } else {
                    $kept[] = $p;
                }
            }
            $photos = $kept;
        }

        // 2. Update metadata for existing photos
        $existingMeta = $request->input('existing_photos', []);
        if (is_array($existingMeta) && !empty($existingMeta)) {
            foreach ($photos as &$p) {
                $id = $p['id'] ?? '';
                if (isset($existingMeta[$id])) {
                    if (isset($existingMeta[$id]['title'])) {
                        $p['title'] = trim($existingMeta[$id]['title']);
                    }
                    if (isset($existingMeta[$id]['caption'])) {
                        $p['caption'] = trim($existingMeta[$id]['caption']);
                    }
                }
            }
            unset($p);
        }

        // 3. Process New File Uploads
        if ($request->hasFile('tariff_photos')) {
            $newFiles = $request->file('tariff_photos');
            $newFiles = is_array($newFiles) ? $newFiles : [$newFiles];
            $titles = $request->input('tariff_photo_titles', []);
            $captions = $request->input('tariff_photo_captions', []);

            foreach ($newFiles as $idx => $file) {
                if ($file && $file->isValid()) {
                    $storedPath = $file->store($folder, 'public');
                    $title = !empty($titles[$idx]) ? trim($titles[$idx]) : 'Tariff Schedule ' . (count($photos) + 1);
                    $caption = !empty($captions[$idx]) ? trim($captions[$idx]) : '';

                    $photos[] = [
                        'id'         => (string) Str::uuid(),
                        'url'        => $storedPath,
                        'title'      => $title,
                        'caption'    => $caption,
                        'created_at' => now()->toIso8601String(),
                    ];
                }
            }
        }

        $this->setPhotosAttribute($photos);
    }
}
