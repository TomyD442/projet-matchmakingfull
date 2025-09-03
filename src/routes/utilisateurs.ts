import { Router } from 'express';
import {
  validerCreationUtilisateur,
  validerLoginUtilisateur,
  validerMajUtilisateur,
  validerParamsUtilisateurId,
} from '../middlewares/validerUtilisateur';
import { gardienAuth } from '../middlewares/gardienAuth';
import * as ctrl from '../controllers/utilisateursController';
import { asyncHandler } from '../middlewares/asyncHandler';

const router = Router();

router.post('/register', validerCreationUtilisateur, asyncHandler(ctrl.register));
router.post('/login', validerLoginUtilisateur, asyncHandler(ctrl.login));

router.get('/:id', gardienAuth, validerParamsUtilisateurId, asyncHandler(ctrl.getById));
router.put('/:id', gardienAuth, validerParamsUtilisateurId, validerMajUtilisateur, asyncHandler(ctrl.update));
router.delete('/:id', gardienAuth, validerParamsUtilisateurId, asyncHandler(ctrl.remove));

export default router;
