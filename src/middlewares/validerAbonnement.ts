import { z, ZodTypeAny } from "zod";
import { Request, Response, NextFunction } from "express";

const appliquerValidation =
  (schema: ZodTypeAny, source: "body" | "params" | "query" = "body") =>
    (req: Request, _res: Response, next: NextFunction) => {
      try {
        (req as any)[source] = schema.parse((req as any)[source]);
        next();
      } catch (err: any) {
        next({ statusCode: 400, message: "Erreur de validation", details: err?.flatten?.() || err });
      }
    };

export const abonnementCreerSchema = z.object({
  userId: z.string().uuid(),
  plan: z.enum(["gratuit", "early-bird", "pro"]),
});

export const abonnementMajSchema = z
  .object({
    plan: z.enum(["gratuit", "early-bird", "pro"]).optional(),
  })
  .refine((d) => Object.keys(d).length > 0, { message: "Aucun champ à mettre à jour" });

export const abonnementIdParams = z.object({ id: z.string().uuid("ID invalide") });

export const validerCreationAbonnement = appliquerValidation(abonnementCreerSchema, "body");
export const validerMajAbonnement = appliquerValidation(abonnementMajSchema, "body");
export const validerParamsAbonnementId = appliquerValidation(abonnementIdParams, "params");
