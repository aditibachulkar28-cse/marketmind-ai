import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { initDatabase } from './server/db.js';
import { createApiRouter } from './server/routes.js';

export async function createMarketMindApp(options?: {
  dbPath?: string;
  reportsDir?: string;
  enableVite?: boolean;
}) {
  const ctx = await initDatabase(options?.dbPath, options?.reportsDir);
  const app = express();

  const allowedOrigins = new Set(
    [
      process.env.APP_URL,
      'http://localhost:3000',
      'http://127.0.0.1:3000',
    ].filter((v): v is string => Boolean(v))
  );

  app.use(
    cors({
      origin(origin, cb) {
        if (!origin || allowedOrigins.has(origin) || origin.endsWith('.run.app')) {
          cb(null, true);
        } else {
          cb(new Error('Origin not allowed by CORS'));
        }
      },
      credentials: true,
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    })
  );
  app.use(express.json({ limit: '2mb' }));

  app.use('/api', createApiRouter(ctx));

  const useVite =
    options?.enableVite !== undefined
      ? options.enableVite
      : process.env.NODE_ENV !== 'production';

  if (useVite) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve('./dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  return { app, ctx };
}

const isDirectEntry =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve('server.ts');

if (isDirectEntry) {
  const port = Number(process.env.PORT || 3000);
  createMarketMindApp()
    .then(({ app, ctx }) => {
      const server = app.listen(port, '0.0.0.0', () => {
        console.log(`MarketMind AI integrated server listening on http://0.0.0.0:${port}`);
        console.log(`SQLite database: ${ctx.dbPath}`);
      });

      const shutdown = () => {
        server.close(() => {
          ctx.db.close();
          process.exit(0);
        });
      };

      process.on('SIGINT', shutdown);
      process.on('SIGTERM', shutdown);
    })
    .catch((err) => {
      console.error('Failed to start MarketMind AI server:', err);
      process.exit(1);
    });
}
