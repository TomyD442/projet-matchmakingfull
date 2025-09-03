import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';

export function nonTrouve(req: Request, res: Response) {
  res.status(404).json({
    status: 'error',
    message: 'Not Found',
    code: 404,
    details: `Aucune route pour ${req.method} ${req.originalUrl}`,
  });
}

export function gestionErreurs(err: any, _req: Request, res: Response, _next: NextFunction) {
  const status = err.statusCode || 500;
  const message = err.message || 'Erreur interne';
  if (status >= 500) {
    logger.error(message);
  }
  res.status(status).json({
    status: 'error',
    message,
    code: status,
    details: err.details || undefined,
  });
}
