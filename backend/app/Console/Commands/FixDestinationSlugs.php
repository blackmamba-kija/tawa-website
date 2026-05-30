<?php

namespace App\Console\Commands;

use App\Models\Destination;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

class FixDestinationSlugs extends Command
{
    protected $signature   = 'destinations:fix';
    protected $description = 'Ensure all known destinations exist in DB with correct slugs and is_active=true';

    private array $known = [
        ['name' => 'Wami-Mbiki Game Reserve',       'slug' => 'wami-mbiki',    'category' => 'Game Reserve',         'area' => '2,500 km²'],
        ['name' => 'Pande Game Reserve',             'slug' => 'pande',         'category' => 'Game Reserve',         'area' => '15.39 km²'],
        ['name' => 'Selous Game Reserve',            'slug' => 'selous',        'category' => 'Game Reserve',         'area' => '50,000 km²'],
        ['name' => 'Maswa Game Reserve',             'slug' => 'maswa',         'category' => 'Game Reserve',         'area' => '2,200 km²'],
        ['name' => 'Kijereshi Game Reserve',         'slug' => 'kijereshi',     'category' => 'Game Reserve',         'area' => '600 km²'],
        ['name' => 'Moyowosi Reserve',               'slug' => 'moyowosi',      'category' => 'Game Reserve',         'area' => '6,000 km²'],
        ['name' => 'Ikorongo Game Reserve',          'slug' => 'ikorongo',      'category' => 'Game Reserve',         'area' => '1,500 km²'],
        ['name' => 'Grumeti Game Reserve',           'slug' => 'grumeti',       'category' => 'Game Reserve',         'area' => '3,500 km²'],
        ['name' => 'Lukwati Game Reserve',           'slug' => 'lukwati',       'category' => 'Game Reserve',         'area' => '2,000 km²'],
        ['name' => 'Rungwa Game Reserve',            'slug' => 'rungwa',        'category' => 'Game Reserve',         'area' => '9,000 km²'],
        ['name' => 'Kizigo Game Reserve',            'slug' => 'kizigo',        'category' => 'Game Reserve',         'area' => '4,000 km²'],
        ['name' => 'Muhesi Game Reserve',            'slug' => 'muhesi',        'category' => 'Game Reserve',         'area' => '2,000 km²'],
        ['name' => 'Ugalla River Reserve',           'slug' => 'ugalla-river',  'category' => 'Game Reserve',         'area' => '5,000 km²'],
        ['name' => 'Mkungunero Reserve',             'slug' => 'mkungunero',    'category' => 'Game Reserve',         'area' => '800 km²'],
        ['name' => 'Uwanda Game Reserve',            'slug' => 'uwanda',        'category' => 'Game Reserve',         'area' => '5,000 km²'],
        ['name' => 'Swagaswaga Game Reserve',        'slug' => 'swagaswaga',    'category' => 'Game Reserve',         'area' => '2,500 km²'],
        ['name' => 'Mpanga-Kipengere Reserve',       'slug' => 'mpanga',        'category' => 'Game Reserve',         'area' => '1,640 km²'],
        ['name' => 'Kilombero Game Reserve',         'slug' => 'kilombero',     'category' => 'Game Reserve',         'area' => '10,000 km²'],
        ['name' => 'Piti Game Reserve',              'slug' => 'piti',          'category' => 'Game Reserve',         'area' => '1,200 km²'],
        ['name' => 'Liparamba Game Reserve',         'slug' => 'liparamba',     'category' => 'Game Reserve',         'area' => '1,500 km²'],
        ['name' => 'Lwafi Game Reserve',             'slug' => 'lwafi',         'category' => 'Game Reserve',         'area' => '1,800 km²'],
        ['name' => 'Igombe Game Reserve',            'slug' => 'igombe',        'category' => 'Game Reserve',         'area' => '900 km²'],
        ['name' => 'Wembere Game Reserve',           'slug' => 'wembere',       'category' => 'Game Reserve',         'area' => '3,200 km²'],
        ['name' => 'Luganzo-Tongwe Reserve',         'slug' => 'luganzo',       'category' => 'Game Reserve',         'area' => '700 km²'],
        ['name' => 'Inyonga Game Reserve',           'slug' => 'inyonga',       'category' => 'Game Reserve',         'area' => '1,100 km²'],
        ['name' => 'Lukwika-Lumesule Reserve',       'slug' => 'lukwika',       'category' => 'Game Reserve',         'area' => '4,442 km²'],
        ['name' => 'Msanjesi Game Reserve',          'slug' => 'msanjesi',      'category' => 'Game Reserve',         'area' => '400 km²'],
        ['name' => 'Rukwa Game Reserve',             'slug' => 'rukwa',         'category' => 'Game Reserve',         'area' => '8,150 km²'],
        ['name' => 'Lake Natron GCA',                'slug' => 'lake-natron',   'category' => 'Game Controlled Area', 'area' => 'N/A'],
        ['name' => 'Tabora Zoo',                     'slug' => 'tabora-zoo',    'category' => 'Government Zoo',       'area' => 'Enclosed'],
        ['name' => 'Ruhila Zoo',                     'slug' => 'ruhila-zoo',    'category' => 'Government Zoo',       'area' => 'Enclosed'],
        ['name' => 'Ruins of Kilwa and Songomnara',  'slug' => 'kilwa',         'category' => 'Historical Site',      'area' => 'Historic Site'],
        ['name' => 'Kunduchi Ruins',                 'slug' => 'kunduchi',      'category' => 'Historical Site',      'area' => 'Historic Site'],
        ['name' => 'Lundo Island',                   'slug' => 'lundo',         'category' => 'Others',               'area' => '19 km²'],
        ['name' => 'Makuyuni Wildlife Park',         'slug' => 'makuyuni',      'category' => 'Government Zoo',       'area' => 'N/A'],
    ];

    public function handle(): void
    {
        $fixed   = 0;
        $created = 0;

        foreach ($this->known as $data) {
            // First try exact slug match
            $dest = Destination::where('slug', $data['slug'])->first();

            // Then try name-based match (for wrong-slug cases like "wamimbiki")
            if (!$dest) {
                $keywords = explode(' ', $data['name']);
                $dest = Destination::where(function ($q) use ($keywords) {
                    foreach (array_slice($keywords, 0, 2) as $word) {
                        if (strlen($word) > 3) $q->orWhere('name', 'like', "%{$word}%");
                    }
                })->first();
            }

            if ($dest) {
                $changed = false;
                if ($dest->slug !== $data['slug']) {
                    $this->line("  🔧 Fixing slug: [{$dest->slug}] → [{$data['slug']}] ({$dest->name})");
                    $dest->slug = $data['slug'];
                    $changed = true;
                }
                if (!$dest->is_active) {
                    $this->line("  ✅ Activating: {$dest->name}");
                    $dest->is_active = true;
                    $changed = true;
                }
                if ($changed) { $dest->save(); $fixed++; }
            } else {
                Destination::create([
                    'name'       => $data['name'],
                    'slug'       => $data['slug'],
                    'category'   => $data['category'],
                    'area'       => $data['area'],
                    'is_active'  => true,
                    'is_featured'=> false,
                ]);
                $this->line("  ➕ Created: {$data['name']}");
                $created++;
            }
        }

        $this->info("\n✅ Done. Fixed: {$fixed}, Created: {$created}");
        $this->info("All known destinations are now active with correct slugs.");
    }
}
