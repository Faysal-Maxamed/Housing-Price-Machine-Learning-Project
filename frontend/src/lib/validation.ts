import type { HousingFormValues, HousingInput, OceanProximity } from "./types";
import { OCEAN_OPTIONS } from "./types";

type Bound = { min: number; max: number; allowNegative: boolean; integer?: boolean };

export const FIELD_BOUNDS: Record<
  keyof Omit<HousingInput, "ocean_proximity" | "name" | "email">,
  Bound
> = {
  longitude: { min: -124.35, max: -114.13, allowNegative: true },
  latitude: { min: 32.54, max: 41.95, allowNegative: false },
  housing_median_age: { min: 1, max: 52, allowNegative: false },
  total_rooms: { min: 1, max: 40000, allowNegative: false, integer: true },
  total_bedrooms: { min: 1, max: 6500, allowNegative: false, integer: true },
  population: { min: 1, max: 40000, allowNegative: false, integer: true },
  households: { min: 1, max: 6100, allowNegative: false, integer: true },
  median_income: { min: 0.4999, max: 15.0001, allowNegative: false },
};

const NUMBER_PATTERN = /^-?\d+(\.\d+)?$/;

export function isBlockedKey(key: string, allowMinus: boolean): boolean {
  if (key.length !== 1) return false;
  if (key >= "0" && key <= "9") return false;
  if (key === ".") return false;
  if (key === "-" && allowMinus) return false;
  return true;
}

export function parseStrictNumber(raw: string, field: string): { value?: number; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { error: `${field} is required.` };
  if (!NUMBER_PATTERN.test(trimmed)) {
    return { error: `${field} must be a number. Letters and symbols are not allowed.` };
  }
  if (trimmed === "-0" || trimmed === "-0.0" || trimmed.startsWith("-0")) {
    const n = Number(trimmed);
    if (n === 0) return { error: `${field} cannot be -0.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) return { error: `${field} is not a valid number.` };
  if (Object.is(value, -0)) return { error: `${field} cannot be -0.` };
  if (value === 0) return { error: `${field} cannot be 0.` };
  return { value };
}

export function validateForm(values: HousingFormValues): {
  errors: Partial<Record<keyof HousingFormValues, string>>;
  list: string[];
  value?: HousingInput;
} {
  const errors: Partial<Record<keyof HousingFormValues, string>> = {};
  const parsed = {} as Record<keyof typeof FIELD_BOUNDS, number>;

  (Object.keys(FIELD_BOUNDS) as Array<keyof typeof FIELD_BOUNDS>).forEach((key) => {
    const spec = FIELD_BOUNDS[key];
    const result = parseStrictNumber(values[key], key);
    if (result.error) {
      errors[key] = result.error;
      return;
    }
    const value = result.value as number;
    if (value < 0 && !spec.allowNegative) {
      errors[key] = `${key} cannot be negative.`;
      return;
    }
    if (value < spec.min || value > spec.max) {
      errors[key] = `${key} must be between ${spec.min} and ${spec.max}.`;
      return;
    }
    parsed[key] = value;
  });

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Enter your name (at least 2 characters).";
  }
  const email = values.email.trim().toLowerCase();
  if (!email) {
    errors.email = "Enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  } else if (email === "admin") {
    errors.email = "That email is reserved for the admin account.";
  }

  if (!values.ocean_proximity) {
    errors.ocean_proximity = "Choose an ocean proximity band.";
  } else if (!OCEAN_OPTIONS.includes(values.ocean_proximity as OceanProximity)) {
    errors.ocean_proximity = "ocean_proximity is not a valid category.";
  }

  if (parsed.total_bedrooms > parsed.total_rooms) {
    errors.total_bedrooms = "Bedrooms cannot exceed total rooms.";
  }
  if (parsed.households > parsed.population) {
    errors.households = "Households cannot exceed population.";
  }

  const list = Object.values(errors).filter(Boolean) as string[];
  if (list.length > 0) return { errors, list };

  return {
    errors,
    list,
    value: {
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      ...parsed,
      ocean_proximity: values.ocean_proximity as OceanProximity,
    },
  };
}
