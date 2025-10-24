import { Router } from 'express';
import * as moviesController from './movies/controller';
import * as awardsController from './awards/controller';

const router = Router();

router.get('/movies', moviesController.getMovies);
router.get('/movies/winners', moviesController.getWinners);
router.get('/awards/intervals', awardsController.getAwards);

export default router;
