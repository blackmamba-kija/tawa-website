<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\InvestmentPage;
use App\Models\TourismPage;

class InvestmentTourismSeeder extends Seeder
{
    public function run(): void
    {
        // Investments Overview
        InvestmentPage::create([
            'title' => 'Investment Overview',
            'slug' => 'overview',
            'content' => '<h2>Strategic Investment with TAWA</h2><p>Tanzania Wildlife Management Authority (TAWA) is committed to promoting sustainable investment in conservation and tourism. We offer transparent, secure, and highly profitable opportunities for both domestic and international investors.</p>',
            'status' => 'published'
        ]);

        // Investments
        InvestmentPage::create([
            'title' => 'Why Invest with TAWA',
            'slug' => 'why-invest',
            'content' => '<h2>A Strategic Hub for Wildlife Investment</h2><p>Tanzania offers a unique environment for sustainable wildlife investments. With TAWA, your investment is protected and nurtured within a framework of legal reliability and environmental integrity.</p><ul><li>Unprecedented Access to Pristine Reserves</li><li>Government Backed Incentives</li><li>Sustainable Eco-Tourism Potential</li></ul>',
            'status' => 'published',
            'image' => 'investments/default-why.jpg'
        ]);

        InvestmentPage::create([
            'title' => 'How Invest with TAWA',
            'slug' => 'how-invest',
            'content' => '<h2>Partnering with TAWA</h2><p>Our investment process is transparent and designed to facilitate quick deployment of capital into strategic conservation assets.</p><ol><li>Submit Expression of Interest (EOI)</li><li>Technical Review & Site Visit</li><li>Concession Agreement Signing</li><li>Mobilization & Operation</li></ol>',
            'status' => 'published',
            'image' => 'investments/default-how.jpg'
        ]);

        InvestmentPage::create([
            'title' => 'Investment Opportunities',
            'slug' => 'opportunities',
            'content' => '<h2>Explore Our Strategic Portfolios</h2><p>We have identified high-value opportunities across our reserves, ranging from luxury eco-lodges to infrastructure development.</p><ul><li>Hot Air Ballooning in Northern Zones</li><li>Premium Luxury Lodges in Selous</li><li>Boating and Fishing Concessions</li></ul>',
            'status' => 'published',
            'image' => 'investments/default-opportunities.jpg'
        ]);

        InvestmentPage::create([
            'title' => 'TAWA Investment Guide',
            'slug' => 'guide',
            'content' => '<h2>Your Roadmap to Success</h2><p>Download the official TAWA Investment Guide to understand the legal, fiscal, and operational frameworks for wildlife investment in Tanzania.</p><p>This guide includes detailed maps, biodiversity data, and specific concession terms.</p>',
            'status' => 'published',
            'image' => 'investments/default-guide.jpg'
        ]);

        // Tourism Overview
        TourismPage::create([
            'title' => 'Tourism Overview',
            'slug' => 'overview',
            'content' => '<h2>Tourism Potentials</h2><p>Experience the vast, untouched wilderness of Tanzania through TAWA. Our reserves provide some of the most exclusive and authentic tourism experiences in Africa.</p>',
            'status' => 'published'
        ]);

        // Tourism
        TourismPage::create([
            'title' => 'Tourism Activities',
            'slug' => 'activities',
            'content' => '<h2>Experience the Wild</h2><p>From hot air balloon safaris at dawn to night game drives, TAWA reserves offer a diverse range of activities for the modern explorer.</p><ul><li>Walking Safaris</li><li>Beekeeping Tours</li><li>Canoeing in Selous</li></ul>',
            'status' => 'published',
            'image' => 'tourism/default-activities.jpg'
        ]);

        TourismPage::create([
            'title' => 'Tourism Products',
            'slug' => 'products',
            'content' => '<h2>Strategic Tourism Products</h2><p>Explore our range of tourism products designed for sustainability and exclusivity.</p><ul><li>Premium Tented Camps</li><li>Ecological Walking Trails</li><li>Cultural Heritage Hubs</li></ul>',
            'status' => 'published',
            'image' => 'tourism/default-products.jpg'
        ]);
    }
}
