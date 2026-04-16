<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Destination;

class DocumentDestinationsSeeder extends Seeder
{
    public function run()
    {
        $destinations = [
            // Central Zone
            ['name' => 'Mkungunero Game Reserve', 'slug' => 'mkungunero', 'category' => 'Game Reserve', 'zone_slug' => 'central', 'is_active' => true],
            ['name' => 'Rungwa Game Reserve', 'slug' => 'rungwa', 'category' => 'Game Reserve', 'zone_slug' => 'central', 'is_active' => true],
            ['name' => 'Kizigo Game Reserve', 'slug' => 'kizigo', 'category' => 'Game Reserve', 'zone_slug' => 'central', 'is_active' => true],
            ['name' => 'Muhesi Game Reserve', 'slug' => 'muhesi', 'category' => 'Game Reserve', 'zone_slug' => 'central', 'is_active' => true],
            ['name' => 'Swagaswaga Game Reserve', 'slug' => 'swagaswaga', 'category' => 'Game Reserve', 'zone_slug' => 'central', 'is_active' => true],
            
            // Northern Zone
            ['name' => 'Pololeti Game Controlled Area', 'slug' => 'pololeti', 'category' => 'Game Controlled Area', 'zone_slug' => 'northern', 'is_active' => true],
            ['name' => 'Kora Game Controlled Area', 'slug' => 'kora', 'category' => 'Game Controlled Area', 'zone_slug' => 'northern', 'is_active' => true],
            ['name' => 'Loliondo Game Controlled Area', 'slug' => 'loliondo', 'category' => 'Game Controlled Area', 'zone_slug' => 'northern', 'is_active' => true],
            ['name' => 'Mto wa Mbu Game Controlled Area', 'slug' => 'mto-wa-mbu', 'category' => 'Game Controlled Area', 'zone_slug' => 'northern', 'is_active' => true],
            ['name' => 'Burunge Game Controlled Area', 'slug' => 'burunge', 'category' => 'Game Controlled Area', 'zone_slug' => 'northern', 'is_active' => true],
            ['name' => 'Pinyinyi Game Controlled Area', 'slug' => 'pinyinyi', 'category' => 'Game Controlled Area', 'zone_slug' => 'northern', 'is_active' => true],
            ['name' => 'Simanjiro Game Controlled Area', 'slug' => 'simanjiro', 'category' => 'Game Controlled Area', 'zone_slug' => 'northern', 'is_active' => true],

            // Lake Zone
            ['name' => 'Ikorongo Game Controlled Area', 'slug' => 'ikorongo', 'category' => 'Game Controlled Area', 'zone_slug' => 'lake', 'is_active' => true],
            ['name' => 'Grumeti Game Controlled Area', 'slug' => 'grumeti', 'category' => 'Game Controlled Area', 'zone_slug' => 'lake', 'is_active' => true],
            
            // Western Zone
            ['name' => 'Lunda Mkwabi Game Controlled Area', 'slug' => 'lunda-mkwabi', 'category' => 'Game Controlled Area', 'zone_slug' => 'western', 'is_active' => true],
            ['name' => 'Moyowosi Game Reserve', 'slug' => 'moyowosi', 'category' => 'Game Reserve', 'zone_slug' => 'western', 'is_active' => true],
            ['name' => 'Kigosi Game Reserve', 'slug' => 'kigosi', 'category' => 'Game Reserve', 'zone_slug' => 'western', 'is_active' => true],
            ['name' => 'Ugalla River Game Reserve', 'slug' => 'ugalla-river', 'category' => 'Game Reserve', 'zone_slug' => 'western', 'is_active' => true],

            // Southern Highlands Zone
            ['name' => 'Uwanda Game Reserve', 'slug' => 'uwanda', 'category' => 'Game Reserve', 'zone_slug' => 'southern-highlands', 'is_active' => true],
            ['name' => 'Rukwa Game Reserve', 'slug' => 'rukwa', 'category' => 'Game Reserve', 'zone_slug' => 'southern-highlands', 'is_active' => true],
            ['name' => 'Lukwati Game Reserve', 'slug' => 'lukwati', 'category' => 'Game Reserve', 'zone_slug' => 'southern-highlands', 'is_active' => true],
            ['name' => 'Piti Game Reserve', 'slug' => 'piti', 'category' => 'Game Reserve', 'zone_slug' => 'southern-highlands', 'is_active' => true],
            
            // Special Zone
            ['name' => 'Wami Mbiki Game Reserve', 'slug' => 'wami-mbiki', 'category' => 'Game Reserve', 'zone_slug' => 'special', 'is_active' => true],
            ['name' => 'Kunduchi Ruins', 'slug' => 'kunduchi', 'category' => 'Historical Site', 'zone_slug' => 'special', 'is_active' => true],
            
            // Southern Zone
            ['name' => 'Liparamba Game Reserve', 'slug' => 'liparamba', 'category' => 'Game Reserve', 'zone_slug' => 'southern', 'is_active' => true],
            ['name' => 'Selous Game Reserve', 'slug' => 'selous', 'category' => 'Game Reserve', 'zone_slug' => 'southern', 'is_active' => true],
        ];

        foreach ($destinations as $dest) {
            Destination::updateOrCreate(
                ['slug' => $dest['slug']],
                $dest
            );
        }
    }
}
