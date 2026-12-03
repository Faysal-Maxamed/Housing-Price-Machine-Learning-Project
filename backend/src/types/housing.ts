export type OceanProximity =
  | "<1H OCEAN"
  | "INLAND"
  | "ISLAND"
  | "NEAR BAY"
  | "NEAR OCEAN";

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

export type BoundSpec = {
  min: number;
  max: number;
  allowNegative: boolean;
};

export type FlaskPrediction = {
  predicted_price: number;
  currency: string;
  lower_bound: number;
  upper_bound: number;
  confidence_note: string;
  category: string;
  unit: string;
};

export type FlaskPredictResponse = {
  ok: boolean;
  errors?: string[];
  prediction?: FlaskPrediction;
  model?: {
    name: string;
    r2: number;
    rmse: number;
    mae: number;
  };
};
