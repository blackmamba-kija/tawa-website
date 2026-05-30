<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Zone;

class ZoneSeeder extends Seeder
{
    public function run()
    {
        $zones = [
            ['name' => 'Northern Zone', 'slug' => 'northern'],
            ['name' => 'Southern Zone', 'slug' => 'southern'],
            ['name' => 'Central Zone', 'slug' => 'central'],
            ['name' => 'Western Zone', 'slug' => 'western'],
            ['name' => 'Lake Zone', 'slug' => 'lake'],
            ['name' => 'Southern Highlands Zone', 'slug' => 'southern-highlands'],
            ['name' => 'Eastern Zone', 'slug' => 'eastern'],
            ['name' => 'Special Zone', 'slug' => 'special'],
        ];

        foreach ($zones as $zone) {
            Zone::updateOrCreate(['slug' => $zone['slug']], $zone);
        }
    }
}
