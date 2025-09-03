import { Request, Response, NextFunction } from 'express';
import { verifyJWT } from '../config/jwt';

export interface RequeteAuthentifiee extends Request {
  user?: { id: string; [k: string]: any };
}

export function gardienAuth(req: RequeteAuthentifiee, res: Response, next: NextFunction) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ status: 'error', message: 'Token manquant', code: 401 });

  try {
    const payload: any = verifyJWT(token);
    req.user = { id: payload.sub || payload.id, ...payload };
    return next();
  } catch {
    return res.status(401).json({ status: 'error', message: 'Token invalide', code: 401 });
  }
}
