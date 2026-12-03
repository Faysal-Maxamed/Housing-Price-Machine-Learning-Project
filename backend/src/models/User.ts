import { Schema, model, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true, unique: true },
    predictionCount: { type: Number, default: 0 },
    lastPredictedAt: { type: Date },
    lastPredictedPrice: { type: Number },
    createdAt: { type: Date },
    updatedAt: { type: Date },
  },
  { timestamps: true },
);

userSchema.index({ email: 1 }, { unique: true });

export type UserDocument = InferSchemaType<typeof userSchema>;
export const User = model("User", userSchema);
