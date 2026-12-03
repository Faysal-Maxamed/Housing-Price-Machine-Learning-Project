import type { BoundSpec, HousingInput, OceanProximity } from "../types/housing.js";

const OCEAN: OceanProximity[] = [
  "<1H OCEAN",
  "INLAND",
  "ISLAND",
  "NEAR BAY",
  "NEAR OCEAN",
];

const BOUNDS: Record<keyof Omit<HousingInput, "ocean_proximity">, BoundSpec> = {
  longitude: { min: -124.35, max: -114.13, allowNegative: true },
  latitude: { min: 32.54, max: 41.95, allowNegative: false },
  housing_median_age: { min: 1, max: 52, allowNegative: false },
  total_rooms: { min: 1, max: 40000, allowNegative: false },
  total_bedrooms: { min: 1, max: 6500, allowNegative: false },
  population: { min: 1, max: 40000, allowNegative: false },
  households: { min: 1, max: 6100, allowNegative: false },
  median_income: { min: 0.4999, max: 15.0001, allowNegative: false },
};

const NUMERIC_KEYS = Object.keys(BOUNDS) as Array<keyof typeof BOUNDS>;

function isNegativeZero(value: number): boolean {
  return Object.is(value, -0);
}

function parseNumber(raw: unknown, field: string): { value?: number; error?: string } {
  if (raw === null || raw === undefined || raw === "") {
    return { error: `${field} is required.` };
  }
  if (typeof raw === "boolean") {
    return { error: `${field} must be a number, not text.` };
  }
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (trimmed === "") return { error: `${field} is required.` };
    if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
      return { error: `${field} must be a number, not text.` };
    }
    const value = Number(trimmed);
    if (trimmed.startsWith("-") && value === 0) {
      return { error: `${field} cannot be -0.` };
    }
    return { value };
  }
  if (typeof raw !== "number") {
    return { error: `${field} must be a number, not text.` };
  }
  return { value: raw };
}

export function validateHousingPayload(body: unknown): {
  errors: string[];
  value?: HousingInput;
} {
  const errors: string[] = [];
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { errors: ["Request body must be a JSON object."] };
  }

  const source = body as Record<string, unknown>;
  const parsed = {} as Record<keyof typeof BOUNDS, number>;

  for (const key of NUMERIC_KEYS) {
    const spec = BOUNDS[key];
    const result = parseNumber(source[key], key);
    if (result.error) {
      errors.push(result.error);
      continue;
    }
    const value = result.value as number;
    if (!Number.isFinite(value)) {
      errors.push(`${key} is not a valid number.`);
      continue;
    }
    if (isNegativeZero(value)) {
      errors.push(`${key} cannot be -0.`);
      continue;
    }
    if (value === 0) {
      errors.push(`${key} cannot be 0.`);
      continue;
    }
    if (value < 0 && !spec.allowNegative) {
      errors.push(`${key} cannot be negative.`);
      continue;
    }
    if (value < spec.min || value > spec.max) {
      errors.push(`${key} must be between ${spec.min} and ${spec.max}.`);
    }
    parsed[key] = value;
  }

  const oceanRaw = source.ocean_proximity;
  if (typeof oceanRaw !== "string" || oceanRaw.trim() === "") {
    errors.push("ocean_proximity is required.");
  } else if (!OCEAN.includes(oceanRaw.trim() as OceanProximity)) {
    errors.push(`ocean_proximity must be one of: ${OCEAN.join(", ")}`);
  }

  if (parsed.total_bedrooms > parsed.total_rooms) {
    errors.push("total_bedrooms cannot be greater than total_rooms.");
  }
  if (parsed.households > parsed.population) {
    errors.push("households cannot be greater than population.");
  }

  if (errors.length > 0) {
    return { errors };
  }

  return {
    errors: [],
    value: {
      ...parsed,
      ocean_proximity: (oceanRaw as string).trim() as OceanProximity,
    },
  };
}
