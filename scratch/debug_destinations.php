<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$destinations = \App\Models\Destination::all();
foreach ($destinations as $d) {
    echo "ID: {$d->id} | Name: {$d->name} | Slug: {$d->slug}\n";
}
