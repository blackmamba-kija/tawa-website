<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$response = $kernel->handle(
    Illuminate\Http\Request::capture()
);

use App\Models\NewsEvent;
$latest = NewsEvent::latest()->first();
echo "ID: " . $latest->id . "\n";
echo "Title: " . $latest->title . "\n";
echo "Image (raw): " . $latest->getRawOriginal('image') . "\n";
echo "Image (attr): " . $latest->image . "\n";
echo "Gallery Count: " . $latest->gallery()->count() . "\n";
