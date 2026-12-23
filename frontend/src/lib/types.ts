export type OceanProximity =
  | "<1H OCEAN"
  | "INLAND"
  | "ISLAND"
  | "NEAR BAY"
  | "NEAR OCEAN";

export type HousingFormValues = {
  longitude: string;
  latitude: string;
  housing_median_age: string;
  total_rooms: string;
  total_bedrooms: string;
  population: string;
  households: string;
  median_income: string;
  ocean_proximity: OceanProximity | "";
};

export type HousingInput = {
  longitude: number;
  latitude: number;
  housing_median_age: number;
  total_rooms: number;
  total_bedrooms: number;
  population: number;
  households: number;
  median_income: number;
  ocean_proximity: OceanProximity;
};

export type PredictionResult = {
  ok: true;
  id: string;
  createdAt: string;
  input: HousingInput;
  prediction: {
    median_house_value: number;
  };
};

export type HistoryItem = {
  _id: string;
  userName?: string;
  userEmail?: string;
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
  modelName: string;
  createdAt: string;
};

export const OCEAN_OPTIONS: OceanProximity[] = [
  "<1H OCEAN",
  "INLAND",
  "ISLAND",
  "NEAR BAY",
  "NEAR OCEAN",
];

export type AppUser = {
  _id: string;
  name: string;
  email: string;
  predictionCount: number;
  lastPredictedAt?: string;
  lastPredictedPrice?: number;
  createdAt?: string;
};

export const EMPTY_FORM: HousingFormValues = {
  longitude: "",
  latitude: "",
  housing_median_age: "",
  total_rooms: "",
  total_bedrooms: "",
  population: "",
  households: "",
  median_income: "",
  ocean_proximity: "",
};
