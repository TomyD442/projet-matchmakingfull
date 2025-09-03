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

export const paiementCreerSchema = z.object({
  amount: z.number().positive(),
  currency: z.string().length(3).default("EUR"),
  description: z.string().optional(),
  userId: z.string().uuid(),
});

export const paiementMajSchema = z
  .object({
    description: z.string().optional(),
  })
  .refine((d) => Object.keys(d).length > 0, { message: "Aucun champ à mettre à jour" });

export const paiementIdParams = z.object({ id: z.string().uuid("ID invalide") });

export const validerCreationPaiement = appliquerValidation(paiementCreerSchema, "body");
export const validerMajPaiement = appliquerValidation(paiementMajSchema, "body");
export const validerParamsPaiementId = appliquerValidation(paiementIdParams, "params");
