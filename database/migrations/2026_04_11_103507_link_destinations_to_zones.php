<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\Destination;

return new class extends Migration
{
    public function up()
    {
        // Automatically link common destinations to their zones if they exist
        $mappings = [
            'pande' => 'special',
            'selous' => 'southern',
            'ruvu' => 'special',
            'mkungunero' => 'central',
            'swagaswaga' => 'central',
            'muhesi' => 'central',
            'kizigo' => 'central',
            'rukwa' => 'western',
            'lukwati' => 'western',
            'lunda-pamba' => 'western',
            'ugalla' => 'western',
            'saadani' => 'special',
            'wembere' => 'central',
            'moyowosi' => 'western',
            'kigosi' => 'western',
            'maswa' => 'lake',
            'ikorongo' => 'lake',
            'grumeti' => 'lake',
            'burigi' => 'lake',
            'biharamulo' => 'lake',
            'kimisi' => 'lake',
            'rumanyika-karagwe' => 'lake',
            'ibananda' => 'lake',
            'mwanantembo' => 'lake',
            'ugalla-river' => 'western',
            'liparamba' => 'southern-highlands',
            'lukwika-lumesule' => 'southern',
            'msanjesi' => 'southern',
            'niassa' => 'southern',
            'shungubweni' => 'special',
            'jozani' => 'special',
        ];

        foreach ($mappings as $slugPart => $zoneSlug) {
            Destination::where('slug', 'like', '%' . $slugPart . '%')
                ->whereNull('zone_slug')
                ->update(['zone_slug' => $zoneSlug]);
        }
    }

    public function down()
    {
        // No down needed for data migration
    }
};
