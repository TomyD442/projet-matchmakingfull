import { Router } from 'express';
const router = Router();
router.get('/', (_req, res) => res.json({ status: 'success', data: { status: 'ok', uptime: process.uptime() } }));
export default router;
