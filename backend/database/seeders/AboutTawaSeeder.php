<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AboutTawaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Board of Directors
        $board = [
            ['name' => 'Major. General (Rtd) Hamis Semfuko', 'role' => 'Board Chairperson', 'image_path' => '/images/member/semfuko.jfif', 'is_chairperson' => true, 'is_secretary' => false, 'sort_order' => 1],
            ['name' => 'Major. General (Rtd) Amb Salim Milanzi', 'role' => 'Board Member', 'image_path' => '/images/member/milanzi.jpg', 'is_chairperson' => false, 'is_secretary' => false, 'sort_order' => 2],
            ['name' => 'Major. General Fadhili Nondo', 'role' => 'Board Member', 'image_path' => '/images/member/nondo.jpg', 'is_chairperson' => false, 'is_secretary' => false, 'sort_order' => 3],
            ['name' => 'DCP Ahmed Msangi', 'role' => 'Board Member', 'image_path' => '/images/member/msangi.jpg', 'is_chairperson' => false, 'is_secretary' => false, 'sort_order' => 4],
            ['name' => 'CC Nassoro Kuji', 'role' => 'Board Member', 'image_path' => '/images/member/kuji.jpg', 'is_chairperson' => false, 'is_secretary' => false, 'sort_order' => 5],
            ['name' => 'Prof. Jafari Kideghesho', 'role' => 'Board Member', 'image_path' => '/images/member/jafari.jpg', 'is_chairperson' => false, 'is_secretary' => false, 'sort_order' => 6],
            ['name' => 'Prof. Suzan Augustino', 'role' => 'Board Member', 'image_path' => '/images/member/suzan.jpg', 'is_chairperson' => false, 'is_secretary' => false, 'sort_order' => 7],
            ['name' => 'Dkt. Simon Mduma', 'role' => 'Board Member', 'image_path' => '/images/member/mduma.jpg', 'is_chairperson' => false, 'is_secretary' => false, 'sort_order' => 8],
            ['name' => 'Dkt. Alexander Lobora', 'role' => 'Board Member', 'image_path' => '/images/member/lobora.jpg', 'is_chairperson' => false, 'is_secretary' => false, 'sort_order' => 9],
            ['name' => 'Beatrice Kimoleta', 'role' => 'Board Member', 'image_path' => '/images/member/kimoleta.jpg', 'is_chairperson' => false, 'is_secretary' => false, 'sort_order' => 10],
            ['name' => 'Juma Mkabakuli', 'role' => 'Board Member', 'image_path' => '/images/member/juma.jpg', 'is_chairperson' => false, 'is_secretary' => false, 'sort_order' => 11],
            ['name' => 'Ag. CC Mlage Kabange', 'role' => 'Board Secretary', 'image_path' => '/images/member/kabange.jpg', 'is_chairperson' => false, 'is_secretary' => true, 'sort_order' => 12],
        ];

        foreach ($board as $m) {
            \App\Models\BoardMember::create($m);
        }

        // Management
        $management = [
            ['name' => 'Mlage Yussuf Kabange', 'role' => 'Ag. Conservation Commissioner', 'category' => 'commissioner', 'image_path' => '/images/member/kabange.jpg', 'sort_order' => 1],
            ['name' => 'Maarufu Thabit', 'role' => 'Deputy Conservation Commissioner, Corporate Services', 'category' => 'deputy', 'image_path' => '/images/member/thabit.jpg', 'sort_order' => 2],
            ['name' => 'Leonard Mayeta', 'role' => 'Ag. Deputy Conservation Commissioner, Conservation', 'category' => 'deputy', 'image_path' => '/images/member/mayeta.jpg', 'sort_order' => 3],
            ['name' => 'Emmanuel Musamba', 'role' => 'Deputy Conservation Commissioner, Tourism & Business Services', 'category' => 'deputy', 'image_path' => '/images/member/musamba.jpg', 'sort_order' => 4],
            ['name' => 'Abdallah Kassim', 'role' => 'Assistant Conservation Commissioner, Protection', 'category' => 'assistant', 'image_path' => '/images/member/kassim.jpg', 'sort_order' => 5],
            ['name' => 'Grace Msuya', 'role' => 'Assistant Conservation Commissioner, Tourism', 'category' => 'assistant', 'image_path' => '/images/member/msuya.jpg', 'sort_order' => 6],
        ];

        foreach ($management as $m) {
            \App\Models\ManagementMember::create($m);
        }

        // Content
        \App\Models\AboutPageContent::create([
            'intro_text' => 'Learn about our history, mission, vision, and the diverse conservation efforts across the United Republic of Tanzania.',
            'history_text' => 'Tanzania Wildlife Management Authority (TAWA) was established as a body corporate with perpetual succession and a common seal, in line with Section 8 of the Wildlife Conservation Act 2009 (Cap 283), through a Government Notice No. 135 published on 9th May 2014. It became operational on the 1st July of 2016 with core responsibilities of biodiversity conservation and sustainable management of wildlife resources outside National Parks and Ngorongoro Conservation Area.',
            'vision_text' => 'To become a leading institution in the sustainable management of wildlife resources for the benefit of present and future generations of Tanzanians and the global community.',
            'mission_text' => 'To conserve and sustainably manage wildlife resources in Game Reserves, Game Controlled Areas, and wildlife corridors through effective partnerships, anti-poaching operations, and community engagement.',
            'established_year' => 'May 2014',
            'legal_status' => 'Body Corporate',
            'managed_area' => '163,056.96 km²',
        ]);
    }
}
