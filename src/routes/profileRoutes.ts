import { Router } from 'express';
import { validerCalculCompatibilite } from '../middlewares/validerProfil';
import * as ctrl from '../controllers/profileController';
import { asyncHandler } from '../middlewares/asyncHandler';

const router = Router();

router.post('/calculate', validerCalculCompatibilite, asyncHandler(ctrl.calculate));
router.post('/match/:userId', asyncHandler(ctrl.matchForUser));

export default router;
