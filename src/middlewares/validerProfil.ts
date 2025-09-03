import { z, ZodTypeAny } from "zod";
import { Request, Response, NextFunction } from "express";

/**
 * Middleware générique pour valider un schéma Zod sur une partie de la requête
 */
const appliquerValidation =
  (schema: ZodTypeAny, source: "body" | "params" | "query" = "body") =>
    (req: Request, _res: Response, next: NextFunction) => {
      try {
        (req as any)[source] = schema.parse((req as any)[source]);
        next();
      } catch (err: any) {
        next({
          statusCode: 400,
          message: "Erreur de validation",
          details: err?.flatten?.() || err,
        });
      }
    };

//
// 📌 Schémas de validation pour les profils
//
export const profilSchema = z.object({
  age: z.number().int().min(18).max(120),
  age_min_recherche: z.number().int().min(18).max(120).optional(),
  age_max_recherche: z.number().int().min(18).max(120).optional(),
  religion: z.string().optional(),
  religion_strict: z.boolean().default(false),
  type_lien_recherche: z.enum(["Fusionnel", "Stable", "Libre", "Evolutif"]),
  energie: z.enum(["Calme", "Dynamique", "Intense", "Equilibrée"]).optional(),
  intimite: z.enum(["Discrète", "Chaleureuse", "Sensuelle", "Libre"]).optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  distance_max_km: z.number().int().min(1).max(10000).optional(),
});

export const calculCompatibiliteInput = z.object({
  user: profilSchema,
  candidate: profilSchema,
});

//
// 📌 Middleware pour calcul de compatibilité
//
export const validerCalculCompatibilite = appliquerValidation(calculCompatibiliteInput, "body");
