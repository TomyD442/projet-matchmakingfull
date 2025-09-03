import { Router } from 'express';
import { gardienAuth } from '../middlewares/gardienAuth';
import * as ctrl from '../controllers/pushController';
import { asyncHandler } from '../middlewares/asyncHandler';

const router = Router();

router.post('/send', gardienAuth, asyncHandler(ctrl.send));

export default router;
