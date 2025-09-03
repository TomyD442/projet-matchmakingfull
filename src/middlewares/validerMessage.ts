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

export const messageCreerSchema = z.object({
  salonId: z.string().uuid(),
  contenu: z.string().min(1),
  auteurId: z.string().uuid(),
});

export const messageMajSchema = z
  .object({
    contenu: z.string().min(1).optional(),
  })
  .refine((d) => Object.keys(d).length > 0, { message: "Aucun champ à mettre à jour" });

export const messageIdParams = z.object({ id: z.string().uuid("ID invalide") });

export const validerCreationMessage = appliquerValidation(messageCreerSchema, "body");
export const validerMajMessage = appliquerValidation(messageMajSchema, "body");
export const validerParamsMessageId = appliquerValidation(messageIdParams, "params");
