<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class HomeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\HomeAbout::updateOrCreate(
            ['id' => 1],
            [
                'title' => "Guardians of Tanzania's Wild Legacy",
                'content' => "The Tanzania Wildlife Management Authority (TAWA) is entrusted with the management and conservation of wildlife resources outside national parks. We oversee game reserves, game controlled areas, and wildlife management areas — protecting one of Africa's greatest natural treasures.",
                'image_1' => "/images/front-page/front2.jpg",
                'image_1_slider' => [
                    "/images/front-page/front2.jpg",
                    "/images/front-page/front4.webp",
                    "/images/front-page/front3.jpeg"
                ],
                'image_2' => "/images/front-page/front4.webp",
                'image_3' => "/images/front-page/front3.jpeg",
            ]
        );

        // Seed some initial Hero Sliders if table exists
        if (\Schema::hasTable('home_sliders')) {
            $sliders = [
                [
                    'title' => 'Discover the Wild Heart of Tanzania',
                    'subtitle' => 'Explore 13 pristine game reserves spanning over 100,000 km² of untouched African wilderness.',
                    'image_path' => '/images/front-page/hero-main.jpg',
                    'link' => '/destinations',
                    'sort_order' => 1,
                    'is_active' => true
                ],
                [
                    'title' => 'Protecting Our Natural Heritage',
                    'subtitle' => 'Committed to wildlife conservation and anti-poaching efforts across Tanzanian game reserves.',
                    'image_path' => '/images/destinations/selous/main.jpg',
                    'link' => '/conservation',
                    'sort_order' => 2,
                    'is_active' => true
                ]
            ];

            foreach ($sliders as $s) {
                \App\Models\HomeSlider::updateOrCreate(['title' => $s['title']], $s);
            }
        }
    }
}
