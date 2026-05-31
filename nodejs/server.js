// Mezzanine sample — Node.js Express API. The `nodejs` template starts
// this under pm2 on PORT 3000 and probes /health afterwards.
const express = require('express');

const VERSION = 'v1';
const PORT = Number(process.env.PORT) || 3000;
const APP_ENV = process.env.APP_ENV || 'dev';

const app = express();

app.get('/', (_req, res) => {
  res.type('text/plain').send(
    `Node.js sample — version ${VERSION} · env ${APP_ENV}\n` +
    `Try GET /health for the JSON health probe.\n`,
  );
});

// Health endpoint the deploy workflow probes after start. Returns
// instantly with no downstream deps so it stays a true "process up"
// check — don't add DB pings here.
app.get('/health', (_req, res) => {
  res.json({ ok: true, version: VERSION, uptime: process.uptime() });
});

app.listen(PORT, () => console.log(`sample-nodejs listening on :${PORT}`));
