import { Router } from 'express';
const router = Router();
router.get('/', (_req, res) => res.json({ status: 'success', data: { pong: true, date: new Date().toISOString() } }));
export default router;
