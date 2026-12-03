import mongoose from "mongoose";
import { env } from "./env.js";
import { setMongoReady } from "../store/predictionStore.js";

export async function connectDatabase(): Promise<void> {
  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 2500 });
    setMongoReady(true);
    console.log(`MongoDB connected (${env.mongoUri})`);
  } catch (error) {
    setMongoReady(false);
    console.warn("MongoDB is not running. Saving prediction history to backend/data/predictions.json.");
    console.warn("Start MongoDB or `docker compose up -d mongo` to use the real database.");
    console.warn(error instanceof Error ? error.message : error);
  }
}
