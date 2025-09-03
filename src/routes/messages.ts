import { Router } from 'express';
import {
  validerCreationMessage,
  validerMajMessage,
  validerParamsMessageId,
} from '../middlewares/validerMessage';
import { gardienAuth } from '../middlewares/gardienAuth';
import * as ctrl from '../controllers/messagesController';
import { asyncHandler } from '../middlewares/asyncHandler';

const router = Router();

router.post('/', gardienAuth, validerCreationMessage, asyncHandler(ctrl.create));
router.get('/:id', gardienAuth, validerParamsMessageId, asyncHandler(ctrl.getById));
router.put('/:id', gardienAuth, validerParamsMessageId, validerMajMessage, asyncHandler(ctrl.update));
router.delete('/:id', gardienAuth, validerParamsMessageId, asyncHandler(ctrl.remove));

export default router;
