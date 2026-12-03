# 10-minute talk + 5-minute live demo

## Talk (10 minutes)

1. **Problem (1 min)** — Predict census-block median house value in California. Users: analysts / planners. Not a legal appraisal.
2. **Data (2 min)** — 20,640 rows, 207 missing bedrooms, target capped at $500,001, five ocean bands, ISLAND n=5.
3. **Cleaning & features (2 min)** — median impute, IQR clip (not drop), log + scale, one-hot, three density ratios. Chi-square does not apply (regression).
4. **Models (3 min)** — Mean baseline RMSE ~$114k. Linear ~$68k. Tuned HistGradientBoosting **RMSE $45.8k, R² 0.84**. Same sklearn pipeline is what Flask loads.
5. **Limitations (1 min)** — block-level, cap, tiny ISLAND sample, residual interval.
6. **Recommendations (1 min)** — screening tool; collect uncapped sales for luxury stock.

## Live demo (5 minutes)

1. Open `http://localhost:3000`.
2. **Demo 1 · coastal high income** → Submit → high USD, show interval and model name.
3. **Demo 2 · inland lower income** → Submit → clearly lower USD.
4. Type letters / `0` / `-0` in rooms → validation error, no request.
5. Open **Admin history** (`admin123`) → both scored rows are listed.

Backup if Wi-Fi fails: run Flask + Express + Next locally; screenshots in the slide deck.
