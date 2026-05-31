<?php
// Minimal index template — the home page just shows a heading. The
// `wp_footer` action adds the version banner.
get_header();
?>
<main style="font:14px/1.5 system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem">
  <h1>Mezzanine WordPress sample</h1>
  <p>If you can see this, the <code>wordpress</code> deploy workflow worked end-to-end:
     theme/plugin pull → composer (if any) → <code>wp cache flush</code> → php-fpm + nginx reload → healthcheck.</p>
</main>
<?php
get_footer();
