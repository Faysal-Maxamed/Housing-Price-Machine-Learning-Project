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

1. Two live inputs: **Demo 1 coastal** and **Demo 2 inland** on the home form.
2. A real `joblib` model behind Flask — not a mock number.
3. Validation: letters, `0`, and `-0` are rejected on numeric fields.
4. Admin page lists every successful submit from MongoDB.

Selected model (held-out test): **HistGradientBoosting (tuned)** · RMSE ≈ **$45,782** · MAE ≈ **$28,943** · **R² 0.84**.

## Run locally (three terminals)

### 0. MongoDB (recommended)

```bash
docker compose up -d mongo
```

If MongoDB is not installed, the backend still saves history to `backend/data/predictions.json` so the admin page works for the demo.

### 1. Machine learning API (Flask, port 5000)

```bash
cd machine-learning
pip install -r requirements.txt
python app.py
```

The Next.js form calls Flask with axios (`frontend/src/lib/api.js`).

### 2. Backend (Express, port 4000) — admin history / users

```bash
cd backend
copy .env.example .env       # PowerShell: Copy-Item .env.example .env
npm install
npm run dev
```

Admin login (no registration): email `admin` · password `admin`.

### 3. Frontend (Next.js, port 3000)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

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
