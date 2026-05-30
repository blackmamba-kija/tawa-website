<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Destination;

$d = Destination::where('slug', 'pande')->orWhere('id', 'pande')->first();
if ($d) {
    echo "ID: " . $d->id . "\n";
    echo "NAME: " . $d->name . "\n";
    echo "IMAGE (Raw): " . $d->getRawOriginal('image') . "\n";
    echo "IMAGE (Accessor): " . $d->image . "\n";
    echo "FILE EXISTS: " . (file_exists(storage_path('app/public/' . $d->getRawOriginal('image'))) ? 'YES' : 'NO') . "\n";
    echo "RESOLVED PATH: " . storage_path('app/public/' . $d->getRawOriginal('image')) . "\n";
} else {
    echo "Pande destination not found.\n";
}
