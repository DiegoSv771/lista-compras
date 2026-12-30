import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const STATIC_FILES = new Set([
  '/index.html',
  '/manifest.json',
  '/sw.js',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/icon-512.png',
]);

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  if (req.path === '/' || req.path === '/index.html') {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  if (STATIC_FILES.has(req.path)) {
    return res.sendFile(path.join(__dirname, req.path.slice(1)));
  }
  const imgMatch = req.path.match(/^\/src\/assets\/images\/([a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp))$/);
  if (imgMatch) {
    return res.sendFile(path.join(__dirname, 'src', 'assets', 'images', imgMatch[1]));
  }
  return next();
});

app.use((req, res) => {
  res.status(404).send('Not found');
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
