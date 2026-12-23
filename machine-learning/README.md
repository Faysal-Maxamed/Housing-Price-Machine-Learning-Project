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
| `app.py` | Flask API on port **9003** |

## Serve

From the project root (starts machine + backend + frontend together):

```bash
npm start
```

Or Flask only:

```bash
cd machine-learning
py app.py
```

The Next.js app proxies `POST /api/ml/predict` to Flask on port 9003.
