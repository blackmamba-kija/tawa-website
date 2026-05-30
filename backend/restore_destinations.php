<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Destination;

$essential = [
    ['name' => 'Wami Mbiki Game Reserve', 'slug' => 'wami-mbiki', 'category' => 'Game Reserve'],
    ['name' => 'Pande Game Reserve', 'slug' => 'pande', 'category' => 'Game Reserve'],
    ['name' => 'Selous Game Reserve', 'slug' => 'selous', 'category' => 'Game Reserve'],
    ['name' => 'Kijereshi Game Reserve', 'slug' => 'kijereshi', 'category' => 'Game Reserve'],
    ['name' => 'Maswa Game Reserve', 'slug' => 'maswa', 'category' => 'Game Reserve'],
];

foreach ($essential as $item) {
    if (!Destination::where('slug', $item['slug'])->exists()) {
        try {
            Destination::create($item);
            echo "RESTORED: " . $item['name'] . "\n";
        } catch (\Exception $e) {
            echo "ERROR: Could not restore " . $item['name'] . " - " . $e->getMessage() . "\n";
        }
    } else {
        echo "OK: " . $item['name'] . " is already in the database.\n";
    }
}
