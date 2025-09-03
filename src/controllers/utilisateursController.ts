import { Request, Response } from 'express';
import * as service from '../services/utilisateurService';
import { success } from '../utils/responses';

export async function register(req: Request, res: Response) {
  const out = await service.register(req.body);
  res.status(201).json(success(out));
}

export async function login(req: Request, res: Response) {
  const out = await service.login(req.body);
  res.json(success(out));
}

export async function getById(req: Request, res: Response) {
  const out = await service.getById(req.params.id);
  res.json(success(out));
}

export async function update(req: Request, res: Response) {
  const out = await service.update(req.params.id, req.body);
  res.json(success(out));
}

export async function remove(req: Request, res: Response) {
  await service.remove(req.params.id);
  res.status(204).send();
}
