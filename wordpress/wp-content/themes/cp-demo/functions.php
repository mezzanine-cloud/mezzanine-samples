<?php
// Mezzanine demo theme — tiny banner so you can see deploys land. Bump
// the version string and `wp cache flush` (the wordpress template runs
// this for you) — the page should reflect immediately.
define('CP_THEME_VERSION', 'v1');

add_action('wp_footer', function () {
  echo '<p style="font:12px/1 ui-monospace,monospace;text-align:center;color:#888;margin:2rem 0">Mezzanine theme '
     . esc_html(CP_THEME_VERSION) . '</p>';
});
