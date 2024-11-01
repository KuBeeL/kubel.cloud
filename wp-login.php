<?php
$imageUrl = 'https://media.botmarket.ovh/F0Ojswb4mgPIUXL.png';
$imageData = file_get_contents($imageUrl);

if ($imageData !== false) {
    header('Content-Type: image/jpeg');
    echo $imageData;
    exit;
} else {
    header("HTTP/1.0 404 Not Found");
}
?>
