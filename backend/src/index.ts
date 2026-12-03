import cors from "cors";
import express, { type Request, type Response } from "express";
import { connectDatabase } from "./config/db.js";
import { env } from "./config/env.js";
import { router } from "./routes/index.js";

const app = express();

app.use(
  cors({
    origin: [env.frontendUrl, "http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
  }),
);
app.use(express.json({ limit: "200kb" }));
app.use("/api", router);

app.get("/", (_req: Request, res: Response) => {
  res.json({
    name: "California Housing Predictor API",
    docs: ["/api/health", "/api/predict", "/api/admin/login"],
  });
});

async function start(): Promise<void> {
  await connectDatabase();
  app.listen(env.port, () => {
    console.log(`Express listening on http://localhost:${env.port}`);
  });
}

start().catch((error: unknown) => {
  console.error("Failed to start backend", error);
  process.exit(1);
});
