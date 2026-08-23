import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = Number(process.env.PORT || 3000);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, 'dist');

app.use(express.static(distPath));

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'frontend' });
});

app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(port, () => {
  console.log(`[frontend] Azure Tasks UI listening on http://localhost:${port}`);
  console.log(`[frontend] health check: http://localhost:${port}/health`);
});
