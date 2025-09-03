import { Request, Response, NextFunction } from 'express';
import { supabase } from '../config/supabaseClient';
import { RequeteAuthentifiee } from './gardienAuth';

export async function verifierAbonnement(req: RequeteAuthentifiee, res: Response, next: NextFunction) {
  try {
    const userId = req.user?.id || (req.body?.userId as string) || (req.params?.userId as string);
    if (!userId) {
      return res.status(401).json({ status: 'error', message: 'Utilisateur non authentifié', code: 401 });
    }

    const { data, error } = await supabase
      .from('abonnements')
      .select('*')
      .eq('userId', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) throw error;

    if (!data || data.plan === 'gratuit') {
      return res.status(403).json({ status: 'error', message: 'Abonnement requis', code: 403 });
    }

    (req as any).abonnement = data;
    return next();
  } catch (err: any) {
    return next({ statusCode: 500, message: 'Erreur vérification abonnement', details: err?.message || err });
  }
}
