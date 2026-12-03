import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type StoredUser = {
  _id: string;
  name: string;
  email: string;
  predictionCount: number;
  lastPredictedAt: string;
  lastPredictedPrice: number;
  createdAt: string;
  updatedAt: string;
};

export type StoredPrediction = {
  _id: string;
  id: string;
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
  createdAt: string;
  updatedAt: string;
};

const dataDir = path.resolve(process.cwd(), "data");
const filePath = path.join(dataDir, "predictions.json");
const usersPath = path.join(dataDir, "users.json");

async function readAll(): Promise<StoredPrediction[]> {
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw) as StoredPrediction[];
  } catch {
    return [];
  }
}

async function writeAll(rows: StoredPrediction[]): Promise<void> {
  await mkdir(dataDir, { recursive: true });
  await writeFile(filePath, JSON.stringify(rows, null, 2), "utf8");
}

async function readUsers(): Promise<StoredUser[]> {
  try {
    const raw = await readFile(usersPath, "utf8");
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

async function writeUsers(rows: StoredUser[]): Promise<void> {
  await mkdir(dataDir, { recursive: true });
  await writeFile(usersPath, JSON.stringify(rows, null, 2), "utf8");
}

export async function fileUpsertUser(input: {
  name: string;
  email: string;
  predictedPrice: number;
}): Promise<StoredUser> {
  const email = input.email.toLowerCase().trim();
  const now = new Date().toISOString();
  const rows = await readUsers();
  const existing = rows.find((row) => row.email === email);
  if (existing) {
    existing.name = input.name.trim();
    existing.predictionCount += 1;
    existing.lastPredictedAt = now;
    existing.lastPredictedPrice = input.predictedPrice;
    existing.updatedAt = now;
    await writeUsers(rows);
    return existing;
  }
  const created: StoredUser = {
    _id: randomUUID(),
    name: input.name.trim(),
    email,
    predictionCount: 1,
    lastPredictedAt: now,
    lastPredictedPrice: input.predictedPrice,
    createdAt: now,
    updatedAt: now,
  };
  rows.unshift(created);
  await writeUsers(rows);
  return created;
}

export async function fileListUsers(): Promise<StoredUser[]> {
  const rows = await readUsers();
  return rows.sort((a, b) => b.lastPredictedAt.localeCompare(a.lastPredictedAt));
}

export async function fileCreate(doc: Omit<StoredPrediction, "_id" | "id" | "createdAt" | "updatedAt">): Promise<StoredPrediction> {
  const now = new Date().toISOString();
  const id = randomUUID();
  const row: StoredPrediction = {
    ...doc,
    _id: id,
    id,
    createdAt: now,
    updatedAt: now,
  };
  const rows = await readAll();
  rows.unshift(row);
  await writeAll(rows);
  return row;
}

export async function fileFind(options: {
  filter: { ocean?: string; search?: string };
  page: number;
  limit: number;
}): Promise<{ items: StoredPrediction[]; total: number }> {
  let rows = await readAll();
  if (options.filter.ocean) {
    rows = rows.filter((row) => row.ocean_proximity === options.filter.ocean);
  }
  if (options.filter.search) {
    const needle = options.filter.search.toLowerCase();
    rows = rows.filter(
      (row) =>
        row.ocean_proximity.toLowerCase().includes(needle) ||
        row.category.toLowerCase().includes(needle) ||
        (row.userName ?? "").toLowerCase().includes(needle) ||
        (row.userEmail ?? "").toLowerCase().includes(needle) ||
        String(row.predictedPrice).includes(needle),
    );
  }
  const total = rows.length;
  const start = (options.page - 1) * options.limit;
  return { items: rows.slice(start, start + options.limit), total };
}

export async function fileStats() {
  const rows = await readAll();
  const prices = rows.map((row) => row.predictedPrice);
  const byOceanMap = new Map<string, { count: number; sum: number }>();
  for (const row of rows) {
    const current = byOceanMap.get(row.ocean_proximity) ?? { count: 0, sum: 0 };
    current.count += 1;
    current.sum += row.predictedPrice;
    byOceanMap.set(row.ocean_proximity, current);
  }
  return {
    total: rows.length,
    averagePrice: prices.length ? prices.reduce((a, b) => a + b, 0) / prices.length : 0,
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
    latest: rows[0] ?? null,
    byOcean: [...byOceanMap.entries()].map(([id, value]) => ({
      _id: id,
      count: value.count,
      avgPrice: value.sum / value.count,
    })),
  };
}
