# Machine learning — California Housing Price Predictor

Training lives in **one notebook**. Flask only loads the saved `.joblib` files.

| Path | Role |
|---|---|
| `data/housing.csv` | Raw training data |
| `excel/housing_ml_workbook.xlsx` | Summary workbook for judges (not used at prediction time) |
| `notebooks/california_housing_ml_pipeline.ipynb` | Full ML workflow |
| `models/preprocessor.joblib` | Cleaner / scaler / encoder |
| `models/best_model.joblib` | Tuned regressor |
| `models/housing_pipeline.joblib` | Combined pipeline |
| `app.py` | Flask API on port **5000** |

## Serve

```bash
cd machine-learning
python app.py
```

Frontend calls `http://127.0.0.1:5000/predict` through `frontend/src/lib/api.js` (axios).
