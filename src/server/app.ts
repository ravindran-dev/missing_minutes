import { Hono } from 'hono';
import type { ApiError } from '../shared/api';
import { AppError, type Deps } from './context';
import { apiRoutes } from './routes/api';
import { internalRoutes } from './routes/internal';

export const createApp = (deps: Deps) => {
  const app = new Hono();
  app.route('/api', apiRoutes(deps));
  app.route('/internal', internalRoutes(deps));
  app.onError((error, c) => {
    const known = error instanceof AppError;
    if (!known) console.error('Unhandled error', error);
    const message = known
      ? error.message
      : 'Something went wrong on our side. Your file is safe.';
    if (
      c.req.path.startsWith('/internal/menu') ||
      c.req.path.startsWith('/internal/form')
    )
      return c.json({ showToast: message }, 200);
    return c.json<ApiError>(
      { error: message, code: known ? error.code : 'server' },
      known ? error.status : 500
    );
  });
  return app;
};
