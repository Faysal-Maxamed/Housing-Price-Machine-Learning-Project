export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8 leading-7 text-ink/80">
      <header>
        <p className="text-xs uppercase tracking-[0.24em] text-copper">Model card</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-ink">
          What this system is for
        </h1>
      </header>
      <section>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">Problem</h2>
        <p className="mt-2">
          Predict the <strong>median house value</strong> of a California census block (USD)
          from public features: location, income, occupancy, and ocean proximity. The user is
          an analyst or planner who needs a screening number, not a legal appraisal.
        </p>
      </section>
      <section>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">Data and model</h2>
        <p className="mt-2">
          Training used 20,640 rows from the California Housing dataset. Missing bedrooms
          (207 rows) were filled with the training median. Outliers on counts were
          winsorized with the IQR rule. Features include three engineered ratios. Six
          regressors plus a mean baseline were compared; a tuned{" "}
          <strong>Histogram Gradient Boosting</strong> model was selected (test R² ≈ 0.84,
          RMSE ≈ $45.8k).
        </p>
      </section>
      <section>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">How a request is scored</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>The browser blocks letters, 0, and -0 on numeric fields.</li>
          <li>Express repeats the same validation and rejects inconsistent rooms / households.</li>
          <li>Flask loads <code>housing_pipeline.joblib</code> and runs the saved preprocessor + model.</li>
          <li>The prediction, range, and inputs are written to MongoDB for admin history.</li>
        </ol>
      </section>
      <section>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">Limitations</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>The unit of analysis is a block group, not an individual house.</li>
          <li>Target values are censored at $500,001 — luxury estimates are a lower bound.</li>
          <li>ISLAND has only five training rows.</li>
          <li>The interval is residual-based, not a full Bayesian prediction interval.</li>
        </ul>
      </section>
    </article>
  );
}
