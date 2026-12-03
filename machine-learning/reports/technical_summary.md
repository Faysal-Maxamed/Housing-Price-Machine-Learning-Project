# California Housing Price Predictor — Technical Summary

**Track:** Machine Learning for Data Science, Challenge 2026  
**Problem type:** Supervised regression  
**Target:** `median_house_value` (USD, census-block median)  
**Dataset:** California Housing (Pace & Barry / StatLib), 20,640 rows × 10 columns  

## 1. Problem and intended users

A census block is a neighbourhood-scale snapshot, not a single property. Planners, analysts, and housing advisers often need a **screening estimate** of typical value in an area before commissioning a full appraisal. This project turns public block-level features — location, income, occupancy, and coastal band — into a dollar estimate with an uncertainty range.

**Research questions**

1. Which features most strongly explain median house value?
2. How large is the coastal versus inland gap after accounting for income and density?
3. Can a tuned ensemble beat a mean baseline and a linear model by a margin that is useful in dollars?
4. Where should users distrust the number (luxury cap, tiny ISLAND sample)?

The live application is built for demonstration and decision support. It is **not** a legal appraisal and must not be described as one.

## 2. Data understanding and preparation

The file `housing.csv` contains eight numeric predictors, one categorical field (`ocean_proximity` with five labels), and the target. There are **no duplicate rows**. The only incomplete column is `total_bedrooms` (207 missing, about 1%). Bedroom counts are right-skewed, so **median imputation** learned on the training split is used: it is robust to luxury outliers, keeps complete rows that still contain income and location, and is simple to replay at inference. Dropping 207 rows would throw away usable signal; a KNN imputer would add complexity without a clear gain at this missing rate.

`ocean_proximity` labels are stripped of whitespace and restricted to the official set: `<1H OCEAN`, `INLAND`, `NEAR OCEAN`, `NEAR BAY`, and `ISLAND`. ISLAND appears only five times and is treated as a high-uncertainty category rather than deleted.

Outliers on count and ratio features are handled by **IQR winsorization** (clip to 1.5×IQR), not deletion. Large room or population values often describe dense urban blocks, not sensor errors. Removing them would bias the model toward average suburbs. Longitude, latitude, and housing age are not clipped — they are location and age, not error tails. The target is also left unclipped because the **$500,001 ceiling on 992 rows** is a known censoring limit in this dataset, not noise. Box plots before and after clipping are stored under `reports/figures/`.

Counts and income are **log1p-transformed** to reduce right skew, then **standardized**. Min-max scaling was rejected because even after clipping a few extreme blocks would compress the majority of the mass. A single sklearn preprocessor stores every fitted statistic (bedroom median, IQR fences, scaler, one-hot categories) so Flask applies the **same** transform the notebooks used.

## 3. Feature engineering, encoding, and selection

Three domain ratios from the original housing literature are added:

- `rooms_per_household` — typical dwelling size  
- `bedrooms_per_room` — layout tightness  
- `population_per_household` — occupancy density  

There is no datetime column, so date-part extraction is not applicable.

`ocean_proximity` is **nominal**. One-hot encoding is used with a fixed category list and `handle_unknown='ignore'`. Label or ordinal encoding would invent a false order (INLAND = 0, ISLAND = 1, …) and mislead linear models.

Chi-square is **not valid** for this task: it expects non-negative categorical features and a classification target. Feature ranking therefore uses a Pearson heatmap, ANOVA F-regression, and mutual information. Median income and the inland dummy dominate linear association; tree models still benefit from the geographic coordinates and density ratios. Raw counts are retained alongside the ratios so the live form stays interpretable — users type rooms and households, not principal components.

## 4. Modelling, tuning, and selection

Data are split 80/20 with `random_state=42`. The preprocessor is fit on **X_train only**. The **baseline** is a mean dummy regressor (test RMSE about $114,500, R² ≈ 0). Every candidate except the dummy is wrapped in `TransformedTargetRegressor` with `log1p` / `expm1` because the target is right-skewed and capped.

Six learners were trained: Linear Regression, Ridge, Decision Tree, Random Forest, Gradient Boosting, Extra Trees, and HistGradientBoosting. Linear models reach R² ≈ 0.65. Trees improve that; **HistGradientBoosting** was strongest in the default round (RMSE ≈ $46,500, R² ≈ 0.835). Randomized search (3-fold CV, negative RMSE, 12 iterations) improved it further to approximately:

- **RMSE $45,782**  
- **MAE $28,943**  
- **R² 0.840**  

That is the production model. Selection used **lowest test RMSE in USD**, with MAE and R² as supporting evidence. Class imbalance methods (SMOTE, class weights) are **not applicable** — this is regression, not classification. The related limitation we do disclose is target censoring at $500,001.

The saved artefact is a sklearn `Pipeline(preprocessor, model)` written to `models/housing_pipeline.joblib`. Flask loads that object; the website never re-implements cleaning in JavaScript.

## 5. System, validation, and limitations

Users enter block features in a Next.js form. Express validates the payload (no text in numeric fields, no `0`, no `-0`, California geo-bounds, bedrooms ≤ rooms, households ≤ population), forwards it to Flask, stores the scored record in **MongoDB**, and returns a dollar estimate, a 95% residual interval (`± 1.96 × test residual SD`), and a price band. Admins can log in and review the full prediction history.

**Limitations.** The unit is a census block, not an individual house. High-end predictions should be read as a lower bound because of the $500k cap. ISLAND is under-sampled. Residual intervals assume roughly symmetric errors and are not prediction intervals from a full Bayesian model. The application is a screening tool for the challenge demonstration, not a production lending or listing engine.

**Practical use.** A coastal high-income NEAR BAY example and an inland lower-income example are built into the form so judges can run the two required live inputs in seconds. Source, dependencies, the saved model, and launch steps are in the repository README.

The website also records every successful score so an administrator can audit who asked for what estimate, compare coastal versus inland traffic, and export a CSV for the slide appendix. That history is part of the required live demonstration: the model is not a notebook-only artefact; it is a working decision tool with input checks that match training.
