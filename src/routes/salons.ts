import { Router } from 'express';
import {
  validerCreationSalon,
  validerMajSalon,
  validerParamsSalonId,
} from '../middlewares/validerSalon';
import { gardienAuth } from '../middlewares/gardienAuth';
import * as ctrl from '../controllers/salonsController';
import { asyncHandler } from '../middlewares/asyncHandler';

const router = Router();

router.post('/', gardienAuth, validerCreationSalon, asyncHandler(ctrl.create));
router.get('/:id', gardienAuth, validerParamsSalonId, asyncHandler(ctrl.getById));
router.put('/:id', gardienAuth, validerParamsSalonId, validerMajSalon, asyncHandler(ctrl.update));
router.delete('/:id', gardienAuth, validerParamsSalonId, asyncHandler(ctrl.remove));

export default router;
