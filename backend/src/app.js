import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";

import helloRoutes from "./routes/hello.routes.js";

const app = express();

// Seguridad
app.use(helmet());

// Configuración de CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

// Registro de peticiones
app.use(morgan("dev"));

// Limitación de peticiones
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Demasiadas peticiones. Inténtalo más tarde.",
  },
});

app.use("/api", limiter);

// Procesamiento de datos
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

// Rutas
app.use("/api", helloRoutes);

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
  });
});

// Gestión de errores
app.use((err, _req, res, _next) => {
  console.error(err.message);

  res.status(err.status || 500).json({
    error: "Error al procesar la solicitud",
  });
});

export default app;