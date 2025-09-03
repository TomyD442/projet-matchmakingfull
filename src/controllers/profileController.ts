import { Request, Response } from 'express';
import { success } from '../utils/responses';
import { calculateCompatibility, triggerRpcMatches } from '../services/profileService';

export async function calculate(req: Request, res: Response) {
  const { user, candidate } = req.body;
  const out = calculateCompatibility(user, candidate);
  res.json(success(out));
}

export async function matchForUser(req: Request, res: Response) {
  const userId = req.params.userId;
  const out = await triggerRpcMatches(userId);
  res.json(success(out));
}
