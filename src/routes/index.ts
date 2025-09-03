import { Router } from "express";

import utilisateurs from "./utilisateurs";
import abonnements from "./abonnements";
import paiements from "./paiements";
import salons from "./salons";
import messages from "./messages";
import push from "./push";
import profiles from "./profileRoutes";

const router = Router();

// Routes API
router.use("/utilisateurs", utilisateurs);
router.use("/abonnements", abonnements);
router.use("/paiements", paiements);
router.use("/salons", salons);
router.use("/messages", messages);
router.use("/push", push);
router.use("/profiles", profiles);

export default router;
