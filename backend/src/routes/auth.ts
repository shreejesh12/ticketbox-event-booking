import { Request, Response, Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { login, registerUser } from '../services/auth.service';

const router = Router();

router.post('/register', (req: Request, res: Response) => {
  const result = registerUser(req.body ?? {});
  res.status(201).json(result);
});

router.post('/login', (req: Request, res: Response) => {
  const result = login(req.body ?? {});
  res.json(result);
});

router.get('/me', requireAuth, (req: Request, res: Response) => {
  res.json({ user: req.user });
});

export default router;
