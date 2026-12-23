import type { AppUser, HistoryItem, HousingInput, PredictionResult } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api/backend";

export async function predictHousing(
  input: HousingInput,
): Promise<{ median_house_value?: number; error?: string }> {
  const response = await fetch("/api/ml/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = (await response.json()) as { median_house_value?: number; error?: string };
  if (!response.ok) {
    throw new Error(data.error ?? `Prediction failed (${response.status})`);
  }
  return data;
}

async function readJson<T>(response: Response): Promise<T> {
  const data = (await response.json()) as T & { errors?: string[] };
  if (!response.ok) {
    const message = data.errors?.join(" ") ?? `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data;
}

export async function savePredictionHistory(
  input: HousingInput,
  prediction: Record<string, unknown>,
): Promise<PredictionResult> {
  const response = await fetch(`${API_URL}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...input, prediction }),
  });
  return readJson<PredictionResult>(response);
}

export async function adminLogin(email: string, password: string): Promise<{
  token: string;
  profile: { name: string; email: string; role: string };
}> {
  const response = await fetch(`${API_URL}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return readJson(response);
}

export async function fetchHistory(
  token: string,
  params: { page?: number; search?: string; ocean?: string },
): Promise<{ items: HistoryItem[]; total: number; pages: number; page: number }> {
  const query = new URLSearchParams({
    page: String(params.page ?? 1),
    limit: "10",
    search: params.search ?? "",
    ocean: params.ocean ?? "ALL",
  });
  const response = await fetch(`${API_URL}/admin/history?${query.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return readJson(response);
}

export async function fetchStats(token: string): Promise<{
  total: number;
  averagePrice: number;
  minPrice: number;
  maxPrice: number;
  byOcean: Array<{ _id: string; count: number; avgPrice: number }>;
}> {
  const response = await fetch(`${API_URL}/admin/stats`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return readJson(response);
}

export async function fetchUsers(token: string): Promise<AppUser[]> {
  const response = await fetch(`${API_URL}/admin/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await readJson<{ users: AppUser[] }>(response);
  return data.users;
}

export async function fetchProfile(token: string): Promise<{
  name: string;
  email: string;
  role: string;
  note?: string;
}> {
  const response = await fetch(`${API_URL}/admin/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await readJson<{ profile: { name: string; email: string; role: string; note?: string } }>(
    response,
  );
  return data.profile;
}
