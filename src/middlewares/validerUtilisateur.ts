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
// 📌 Schémas de validation pour les utilisateurs
//
export const utilisateurCreerSchema = z.object({
  email: z.string().email({ message: "Email invalide" }),
  password: z.string().min(6, "Mot de passe trop court (min 6 caractères)"),
  prenom: z.string().min(1, "Le prénom est requis"),
  nom: z.string().min(1, "Le nom est requis"),
});

export const utilisateurLoginSchema = z.object({
  email: z.string().email({ message: "Email invalide" }),
  password: z.string().min(6, "Mot de passe trop court"),
});

export const utilisateurMajSchema = z
  .object({
    email: z.string().email().optional(),
    password: z.string().min(6).optional(),
    prenom: z.string().min(1).optional(),
    nom: z.string().min(1).optional(),
  })
  .refine((d) => Object.keys(d).length > 0, {
    message: "Aucun champ à mettre à jour",
  });

export const utilisateurIdParams = z.object({
  id: z.string().uuid("ID invalide"),
});

//
// 📌 Middlewares prêts à l'emploi
//
export const validerCreationUtilisateur = appliquerValidation(utilisateurCreerSchema, "body");
export const validerLoginUtilisateur = appliquerValidation(utilisateurLoginSchema, "body");
export const validerMajUtilisateur = appliquerValidation(utilisateurMajSchema, "body");
export const validerParamsUtilisateurId = appliquerValidation(utilisateurIdParams, "params");
