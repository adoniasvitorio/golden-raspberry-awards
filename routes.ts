import { Router } from 'express';
import * as controller from './controller';

const router = Router();

router.get('/health', controller.getHealth);

router.get('/awards/intervals', controller.getAwards);

export default router;
