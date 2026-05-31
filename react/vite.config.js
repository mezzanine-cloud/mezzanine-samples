import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite's default `outDir` is `dist/` — the Mezzanine `react` template
// rsyncs that into nginx's docroot after build.
export default defineConfig({ plugins: [react()] });
