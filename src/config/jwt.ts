import jwt, { SignOptions, JwtPayload, Secret } from "jsonwebtoken";
import { env } from "./env";

/**
 * Génère un JWT signé
 */
export const signJWT = (
  payload: object,
  options: SignOptions = {}
): string => {
  return jwt.sign(
    payload,
    env.JWT_SECRET as Secret, // 🔑 on force TS à le voir comme Secret
    {
      ...(options || {}),
      expiresIn: (env.JWT_EXPIRES_IN as string) || "7d", // 🔑 cast en string
    } as SignOptions // 🔑 force la config à matcher les types attendus
  );
};

/**
 * Vérifie et décode un JWT
 */
export const verifyJWT = <T extends object | string = JwtPayload>(
  token: string
): T => {
  return jwt.verify(token, env.JWT_SECRET as Secret) as T;
};

/**
 * Décode un JWT sans vérifier la signature
 */
export const decodeJWT = (
  token: string
): null | { [key: string]: any } | string => {
  return jwt.decode(token);
};
