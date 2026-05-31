// Bump VERSION and redeploy — page should refresh after `next build`.
const VERSION = 'v1';

export default function Page() {
  return (
    <main>
      <h1>Next.js sample</h1>
      <p>If you can read this, the <code>nextjs</code> deploy workflow worked end-to-end:
         git pull → <code>npm ci</code> → <code>next build</code> → pm2 (auto-detects standalone) → healthcheck on <code>:3000</code>.</p>
      <p>Version: <code>{VERSION}</code></p>
      <p><a href="/api/health">/api/health</a> should return JSON <code>{`{"ok":true}`}</code>.</p>
    </main>
  );
}
