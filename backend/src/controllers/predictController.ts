import type { Request, Response } from "express";
import { isMongoReady, savePrediction } from "../store/predictionStore.js";
import { validateHousingPayload } from "../utils/validateHousing.js";
import { validateSubmitter } from "../utils/validateSubmitter.js";

export async function createPrediction(req: Request, res: Response): Promise<void> {
  const submitter = validateSubmitter(req.body);
  const checked = validateHousingPayload(req.body);
  const errors = [...submitter.errors, ...checked.errors];
  if (!submitter.value || !checked.value) {
    res.status(422).json({ ok: false, errors });
    return;
  }

  const prediction = req.body?.prediction;
  if (!prediction || typeof prediction.predicted_price !== "number") {
    res.status(422).json({
      ok: false,
      errors: ["prediction.predicted_price from Flask is required."],
    });
    return;
  }

  const saved = await savePrediction({
    userName: submitter.value.name,
    userEmail: submitter.value.email,
    ...checked.value,
    predictedPrice: prediction.predicted_price,
    lowerBound: prediction.lower_bound ?? prediction.predicted_price,
    upperBound: prediction.upper_bound ?? prediction.predicted_price,
    category: prediction.category ?? "Unknown",
    currency: prediction.currency ?? "USD",
    modelName: prediction.model_name ?? "housing-model",
    modelR2: prediction.r2,
    modelRmse: prediction.rmse,
    confidenceNote: prediction.confidence_note,
  });

  res.status(201).json({
    ok: true,
    id: saved.id,
    input: checked.value,
    prediction,
    createdAt: saved.createdAt,
  });
}

export async function getHealth(_req: Request, res: Response): Promise<void> {
  res.json({
    ok: true,
    backend: "ok",
    database: isMongoReady() ? "mongodb" : "json-file",
  });
}
