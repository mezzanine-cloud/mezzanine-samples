import React from 'react';
import { createRoot } from 'react-dom/client';

// Bump VERSION and redeploy — the rendered text below should change.
const VERSION = 'v1';

function App() {
  return (
    <main style={{ font: '14px/1.5 system-ui', maxWidth: '40rem', margin: '4rem auto', padding: '0 1rem' }}>
      <h1>React sample</h1>
      <p>If you can read this, the <code>react</code> deploy workflow worked end-to-end:
         git pull → <code>npm ci</code> → <code>vite build</code> → nginx reload → healthcheck.</p>
      <p>Version: <code>{VERSION}</code></p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
