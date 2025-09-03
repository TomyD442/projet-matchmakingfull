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

export const salonCreerSchema = z.object({
  nom: z.string().min(1),
  description: z.string().optional(),
});

export const salonMajSchema = z
  .object({
    nom: z.string().min(1).optional(),
    description: z.string().optional(),
  })
  .refine((d) => Object.keys(d).length > 0, { message: "Aucun champ à mettre à jour" });

export const salonIdParams = z.object({ id: z.string().uuid("ID invalide") });

export const validerCreationSalon = appliquerValidation(salonCreerSchema, "body");
export const validerMajSalon = appliquerValidation(salonMajSchema, "body");
export const validerParamsSalonId = appliquerValidation(salonIdParams, "params");
