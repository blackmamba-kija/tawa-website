<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
$val = \App\Models\AboutPageContent::first();
echo "IMAGE: " . ($val ? $val->getRawOriginal('org_structure_image') : 'NOT FOUND') . "\n";
