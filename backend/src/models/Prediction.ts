import { Schema, model, type InferSchemaType } from "mongoose";

const predictionSchema = new Schema(
  {
    longitude: { type: Number, required: true },
    latitude: { type: Number, required: true },
    housing_median_age: { type: Number, required: true },
    total_rooms: { type: Number, required: true },
    total_bedrooms: { type: Number, required: true },
    population: { type: Number, required: true },
    households: { type: Number, required: true },
    median_income: { type: Number, required: true },
    ocean_proximity: { type: String, required: true },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true, lowercase: true, trim: true },
    predictedPrice: { type: Number, required: true },
    lowerBound: { type: Number, required: true },
    upperBound: { type: Number, required: true },
    category: { type: String, required: true },
    currency: { type: String, default: "USD" },
    modelName: { type: String, required: true },
    modelR2: { type: Number },
    modelRmse: { type: Number },
    confidenceNote: { type: String },
    createdAt: { type: Date },
    updatedAt: { type: Date },
  },
  { timestamps: true },
);

predictionSchema.index({ createdAt: -1 });
predictionSchema.index({ ocean_proximity: 1 });

export type PredictionDocument = InferSchemaType<typeof predictionSchema>;
export const Prediction = model("Prediction", predictionSchema);
