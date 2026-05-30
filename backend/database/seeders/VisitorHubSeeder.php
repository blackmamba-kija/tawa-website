<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\TourismPage;

class VisitorHubSeeder extends Seeder
{
    public function run(): void
    {
        $pages = [
            [
                'title' => 'Conservation Tariffs',
                'slug' => 'tariffs',
                'meta_description' => 'Conservation fees per person per day across TAWA protected areas.',
                'image' => 'tourism/tariffs_default.jpg',
                'status' => 'published',
                'content' => '<table class="w-full text-left border-collapse">
    <thead>
        <tr class="bg-muted/50 border-b border-border">
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">Category</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">East African (TZS)</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">Residents (USD)</th>
            <th class="p-4 font-black uppercase text-xs tracking-wider text-muted-foreground whitespace-nowrap">Non-Citizens (USD)</th>
        </tr>
    </thead>
    <tbody>
        <tr class="border-b border-border/50 hover:bg-muted/20 transition-colors">
            <td class="p-4 font-bold text-foreground">Adult (Above 16 years)</td>
            <td class="p-4">10,000</td>
            <td class="p-4">$15</td>
            <td class="p-4">$30</td>
        </tr>
        <tr class="border-b border-border/50 hover:bg-muted/20 transition-colors">
            <td class="p-4 font-bold text-foreground">Child (Between 5 - 15 years)</td>
            <td class="p-4">2,000</td>
            <td class="p-4">$5</td>
            <td class="p-4">$10</td>
        </tr>
        <tr class="hover:bg-muted/20 transition-colors">
            <td class="p-4 font-bold text-foreground">Children (Below 5 years)</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
            <td class="p-4 text-safari-green font-bold">Free</td>
        </tr>
    </tbody>
</table>
<br>
<p><strong>Conservation Fees</strong> are subject to 18% VAT. Tariffs may vary slightly depending on the specific Game Reserve, Game Controlled Area, or WMA. Activities like boating, night drives, sport hunting, and extended walking safaris incur separate, additional specialized charges which must be approved by the Zonal Authority prior to arrival.</p>',
            ],
            [
                'title' => 'Park Rules',
                'slug' => 'park-rules',
                'meta_description' => 'Essential safety guidelines and conservation rules to master before entering any protected area.',
                'image' => 'tourism/rules_default.jpg',
                'status' => 'published',
                'content' => '1. General Conduct: Do not alight from your vehicle except at explicitly designated areas.
2. Speed Limits: Maintain a speed limit of 50 km/h within the reserves to avoid animal casualties.
3. Wildlife Protection: Do not harass, feed, or severely disturb the wildlife in any way.
4. Driving Hours: Driving strictly prohibited between 7:00 PM and 6:00 AM without a special permit.
5. Waste Management: Take all your litter with you. Dumping is strictly penalized.
6. Drone Policy: Drones are absolutely prohibited without explicit written consent from the Authority.',
            ],
            [
                'title' => 'Permits & Visas',
                'slug' => 'permits-visas',
                'meta_description' => 'Check requirements for hunting permits, filming permits, and general tourism entry documentation.',
                'image' => 'tourism/permits_default.jpg',
                'status' => 'published',
                'content' => '1. Filming & Photography: Commercial filming, documentary production, and professional photography requires advance clearance from the Zonal Authority and MNRT prior to arrival.
2. Research Permits: Ecological and biological research must be vetted by the conservation science division and approved by COSTECH before any field work proceeds.
3. Hunting & Sport: Resident and tourist hunting operates strictly under regulated quotas and seasons. Professional hunter licenses are required for operation within GCAs.',
            ],
            [
                'title' => 'Hunting Tourism',
                'slug' => 'hunting',
                'meta_description' => 'Africa’s premier trophy hunting safari destination with the largest big game populations.',
                'image' => 'tourism/hunting_default.jpg',
                'status' => 'published',
                'content' => '1. Premier Trophy Hunting: Hunting Tourism Tanzania is Africa’s premier trophy hunting safari destination. It has one of the largest populations of big game in Africa and a greater variety of wildlife than most other countries in the world. It is the place to see the spectacular and seemingly endless herds of wildebeest and zebra followed by large predators: lion, leopard and hyenas. It ranks first in terms of lion population and third with regard to elephant population in the world. Its bird life is unique with over 1,000 species. Its lakes and rivers bound with fish and its islands and costs offer some of the best game fishing sites in the world.
2. Huntable Game: Tanzania offers variety of huntable games varying from small ungulates to the largest herbivores of the earth. Common species include Buffalo, Bushpig, Bushbuck, Crocodile, Eland, Elephant, Greater Kudu, Hartebeest, Hippo, Hyena, Impala, Klipspringer, Leopard, Lion, Reedbuck, Roan, Sable antelope, Serval Cat, Steenbok, Suni, Vervet Monkey, Warthog, Wild Cat, Wildebeest, and Zebra.
3. Bird Shooting: Tanzania offers bird/wind shooting safari packages to provide tourists and resident hunters with unforgettable experiences. Sand grouse, Quail, Francolin, Guinea fowl, Doves, Pigeons, Egyptian goose, Spur-winged goose. The hunting season in Tanzania begins from 1st July to 31st December.
4. Regulations & Permits: Safari hunting is regulated by tourist hunting regulations, connected with TAWA’s conservation strategy. Quotas are allocated annually based on harvest theory and animal populations. Hunting blocks are allocated for 10-15 years via transparent auction or tendering. Authorized associations allocate blocks in Wildlife Management Areas.
5. Resident Hunting: Minimized the impacts of illegal hunting by emphasizing sustainable utilization of natural resources including game meat through resident hunting for livelihood support. Designated areas: Kilwa, Kisarawe, Ugalla Niensi, Simbanguru, Simanjiro, Ipemba Mpazi, Talamai, Matundu.',
            ],
            [
                'title' => 'Photographic Tourism',
                'slug' => 'photographic',
                'meta_description' => 'Capture the essence of the wild through specialized photography safaris in pristine reserves.',
                'image' => 'tourism/photographic_default.jpg',
                'status' => 'published',
                'content' => '1. Capture the Wild: Photographic tourism in Tanzania offers unparalleled opportunities for capturing breathtaking wildlife and scenic landscapes. Our reserves provide exclusive access to some of the most photogenic species in Africa.
2. Exclusive Access: Enjoy specialized game drives and walking safaris designed specifically for photographers, ensuring the best light and angles for your shots.
3. Professional Guides: Our guides are trained to understand the needs of photographers, helping you track elusive species and position for the perfect shot.',
            ],
            [
                'title' => 'Hunting Tourism (Legacy)',
                'slug' => 'overview-2',
                'meta_description' => 'Legacy redirect for hunting tourism content.',
                'image' => 'tourism/hunting_default.jpg',
                'status' => 'published',
                'content' => 'SEE: hunting',
            ],
            [
                'title' => 'Hunting Tourism (Alternate)',
                'slug' => 'hunting-tourism',
                'meta_description' => 'Alternate slug for hunting tourism content.',
                'image' => 'tourism/hunting_default.jpg',
                'status' => 'published',
                'content' => 'SEE: hunting',
            ]
        ];

        foreach ($pages as $page) {
            TourismPage::updateOrCreate(['slug' => $page['slug']], $page);
        }
    }
}
