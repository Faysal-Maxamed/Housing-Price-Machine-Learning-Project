# California Housing Price Predictor

Group challenge project (Track B — Machine Learning for Data Science, 2026).  
The Excel track can be added later; this repository already contains the ML notebooks, trained model, Flask service, Express + MongoDB API, and a Next.js form with admin history.

## Folders

```
machine-learning/   Notebook, Flask API, Excel summary, saved model
backend/            Node.js + Express + TypeScript + MongoDB
frontend/           Next.js form, about page, admin history
```

## What judges should see

1. Empty home form — the user types the census-block features, then submits.
2. A real `joblib` model behind Flask — not a mock number.
3. Validation: letters, `0`, and `-0` are rejected on numeric fields.
4. Admin page lists every successful submit from MongoDB.

Selected model (held-out test): **HistGradientBoosting (tuned)** · RMSE ≈ **$45,782** · MAE ≈ **$28,943** · **R² 0.84**.

## Run (one command)

Ports: frontend **2009** · backend **9002** · machine **9003**.  
The browser only talks to the frontend. Next.js proxies Flask (`/api/ml/predict`) and Express (`/api/backend/*`) on the same host, so a VPS works without extra public URLs.

```bash
npm run install:all
cd machine-learning && py -m pip install -r requirements.txt && cd ..
npm run build
npm start
```

Open `http://localhost:2009` (or `http://YOUR_VPS_IP:2009`).

Development (still one process, hot reload on frontend/backend):

```bash
npm run install:all
npm run dev
```

If MongoDB is not installed, history is saved to `backend/data/predictions.json`. Optional:

```bash
docker compose up -d mongo
```

Admin login: email `admin` · password `admin`.

## Submission files (ML track)

| Requirement | Location |
|---|---|
| Jupyter notebooks | `machine-learning/notebooks/*.ipynb` |
| ~1,000-word summary | `machine-learning/reports/technical_summary.md` |
| Dataset | `machine-learning/data/housing.csv` |
| Saved model | `machine-learning/models/housing_pipeline.joblib` |
| Dependencies | `machine-learning/requirements.txt`, `backend/package.json`, `frontend/package.json` |
| System source | `machine-learning/app.py`, `backend/`, `frontend/` |
| Excel artefact | `machine-learning/excel/housing_ml_workbook.xlsx` |

Export `technical_summary.md` to PDF before upload if the organiser asks for PDF only.
