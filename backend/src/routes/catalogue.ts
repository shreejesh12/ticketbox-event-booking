import { Request, Response, Router } from 'express';
import { catalogueStatus, getMovieDetails, listNowPlayingMovies } from '../services/catalogue.service';

const router = Router();

router.get('/status', (_req: Request, res: Response) => {
  res.json({ status: catalogueStatus() });
});

router.get('/movies', async (_req: Request, res: Response, next) => {
  try {
    res.json({ movies: await listNowPlayingMovies() });
  } catch (error) {
    next(error);
  }
});

router.get('/movies/:id', async (req: Request, res: Response, next) => {
  try {
    res.json({ movie: await getMovieDetails(Number(req.params.id)) });
  } catch (error) {
    next(error);
  }
});

export default router;
