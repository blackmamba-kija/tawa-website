<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Destination;

$data = [
    'id' => 33,
    'name' => 'Wami Mbiki Game Reserve',
    'slug' => 'wami-mbiki',
    'category' => 'Game Reserve',
    'is_active' => true,
    'is_featured' => false,
    'about_content' => 'Stretching across the coastal plains of eastern Tanzania, Wami Mbiki Game Reserve is a breathtaking sanctuary where savannah, forests, and rivers merge into a haven of wildlife and adventure.',
    'tours' => [
        [
            'name' => 'Guided Safari',
            'description' => 'Experience the wild coastal plains.',
            'domestic_price' => '10,000 TZS',
            'international_price' => '$50 USD'
        ]
    ]
];

try {
    $dest = Destination::create($data);
    echo "SUCCESS: Wami Mbiki has been restored with ID: " . $dest->id . "\n";
} catch (\Exception $e) {
    if (strpos($e->getMessage(), 'Duplicate entry') !== false) {
        echo "EXISTS: Wami Mbiki already exists in the database.\n";
    } else {
        echo "ERROR: " . $e->getMessage() . "\n";
    }
}
