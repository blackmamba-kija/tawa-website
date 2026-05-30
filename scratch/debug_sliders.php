<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$sliders = \App\Models\HomeSlider::all();
foreach ($sliders as $s) {
    echo "ID: {$s->id} | Type: {$s->type} | Title: {$s->title} | Video Path: {$s->getRawOriginal('video_path')} | Transformed Path: {$s->video_path}\n";
}
