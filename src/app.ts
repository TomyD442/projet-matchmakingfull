import express, { Request } from "express";
import cors, { CorsOptions } from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import compression from "compression";
import swaggerUi from "swagger-ui-express";

import { env } from "./config/env";
import { specs } from "./config/swagger";
import { gestionErreurs, nonTrouve } from "./middlewares/gestionErreurs";
import routes from "./routes";

const app = express();

app.set("trust proxy", 1);

// Middleware globaux
app.use(compression());
app.use(express.json({ limit: "1mb" }));

// --- CORS ---
const corsOrigins = (env.CORS_ORIGINS || "*")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (corsOrigins.includes("*") || corsOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
};

app.use(cors(corsOptions));

// --- Sécurité ---
app.use(
  helmet({
    contentSecurityPolicy: env.NODE_ENV === "production" ? undefined : false,
  })
);

// --- Logs HTTP ---
app.use(
  morgan("dev", {
    skip: (req: Request) =>
      req.path.startsWith("/health") ||
      req.path.startsWith("/docs") ||
      req.path.startsWith("/openapi.json"),
  })
);

// --- Rate limiting ---
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 300, // 300 requêtes par IP
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(env.API_PREFIX, apiLimiter);

// --- Routes de base ---
app.get("/", (_req, res) => {
  res.json({
    ok: true,
    name: "Matchmaking API",
    env: env.NODE_ENV,
    docs: "/docs",
    health: "/health",
    api: env.API_PREFIX,
  });
});

// --- Swagger ---
app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(specs, {
    explorer: true,
    customSiteTitle: "Matchmaking API Docs",
  })
);

app.get("/openapi.json", (_req, res) => res.json(specs));

// --- Routes API ---
app.use(env.API_PREFIX, routes);

// --- Health & Ping ---
app.get("/ping", (_req, res) =>
  res.json({
    status: "success",
    data: { pong: true, date: new Date().toISOString() },
  })
);

app.get("/health", (_req, res) =>
  res.json({
    status: "success",
    data: { status: "ok", uptime: process.uptime() },
  })
);

// --- Gestion des erreurs ---
app.use(nonTrouve);
app.use(gestionErreurs);

export default app;
