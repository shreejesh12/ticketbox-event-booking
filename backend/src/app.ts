import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import { ApiError } from './errors';
import authRouter from './routes/auth';
import bookingsRouter from './routes/bookings';
import catalogueRouter from './routes/catalogue';
import eventsRouter from './routes/events';
import healthRouter from './routes/health';

export const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/catalogue', catalogueRouter);
app.use('/api/events', eventsRouter);
app.use('/api/bookings', bookingsRouter);

// Unknown route. Every error the API returns uses this same { error } shape.
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

// Central error handler, so thrown errors come back in the same shape.
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ApiError) {
    res.status(err.status).json({ error: err.message });
    return;
  }

  if (err instanceof SyntaxError) {
    res.status(400).json({ error: 'The request body is not valid JSON' });
    return;
  }

  const message = err instanceof Error ? err.message : 'Internal server error';
  res.status(500).json({ error: message });
});

export default app;
