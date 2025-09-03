import { Request, Response } from 'express';
import { success } from '../utils/responses';

export async function send(_req: Request, res: Response) {
  // Stub push
  res.json(success({ sent: true }));
}
