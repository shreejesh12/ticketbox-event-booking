import { Request, Response, Router } from 'express';
import { requireAdmin, requireAuth } from '../middleware/auth';
import { bookTickets, listUnavailableSeats } from '../services/booking.service';
import {
  addSeats,
  createEvent,
  deleteEvent,
  getEvent,
  listUpcomingEvents,
  searchEvents,
  updateEvent,
} from '../services/event.service';
import { syncTicketmasterEvents } from '../services/catalogue.service';

const router = Router();

// Search sits above /:id so "search" is never read as an id.
router.get('/search', (req: Request, res: Response, next) => {
  void syncTicketmasterEvents()
    .then(() => {
      const events = searchEvents({
        name: req.query.name as string | undefined,
        venue: req.query.venue as string | undefined,
        category: req.query.category as string | undefined,
        from: req.query.from as string | undefined,
        to: req.query.to as string | undefined,
        minPrice: req.query.minPrice as string | undefined,
        maxPrice: req.query.maxPrice as string | undefined,
      });
      res.json({ events });
    })
    .catch(next);
});

router.get('/', (_req: Request, res: Response, next) => {
  void syncTicketmasterEvents()
    .then(() => res.json({ events: listUpcomingEvents() }))
    .catch(next);
});

router.post('/', requireAuth, requireAdmin, (req: Request, res: Response) => {
  res.status(201).json({ event: createEvent(req.body ?? {}) });
});

router.get('/:id', (req: Request, res: Response) => {
  res.json({ event: getEvent(Number(req.params.id)) });
});

router.get('/:id/seats', (req: Request, res: Response) => {
  res.json({ seats: listUnavailableSeats(Number(req.params.id)) });
});

router.put('/:id', requireAuth, requireAdmin, (req: Request, res: Response) => {
  res.json({ event: updateEvent(Number(req.params.id), req.body ?? {}) });
});

router.delete('/:id', requireAuth, requireAdmin, (req: Request, res: Response) => {
  deleteEvent(Number(req.params.id));
  res.status(204).send();
});

router.post('/:id/book', requireAuth, (req: Request, res: Response) => {
  const booking = bookTickets(
    req.user!.id,
    Number(req.params.id),
    req.body?.tickets,
    req.body?.seats,
    req.body?.paymentMethod,
  );
  res.status(201).json({ booking });
});

router.post('/:id/add-seats', requireAuth, requireAdmin, (req: Request, res: Response) => {
  res.json({ event: addSeats(Number(req.params.id), req.body?.seats) });
});

export default router;
