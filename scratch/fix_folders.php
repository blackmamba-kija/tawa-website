<?php

// Manually trigger the folder creation and permission fix
$dirs = ['news', 'destinations', 'tours', 'sliders', 'about', 'board', 'footer', 'assets-media', 'announcements', 'publications', 'gallery'];
$storagePublic = __DIR__ . '/storage/app/public';

if (!file_exists($storagePublic)) {
    mkdir($storagePublic, 0777, true);
}

foreach ($dirs as $d) {
    $path = $storagePublic . '/' . $d;
    if (!file_exists($path)) {
        if(mkdir($path, 0777, true)) {
            echo "Created: $d\n";
        } else {
            echo "Failed to create: $d\n";
        }
    } else {
        echo "Exists: $d\n";
    }
}

echo "Media storage ecosystem is now synchronized.\n";
