import { Router } from "express";
import * as ctrl from "../controllers/paiementsController";
import { asyncHandler } from "../middlewares/asyncHandler";
import { gardienAuth } from "../middlewares/gardienAuth";

const router: Router = Router();

// CRUD Paiements
router.post("/", gardienAuth, asyncHandler(ctrl.create));
router.get("/:id", gardienAuth, asyncHandler(ctrl.getById));
router.put("/:id", gardienAuth, asyncHandler(ctrl.update));
router.delete("/:id", gardienAuth, asyncHandler(ctrl.remove));

export default router;
