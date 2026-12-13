import { NextFunction, Request, Response, Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { login, loginWithGoogle, loginWithMicrosoft, registerUser, updateProfile } from '../services/auth.service';

const router = Router();

router.post('/register', (req: Request, res: Response) => {
  const result = registerUser(req.body ?? {});
  res.status(201).json(result);
});

router.post('/login', (req: Request, res: Response) => {
  const result = login(req.body ?? {});
  res.json(result);
});

router.post('/oauth/google', async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(await loginWithGoogle(req.body?.credential));
  } catch (error) {
    next(error);
  }
});

router.post('/oauth/microsoft', async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(await loginWithMicrosoft(req.body?.credential));
  } catch (error) {
    next(error);
  }
});

router.get('/me', requireAuth, (req: Request, res: Response) => {
  res.json({ user: req.user });
});

router.patch('/me', requireAuth, (req: Request, res: Response) => {
  res.json({ user: updateProfile(req.user!.id, req.body ?? {}) });
});

export default router;
