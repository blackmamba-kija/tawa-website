<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Destination;
use Illuminate\Support\Str;

class InitialDestinationSeeder extends Seeder
{
    public function run()
    {
        $destinations = [
            [
                'name' => 'Selous Game Reserve',
                'slug' => 'selous',
                'image' => 'destinations/selous/main.jpg',
                'area' => '50,000 km²',
                'highlight' => 'Largest in Africa',
                'description' => 'The Selous Game Reserve is one of the largest faunal reserves of the world, located in the south of Tanzania.',
                'about_content' => 'Established in 1922, the Selous encompasses a wide variety of habitats including grasslands, Miombo woodlands, and swampy wetlands.',
                'attractions' => ['Rufiji River', "Stiegler's Gorge", 'Hot Springs', 'Diverse Wildlife'],
                'tours' => ['Rufiji River Boat Safari', "Stiegler's Gorge Fly-In", 'Walking Wilderness Trek'],
                'category' => 'Game Reserve',
                'zone_slug' => 'southern',
                'is_active' => true,
            ],
            [
                'name' => 'Pande Game Reserve',
                'slug' => 'pande',
                'image' => 'destinations/pande/pande1.jpg',
                'area' => '15.39 km²',
                'highlight' => 'Explore, Ecape, Experience The Paradise of Dar es salaam',
                'description' => 'Amid the vibrant energy of Dar es Salaam, Tanzania’s bustling commercial harbor, lies a hidden reserve.',
                'about_content' => 'Pande is part of the globally significant Coastal Forest Biodiversity Hotspot.',
                'attractions' => ['Coastal Forest', 'Bird Watching', 'Vervet Monkeys', 'Marsall Eagle', 'Hiking Trails'],
                'tours' => ['Guided Forest Walks', 'Bird Watching', 'Wildlife Viewing'],
                'category' => 'Game Reserve',
                'zone_slug' => 'special',
                'is_active' => true,
            ],
            [
                'name' => 'Maswa Game Reserve',
                'slug' => 'maswa',
                'image' => 'destinations/maswa/main.jpg',
                'area' => '2,200 km²',
                'highlight' => 'Serengeti Buffer',
                'description' => 'Maswa Game Reserve acts as a crucial buffer zone for the Serengeti ecosystem.',
                'about_content' => 'Maswa provides a vital dry-season refuge for many Serengeti species.',
                'category' => 'Game Reserve',
                'zone_slug' => 'lake',
                'is_active' => true,
            ],
            [
                'name' => 'Kijereshi Game Reserve',
                'slug' => 'kijereshi',
                'image' => 'destinations/kijereshi/kijereshi1.jpg',
                'area' => '600 km²',
                'highlight' => 'Where the great migration turns',
                'category' => 'Game Reserve',
                'zone_slug' => 'lake',
                'is_active' => true,
            ],
            [
                'name' => 'Lake Natron GCA',
                'slug' => 'lake-natron',
                'image' => 'destinations/lake-natron/natron1.jpg',
                'highlight' => 'The Paradise of Lesser Flamingos',
                'category' => 'Game Controlled Area',
                'zone_slug' => 'northern',
                'is_active' => true,
            ],
            [
                'name' => 'Mpanga-Kipengere Reserve',
                'slug' => 'mpanga',
                'image' => 'destinations/mpanga/mpanga1.webp',
                'category' => 'Game Reserve',
                'zone_slug' => 'southern-highlands',
                'is_active' => true,
            ],
            [
                'name' => 'Tabora Zoo',
                'slug' => 'tabora-zoo',
                'image' => 'destinations/tabora-zoo/tabora1.jpg',
                'category' => 'Government Zoo',
                'zone_slug' => 'western',
                'is_active' => true,
            ],
            [
                'name' => 'Ruhila Zoo',
                'slug' => 'ruhila-zoo',
                'image' => 'destinations/ruhila-zoo/ruhila1.jpg',
                'category' => 'Government Zoo',
                'zone_slug' => 'southern',
                'is_active' => true,
            ],
            [
                'name' => 'Ruins of Kilwa Kisiwani',
                'slug' => 'kilwa',
                'image' => 'destinations/kilwa/kilwa1.avif',
                'category' => 'Historical Site',
                'zone_slug' => 'southern',
                'is_active' => true,
            ],
            [
                'name' => 'Saadani Game Reserve',
                'slug' => 'saadani',
                'category' => 'Game Reserve',
                'zone_slug' => 'eastern',
                'is_active' => true,
            ],
        ];

        // Add user-requested special zone destinations explicitly
        $destinations[] = [
            'name' => 'Wami Mbiki Game Reserve',
            'slug' => 'wami-mbiki',
            'category' => 'Game Reserve',
            'zone_slug' => 'special',
            'is_active' => true,
        ];
        
        $destinations[] = [
            'name' => 'Kunduchi Ruins',
            'slug' => 'kunduchi',
            'category' => 'Historical Site',
            'zone_slug' => 'special',
            'is_active' => true,
        ];

        foreach ($destinations as $dest) {
            Destination::updateOrCreate(
                ['slug' => $dest['slug']],
                $dest
            );
        }
    }
}
