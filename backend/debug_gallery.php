<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Destination;

$dest = Destination::with('gallery')->find(2); // Wami-Mbiki
if (!$dest) {
    echo "Destination 2 not found\n";
    exit;
}

echo "Destination: " . $dest->name . "\n";
echo "Gallery Count: " . $dest->gallery->count() . "\n";
foreach ($dest->gallery as $g) {
    echo "ID: " . $g->id . " | Path: " . $g->image_path . "\n";
    // Check if file exists
    $fullPath = storage_path('app/public/' . $g->image_path);
    echo "File Exists: " . (file_exists($fullPath) ? 'YES' : 'NO') . "\n";
    echo "Full Path: " . $fullPath . "\n";
}
