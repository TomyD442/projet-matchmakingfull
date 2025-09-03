import { Router } from 'express';
import {
  validerCreationAbonnement,
  validerMajAbonnement,
  validerParamsAbonnementId,
} from '../middlewares/validerAbonnement';
import { gardienAuth } from '../middlewares/gardienAuth';
import * as ctrl from '../controllers/abonnementsController';
import { asyncHandler } from '../middlewares/asyncHandler';

const router = Router();

router.post('/', gardienAuth, validerCreationAbonnement, asyncHandler(ctrl.create));
router.get('/:id', gardienAuth, validerParamsAbonnementId, asyncHandler(ctrl.getById));
router.put('/:id', gardienAuth, validerParamsAbonnementId, validerMajAbonnement, asyncHandler(ctrl.update));
router.delete('/:id', gardienAuth, validerParamsAbonnementId, asyncHandler(ctrl.remove));

export default router;
