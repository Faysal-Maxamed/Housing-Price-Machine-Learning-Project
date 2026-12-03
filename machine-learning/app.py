from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import json
import math
import sys
import types
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.preprocessing import OneHotEncoder, StandardScaler

ROOT = Path(__file__).resolve().parent
MODELS = ROOT / "models"

NUMERIC_FEATURES = [
    "longitude",
    "latitude",
    "housing_median_age",
    "total_rooms",
    "total_bedrooms",
    "population",
    "households",
    "median_income",
]
ENGINEERED = [
    "rooms_per_household",
    "bedrooms_per_room",
    "population_per_household",
]
NUMERIC_AFTER_FE = NUMERIC_FEATURES + ENGINEERED
LOG_FEATURES = [
    "total_rooms",
    "total_bedrooms",
    "population",
    "households",
    "median_income",
    "rooms_per_household",
    "population_per_household",
]
CATEGORICAL = ["ocean_proximity"]
OCEAN_CATEGORIES = ["<1H OCEAN", "INLAND", "ISLAND", "NEAR BAY", "NEAR OCEAN"]
CLIP_FEATURES = [
    "total_rooms",
    "total_bedrooms",
    "population",
    "households",
    "median_income",
    "rooms_per_household",
    "bedrooms_per_room",
    "population_per_household",
]


class HousingPreprocessor(BaseEstimator, TransformerMixin):
    """Same transformer that was saved into preprocessor.joblib."""

    def __init__(self, iqr_multiplier=1.5):
        self.iqr_multiplier = iqr_multiplier
        self.bedroom_median_ = None
        self.clip_bounds_ = {}
        self.scaler_ = None
        self.encoder_ = None
        self.feature_names_ = []

    def fit(self, X, y=None):
        frame = X.copy()
        self.bedroom_median_ = float(frame["total_bedrooms"].median())
        frame = self._impute(frame)
        frame = self._engineer(frame)
        self._fit_clip_bounds(frame)
        clipped = self._clip(frame)
        logged = self._log_skewed(clipped)
        self.scaler_ = StandardScaler()
        self.scaler_.fit(logged[NUMERIC_AFTER_FE])
        self.encoder_ = OneHotEncoder(
            categories=[OCEAN_CATEGORIES],
            handle_unknown="ignore",
            sparse_output=False,
        )
        self.encoder_.fit(logged[CATEGORICAL])
        cat_names = list(self.encoder_.get_feature_names_out(CATEGORICAL))
        self.feature_names_ = NUMERIC_AFTER_FE + cat_names
        return self

    def get_feature_names_out(self, input_features=None):
        return np.array(self.feature_names_, dtype=object)

    def transform(self, X):
        frame = self._impute(X.copy())
        frame = self._engineer(frame)
        frame = self._clip(frame)
        frame = self._log_skewed(frame)
        numeric = self.scaler_.transform(frame[NUMERIC_AFTER_FE])
        categorical = self.encoder_.transform(frame[CATEGORICAL])
        return np.hstack([numeric, categorical])

    def _impute(self, frame):
        frame["total_bedrooms"] = frame["total_bedrooms"].fillna(self.bedroom_median_)
        return frame

    def _engineer(self, frame):
        rooms = frame["total_rooms"].replace(0, np.nan)
        households = frame["households"].replace(0, np.nan)
        frame["rooms_per_household"] = frame["total_rooms"] / households
        frame["bedrooms_per_room"] = frame["total_bedrooms"] / rooms
        frame["population_per_household"] = frame["population"] / households
        for col in ENGINEERED:
            frame[col] = frame[col].replace([np.inf, -np.inf], np.nan)
            fill = frame[col].median() if frame[col].notna().any() else 0.0
            frame[col] = frame[col].fillna(fill)
        return frame

    def _fit_clip_bounds(self, frame):
        self.clip_bounds_ = {}
        for col in CLIP_FEATURES:
            q1 = float(frame[col].quantile(0.25))
            q3 = float(frame[col].quantile(0.75))
            iqr = q3 - q1
            self.clip_bounds_[col] = (
                q1 - self.iqr_multiplier * iqr,
                q3 + self.iqr_multiplier * iqr,
            )

    def _clip(self, frame):
        for col, (lower, upper) in self.clip_bounds_.items():
            frame[col] = frame[col].clip(lower, upper)
        return frame

    def _log_skewed(self, frame):
        for col in LOG_FEATURES:
            frame[col] = np.log1p(frame[col].clip(lower=0))
        return frame


# joblib saved the class as src.pipeline.HousingPreprocessor
_src = types.ModuleType("src")
_pipeline_mod = types.ModuleType("src.pipeline")
_pipeline_mod.HousingPreprocessor = HousingPreprocessor
_src.pipeline = _pipeline_mod
sys.modules["src"] = _src
sys.modules["src.pipeline"] = _pipeline_mod

model = None
preprocessor = None
metadata = {}

app = Flask(__name__)
CORS(app)


def load_artifacts():
    global model, preprocessor, metadata
    if model is not None:
        return
    model = joblib.load(MODELS / "best_model.joblib")
    preprocessor = joblib.load(MODELS / "preprocessor.joblib")
    metadata = json.loads((MODELS / "metadata.json").read_text(encoding="utf-8"))


def price_category(price):
    if price < 120_000:
        return "Lower-cost area"
    if price < 220_000:
        return "Mid-range area"
    if price < 350_000:
        return "Upper mid-range area"
    return "High-value area"


@app.route("/")
def home():
    return "California Housing Prediction API is running!"


@app.route("/predict", methods=["POST"])
def predict():
    try:
        load_artifacts()
        data = request.json
        if not isinstance(data, dict):
            return jsonify({"error": "JSON body is required."}), 400

        row = {col: data[col] for col in NUMERIC_FEATURES}
        row["ocean_proximity"] = data["ocean_proximity"]
        df = pd.DataFrame([row])

        for col in NUMERIC_FEATURES:
            value = float(df.at[0, col])
            if not math.isfinite(value):
                return jsonify({"error": f"{col} is not a valid number."}), 400
            if value == 0:
                return jsonify({"error": f"{col} cannot be 0."}), 400

        X = preprocessor.transform(df)
        predicted = float(model.predict(X)[0])
        predicted = max(14999.0, min(predicted, 500001.0))

        residual_std = float(metadata.get("residual_std") or 60000)
        metrics = metadata.get("metrics") or {}

        return jsonify(
            {
                "predicted_price": round(predicted, 2),
                "currency": "USD",
                "lower_bound": round(max(14999.0, predicted - 1.96 * residual_std), 2),
                "upper_bound": round(min(500001.0, predicted + 1.96 * residual_std), 2),
                "category": price_category(predicted),
                "unit": "median house value for a census block group",
                "confidence_note": (
                    "The interval is mean ± 1.96 × residual standard deviation "
                    "on the held-out test set. It is not a legal appraisal."
                ),
                "model_name": metadata.get("best_model"),
                "r2": metrics.get("r2"),
                "rmse": metrics.get("rmse"),
                "mae": metrics.get("mae"),
            }
        )
    except Exception as e:
        return jsonify({"error": str(e)}), 400


if __name__ == "__main__":
    load_artifacts()
    app.run(debug=True)
