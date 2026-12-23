<?php
/**
 * Entry point for Nginx + PHP-FPM deployments configured with `index index.php`.
 * Serves the standalone landing page without duplicating markup.
 */
header('Content-Type: text/html; charset=UTF-8');
readfile(__DIR__ . '/index.html');
