import express, { Request, Response } from 'express';
import path from 'path';

const app = express();
const PORT = process.env['PORT'] ? parseInt(process.env['PORT'], 10) : 3000;
const STATIC_DIR = path.resolve(__dirname, '../../frontend/public');

app.use(express.static(STATIC_DIR));

// Fall back to index.html for any unmatched route (SPA-style fallback)
app.get('*', (_req: Request, res: Response) => {
  res.sendFile(path.join(STATIC_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Smash Pilot server listening on http://localhost:${PORT}`);
});
