<?php

namespace Database\Seeders;

use App\Models\Destination;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class EnsureDestinationsActiveSeeder extends Seeder
{
    /**
     * Ensure every known TAWA destination exists in the DB with the correct slug and is active.
     * This seeder is IDEMPOTENT — safe to run multiple times.
     */
    public function run(): void
    {
        $destinations = [
            // Game Reserves
            ['name' => 'Wami-Mbiki Game Reserve',       'slug' => 'wami-mbiki',    'category' => 'Game Reserve',          'area' => '2,500 km²',      'highlight' => 'The Wild Heart of Coastal Tanzania'],
            ['name' => 'Pande Game Reserve',             'slug' => 'pande',         'category' => 'Game Reserve',          'area' => '15.39 km²',      'highlight' => 'Explore, Escape, Experience The Paradise of Dar es salaam'],
            ['name' => 'Selous Game Reserve',            'slug' => 'selous',        'category' => 'Game Reserve',          'area' => '50,000 km²',     'highlight' => 'Largest in Africa'],
            ['name' => 'Maswa Game Reserve',             'slug' => 'maswa',         'category' => 'Game Reserve',          'area' => '2,200 km²',      'highlight' => 'Serengeti Buffer'],
            ['name' => 'Kijereshi Game Reserve',         'slug' => 'kijereshi',     'category' => 'Game Reserve',          'area' => '600 km²',        'highlight' => 'Where the great migration turns'],
            ['name' => 'Moyowosi Reserve',               'slug' => 'moyowosi',      'category' => 'Game Reserve',          'area' => '6,000 km²',      'highlight' => 'Wetland Paradise'],
            ['name' => 'Ikorongo Game Reserve',          'slug' => 'ikorongo',      'category' => 'Game Reserve',          'area' => '1,500 km²',      'highlight' => 'Remote Serengeti'],
            ['name' => 'Grumeti Game Reserve',           'slug' => 'grumeti',       'category' => 'Game Reserve',          'area' => '3,500 km²',      'highlight' => 'Great Migration'],
            ['name' => 'Lukwati Game Reserve',           'slug' => 'lukwati',       'category' => 'Game Reserve',          'area' => '2,000 km²',      'highlight' => 'Untouched Western'],
            ['name' => 'Rungwa Game Reserve',            'slug' => 'rungwa',        'category' => 'Game Reserve',          'area' => '9,000 km²',      'highlight' => 'Rugged Terrain'],
            ['name' => 'Kizigo Game Reserve',            'slug' => 'kizigo',        'category' => 'Game Reserve',          'area' => '4,000 km²',      'highlight' => 'Miombo Woodlands'],
            ['name' => 'Muhesi Game Reserve',            'slug' => 'muhesi',        'category' => 'Game Reserve',          'area' => '2,000 km²',      'highlight' => 'Exclusive Safari'],
            ['name' => 'Ugalla River Reserve',           'slug' => 'ugalla-river',  'category' => 'Game Reserve',          'area' => '5,000 km²',      'highlight' => 'Slow Flowing Rivers'],
            ['name' => 'Mkungunero Reserve',             'slug' => 'mkungunero',    'category' => 'Game Reserve',          'area' => '800 km²',        'highlight' => 'Tarangire Ecosystem'],
            ['name' => 'Uwanda Game Reserve',            'slug' => 'uwanda',        'category' => 'Game Reserve',          'area' => '5,000 km²',      'highlight' => 'Lake Rukwa'],
            ['name' => 'Kijereshi Game Reserve',         'slug' => 'kijereshi',     'category' => 'Game Reserve',          'area' => '600 km²',        'highlight' => 'Where the great migration turns'],
            ['name' => 'Lukwika-Lumesule Reserve',       'slug' => 'lukwika',       'category' => 'Game Reserve',          'area' => '4,442 km²',      'highlight' => 'Southern Wilderness'],
            ['name' => 'Msanjesi Game Reserve',          'slug' => 'msanjesi',      'category' => 'Game Reserve',          'area' => '400 km²',        'highlight' => 'Southern Corridor'],
            ['name' => 'Rukwa Game Reserve',             'slug' => 'rukwa',         'category' => 'Game Reserve',          'area' => '8,150 km²',      'highlight' => 'Lake Rukwa'],
            ['name' => 'Swagaswaga Game Reserve',        'slug' => 'swagaswaga',    'category' => 'Game Reserve',          'area' => '2,500 km²',      'highlight' => 'Central Tanzania'],
            ['name' => 'Mpanga-Kipengere Reserve',       'slug' => 'mpanga',        'category' => 'Game Reserve',          'area' => '1,640 km²',      'highlight' => 'WHERE WATERFALLS MEET THE FLOWERS OF HEAVEN'],
            ['name' => 'Kilombero Game Reserve',         'slug' => 'kilombero',     'category' => 'Game Reserve',          'area' => '10,000 km²',     'highlight' => 'Floodplain Valley'],
            ['name' => 'Piti Game Reserve',              'slug' => 'piti',          'category' => 'Game Reserve',          'area' => '1,200 km²',      'highlight' => 'Western Remote'],
            ['name' => 'Liparamba Game Reserve',         'slug' => 'liparamba',     'category' => 'Game Reserve',          'area' => '1,500 km²',      'highlight' => 'Southern Highlands'],
            ['name' => 'Lwafi Game Reserve',             'slug' => 'lwafi',         'category' => 'Game Reserve',          'area' => '1,800 km²',      'highlight' => 'Remote Western'],
            ['name' => 'Igombe Game Reserve',            'slug' => 'igombe',        'category' => 'Game Reserve',          'area' => '900 km²',        'highlight' => 'Central Wildlife'],
            ['name' => 'Wembere Game Reserve',           'slug' => 'wembere',       'category' => 'Game Reserve',          'area' => '3,200 km²',      'highlight' => 'Seasonal Wetlands'],
            ['name' => 'Luganzo-Tongwe Reserve',         'slug' => 'luganzo',       'category' => 'Game Reserve',          'area' => '700 km²',        'highlight' => 'Lake Tanganyika'],
            ['name' => 'Inyonga Game Reserve',           'slug' => 'inyonga',       'category' => 'Game Reserve',          'area' => '1,100 km²',      'highlight' => 'Remote West'],
            // GCAs
            ['name' => 'Lake Natron GCA',                'slug' => 'lake-natron',   'category' => 'Game Controlled Area',  'area' => 'N/A',            'highlight' => 'The Paradise of Lesser Flamingos'],
            // Zoos
            ['name' => 'Tabora Zoo',                     'slug' => 'tabora-zoo',    'category' => 'Government Zoo',        'area' => 'Enclosed',       'highlight' => 'The Wilderness Experience in Town'],
            ['name' => 'Ruhila Zoo',                     'slug' => 'ruhila-zoo',    'category' => 'Government Zoo',        'area' => 'Enclosed',       'highlight' => 'Wild at the Heart of Town'],
            // Historical
            ['name' => 'Ruins of Kilwa and Songomnara',  'slug' => 'kilwa',         'category' => 'Historical Site',       'area' => 'Historic Site',  'highlight' => 'Where the Oceans whispers the stories of Time'],
            ['name' => 'Kunduchi Ruins',                 'slug' => 'kunduchi',      'category' => 'Historical Site',       'area' => 'Historic Site',  'highlight' => 'Where the Past whispers beside the ocean'],
            // Others
            ['name' => 'Lundo Island',                   'slug' => 'lundo',         'category' => 'Others',                'area' => '19 km²',         'highlight' => "TANZANIA'S HIDDEN PARADISE ON LAKE NYASA"],
            ['name' => 'Makuyuni Wildlife Park',         'slug' => 'makuyuni',      'category' => 'Government Zoo',        'area' => 'N/A',            'highlight' => "Your Gateway to Tanzania's Exclusive Wilderness"],
        ];

        foreach ($destinations as $data) {
            // Try to find by slug first (exact match), then by name variant
            $existing = Destination::where('slug', $data['slug'])->first()
                ?? Destination::where('name', 'like', '%' . Str::words($data['name'], 2, '') . '%')->first();

            if ($existing) {
                // Fix slug if wrong, activate if inactive
                $existing->slug      = $data['slug'];
                $existing->is_active = true;
                $existing->category  = $existing->category ?: $data['category'];
                $existing->area      = $existing->area ?: $data['area'];
                $existing->highlight = $existing->highlight ?: $data['highlight'];
                $existing->save();
            } else {
                // Create with safe defaults
                Destination::create([
                    'name'      => $data['name'],
                    'slug'      => $data['slug'],
                    'category'  => $data['category'],
                    'area'      => $data['area'],
                    'highlight' => $data['highlight'],
                    'is_active' => true,
                    'is_featured' => false,
                ]);
            }
        }

        $this->command->info('✅ All destinations verified and activated.');
    }
}
