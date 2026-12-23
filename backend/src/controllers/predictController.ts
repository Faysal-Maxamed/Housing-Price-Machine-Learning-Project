import type { Request, Response } from "express";
import { isMongoReady, savePrediction } from "../store/predictionStore.js";
import { validateHousingPayload } from "../utils/validateHousing.js";

function readMedianHouseValue(prediction: unknown): number | null {
  if (!prediction || typeof prediction !== "object") return null;
  const source = prediction as Record<string, unknown>;
  const raw = source.median_house_value ?? source.predicted_price;
  return typeof raw === "number" && Number.isFinite(raw) ? raw : null;
}

export async function createPrediction(req: Request, res: Response): Promise<void> {
  const checked = validateHousingPayload(req.body);
  if (!checked.value) {
    res.status(422).json({ ok: false, errors: checked.errors });
    return;
  }

  const medianHouseValue = readMedianHouseValue(req.body?.prediction);
  if (medianHouseValue === null) {
    res.status(422).json({
      ok: false,
      errors: ["prediction.median_house_value from Flask is required."],
    });
    return;
  }

  const saved = await savePrediction({
    userName: "Anonymous",
    userEmail: "anonymous@local",
    ...checked.value,
    predictedPrice: medianHouseValue,
    lowerBound: medianHouseValue,
    upperBound: medianHouseValue,
    category: "median_house_value",
    currency: "USD",
    modelName: "housing-model",
  });

  res.status(201).json({
    ok: true,
    id: saved.id,
    input: checked.value,
    prediction: { median_house_value: medianHouseValue },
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
