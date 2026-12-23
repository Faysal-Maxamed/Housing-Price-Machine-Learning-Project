import Link from "next/link";

const inputs = [
  { name: "longitude", meaning: "East–west position. California values are negative. Do not treat as an outlier tail." },
  { name: "latitude", meaning: "North–south position. Kept as geography, not clipped." },
  { name: "housing_median_age", meaning: "Median age of houses in the block, years (1–52 in this dataset)." },
  { name: "total_rooms", meaning: "Rooms in the whole census block, not one dwelling. Logged and IQR-clipped." },
  { name: "total_bedrooms", meaning: "Bedrooms in the block. Only column with missing values (207) — train median impute." },
  { name: "population", meaning: "People living in the block. Must be ≥ households." },
  { name: "households", meaning: "Occupied dwellings in the whole block, not rooms in one house. Must be ≤ population." },
  { name: "median_income", meaning: "Block median income in tens of thousands of USD. 8.32 ≈ $83,200. Strongest driver." },
  { name: "ocean_proximity", meaning: "Nominal band: <1H OCEAN, INLAND, ISLAND, NEAR BAY, NEAR OCEAN. One-hot encoded." },
];

const pipeline = [
  "Train/test split 80/20, random_state=42.",
  "Median impute total_bedrooms on train only.",
  "Engineer rooms_per_household, bedrooms_per_room, population_per_household.",
  "IQR winsorize on skewed count features.",
  "log1p on right-skewed columns, then StandardScaler.",
  "One-hot ocean_proximity with a fixed five-band vocabulary.",
  "Models: Dummy mean, Linear, Ridge, Decision Tree, Random Forest, Gradient Boosting, HistGradientBoosting, Extra Trees.",
  "Target trained as log1p(median_house_value), inverted with expm1.",
  "Selected: tuned Histogram Gradient Boosting (test R² ≈ 0.84, RMSE ≈ $45.8k).",
  "Saved artefacts: preprocessor.joblib, best_model.joblib, housing_pipeline.joblib.",
  "Flask POST /predict returns only median_house_value.",
];

export default function ModelDetailPage() {
  return (
    <article className="wrap py-10 sm:py-14">
      <Link href="/about" className="text-sm font-semibold text-primary">
        ← About
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Model detail</h1>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        Everything the Predict form sends, and how the production pipeline treats it.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold">Predict inputs</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl ring-1 ring-line">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-primary text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Field</th>
                <th className="px-4 py-3 font-semibold">How we treat it</th>
              </tr>
            </thead>
            <tbody className="bg-card">
              {inputs.map((row) => (
                <tr key={row.name} className="border-t border-line">
                  <td className="px-4 py-3 font-mono text-xs">{row.name}</td>
                  <td className="px-4 py-3 leading-6 text-ink/80">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">Pipeline the live app uses</h2>
        <ol className="mt-5 list-decimal space-y-2 pl-5 leading-7 text-ink/80">
          {pipeline.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
    </article>
  );
}
