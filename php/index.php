<?php
// Mezzanine sample — PHP. Minimal app that proves the `php` workflow
// template ran end-to-end: composer install + php-fpm reload + nginx
// reload + healthcheck. Bump $VERSION and redeploy to confirm refresh.
$VERSION = 'v1';
$APP_ENV = getenv('APP_ENV') ?: 'dev';
?>
<!doctype html>
<title>Mezzanine sample — PHP</title>
<style>body{font:14px/1.5 system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem}code{background:#f3f3f3;padding:.15rem .4rem;border-radius:4px}</style>
<h1>PHP sample</h1>
<p>Version <code><?= htmlspecialchars($VERSION) ?></code> · env <code><?= htmlspecialchars($APP_ENV) ?></code> · PHP <code><?= PHP_VERSION ?></code></p>
<p><a href="/health.php">/health.php</a> should return 200 with body <code>ok</code>.</p>
