export type OceanProximity =
  | "<1H OCEAN"
  | "INLAND"
  | "ISLAND"
  | "NEAR BAY"
  | "NEAR OCEAN";

export type HousingFormValues = {
  name: string;
  email: string;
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
  name: string;
  email: string;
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
    predicted_price: number;
    currency: string;
    lower_bound: number;
    upper_bound: number;
    confidence_note: string;
    category: string;
    unit: string;
  };
  model: {
    name: string;
    r2: number;
    rmse: number;
    mae: number;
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

export const EMPTY_IDENTITY = {
  name: "",
  email: "",
};

export const EMPTY_FORM: HousingFormValues = {
  name: "",
  email: "",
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

export const DEMO_COASTAL: HousingFormValues = {
  name: "",
  email: "",
  longitude: "-122.23",
  latitude: "37.88",
  housing_median_age: "41",
  total_rooms: "880",
  total_bedrooms: "129",
  population: "322",
  households: "126",
  median_income: "8.3252",
  ocean_proximity: "NEAR BAY",
};

export const DEMO_INLAND: HousingFormValues = {
  name: "",
  email: "",
  longitude: "-119.02",
  latitude: "35.37",
  housing_median_age: "28",
  total_rooms: "1800",
  total_bedrooms: "380",
  population: "1400",
  households: "360",
  median_income: "2.15",
  ocean_proximity: "INLAND",
};
