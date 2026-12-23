import dotenv from "dotenv";

dotenv.config();

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`Missing environment variable ${name}`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 9002),
  mongoUri: required("MONGODB_URI", "mongodb://127.0.0.1:27017/housing_predictor"),
  flaskUrl: required("FLASK_URL", "http://127.0.0.1:9003"),
  frontendUrl: required("FRONTEND_URL", "http://localhost:2009"),
  adminEmail: required("ADMIN_EMAIL", "admin").toLowerCase(),
  adminPassword: required("ADMIN_PASSWORD", "admin"),
  adminName: required("ADMIN_NAME", "House Admin"),
  jwtSecret: required("JWT_SECRET", "housing-challenge-local-secret"),
} as const;
