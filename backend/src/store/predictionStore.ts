import { Prediction } from "../models/Prediction.js";
import { User } from "../models/User.js";
import {
  fileCreate,
  fileFind,
  fileListUsers,
  fileStats,
  fileUpsertUser,
  type StoredPrediction,
  type StoredUser,
} from "./fileStore.js";

type SaveInput = {
  userName: string;
  userEmail: string;
  longitude: number;
  latitude: number;
  housing_median_age: number;
  total_rooms: number;
  total_bedrooms: number;
  population: number;
  households: number;
  median_income: number;
  ocean_proximity: string;
  predictedPrice: number;
  lowerBound: number;
  upperBound: number;
  category: string;
  currency: string;
  modelName: string;
  modelR2?: number;
  modelRmse?: number;
  confidenceNote?: string;
};

let mongoReady = false;

export function setMongoReady(value: boolean): void {
  mongoReady = value;
}

export function isMongoReady(): boolean {
  return mongoReady;
}

export async function savePrediction(doc: SaveInput): Promise<{ id: string; createdAt: Date | string }> {
  if (mongoReady) {
    const email = doc.userEmail.toLowerCase().trim();
    await User.findOneAndUpdate(
      { email },
      {
        $set: {
          name: doc.userName.trim(),
          lastPredictedAt: new Date(),
          lastPredictedPrice: doc.predictedPrice,
        },
        $inc: { predictionCount: 1 },
        $setOnInsert: { email },
      },
      { upsert: true, new: true },
    );
    const saved = await Prediction.create({ ...doc, userEmail: email });
    return { id: String(saved._id), createdAt: saved.createdAt ?? new Date() };
  }
  await fileUpsertUser({
    name: doc.userName,
    email: doc.userEmail,
    predictedPrice: doc.predictedPrice,
  });
  const saved = await fileCreate(doc);
  return { id: saved.id, createdAt: saved.createdAt };
}

export async function listUsers(): Promise<StoredUser[] | unknown[]> {
  if (mongoReady) {
    return User.find().sort({ lastPredictedAt: -1 }).lean();
  }
  return fileListUsers();
}

export async function listPredictions(params: {
  page: number;
  limit: number;
  ocean: string;
  search: string;
}): Promise<{ items: StoredPrediction[] | unknown[]; total: number }> {
  if (mongoReady) {
    const filter: Record<string, unknown> = {};
    if (params.ocean) filter.ocean_proximity = params.ocean;
    if (params.search) {
      const asNumber = Number(params.search);
      filter.$or = [
        { ocean_proximity: { $regex: params.search, $options: "i" } },
        { category: { $regex: params.search, $options: "i" } },
        { userName: { $regex: params.search, $options: "i" } },
        { userEmail: { $regex: params.search, $options: "i" } },
        ...(Number.isFinite(asNumber) ? [{ predictedPrice: asNumber }] : []),
      ];
    }
    const [items, total] = await Promise.all([
      Prediction.find(filter)
        .sort({ createdAt: -1 })
        .skip((params.page - 1) * params.limit)
        .limit(params.limit)
        .lean(),
      Prediction.countDocuments(filter),
    ]);
    return { items, total };
  }
  return fileFind({
    filter: { ocean: params.ocean, search: params.search },
    page: params.page,
    limit: params.limit,
  });
}

export async function statsPredictions() {
  if (mongoReady) {
    const [total, avg, latest, byOcean] = await Promise.all([
      Prediction.countDocuments(),
      Prediction.aggregate([
        {
          $group: {
            _id: null,
            avgPrice: { $avg: "$predictedPrice" },
            minPrice: { $min: "$predictedPrice" },
            maxPrice: { $max: "$predictedPrice" },
          },
        },
      ]),
      Prediction.findOne().sort({ createdAt: -1 }).lean(),
      Prediction.aggregate([
        { $group: { _id: "$ocean_proximity", count: { $sum: 1 }, avgPrice: { $avg: "$predictedPrice" } } },
        { $sort: { count: -1 } },
      ]),
    ]);
    return {
      total,
      averagePrice: avg[0]?.avgPrice ?? 0,
      minPrice: avg[0]?.minPrice ?? 0,
      maxPrice: avg[0]?.maxPrice ?? 0,
      latest,
      byOcean,
    };
  }
  return fileStats();
}
