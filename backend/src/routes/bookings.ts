import { Request, Response, Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { cancelBooking, listBookingsForUser } from '../services/booking.service';

const router = Router();

router.get('/me', requireAuth, (req: Request, res: Response) => {
  res.json({ bookings: listBookingsForUser(req.user!.id) });
});

router.post('/:id/cancel', requireAuth, (req: Request, res: Response) => {
  res.json({ booking: cancelBooking(req.user!.id, Number(req.params.id)) });
});

export default router;
