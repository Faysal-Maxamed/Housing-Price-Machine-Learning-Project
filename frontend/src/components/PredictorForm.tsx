"use client";

import { useMemo, useState } from "react";
import { predictHousing } from "@/lib/api.js";
import { savePredictionHistory } from "@/lib/api";
import { money } from "@/lib/format";
import {
  DEMO_COASTAL,
  DEMO_INLAND,
  OCEAN_OPTIONS,
  type HousingFormValues,
  type PredictionResult,
} from "@/lib/types";
import { validateForm } from "@/lib/validation";
import { NumberField } from "./NumberField";
import { ResultCard } from "./ResultCard";

const FIELD_COPY: Array<{
  key: keyof Omit<HousingFormValues, "ocean_proximity" | "name" | "email">;
  label: string;
  hint: string;
  allowNegative?: boolean;
}> = [
  {
    key: "longitude",
    label: "Longitude",
    hint: "California west coast, about -124.3 to -114.1",
    allowNegative: true,
  },
  { key: "latitude", label: "Latitude", hint: "About 32.5 (south) to 42.0 (north)" },
  { key: "housing_median_age", label: "Median house age (years)", hint: "1–52 in this dataset" },
  { key: "total_rooms", label: "Total rooms", hint: "Whole census block, not one house" },
  { key: "total_bedrooms", label: "Total bedrooms", hint: "Must be at least 1 and ≤ rooms" },
  { key: "population", label: "Population", hint: "People living in the block" },
  { key: "households", label: "Households", hint: "Must be ≤ population" },
  {
    key: "median_income",
    label: "Median income (× $10,000)",
    hint: "Example: 8.32 means about $83,200",
  },
];

export function PredictorForm() {
  const [values, setValues] = useState<HousingFormValues>(DEMO_COASTAL);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof HousingFormValues, string>>>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const incomePreview = useMemo(() => {
    const n = Number(values.median_income);
    if (!Number.isFinite(n) || n <= 0) return "";
    return `≈ ${money(n * 10000)} household income`;
  }, [values.median_income]);

  function setField(key: keyof HousingFormValues, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => ({ ...current, [key]: undefined }));
    setFormError("");
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const checked = validateForm(values);
    setFieldErrors(checked.errors);
    if (!checked.value) {
      setFormError(checked.list[0] ?? "Please fix the highlighted fields.");
      setResult(null);
      return;
    }

    setLoading(true);
    setFormError("");
    try {
      const flask = await predictHousing({
        longitude: checked.value.longitude,
        latitude: checked.value.latitude,
        housing_median_age: checked.value.housing_median_age,
        total_rooms: checked.value.total_rooms,
        total_bedrooms: checked.value.total_bedrooms,
        population: checked.value.population,
        households: checked.value.households,
        median_income: checked.value.median_income,
        ocean_proximity: checked.value.ocean_proximity,
      });
      if (flask.error) {
        throw new Error(String(flask.error));
      }
      const saved = await savePredictionHistory(checked.value, flask);
      setResult({
        ok: true,
        id: saved.id,
        createdAt: saved.createdAt,
        input: checked.value,
        prediction: {
          predicted_price: flask.predicted_price,
          currency: flask.currency ?? "USD",
          lower_bound: flask.lower_bound,
          upper_bound: flask.upper_bound,
          confidence_note: flask.confidence_note,
          category: flask.category,
          unit: flask.unit,
        },
        model: {
          name: flask.model_name,
          r2: flask.r2,
          rmse: flask.rmse,
          mae: flask.mae,
        },
      });
    } catch (error) {
      setResult(null);
      const axiosMessage = (error as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setFormError(axiosMessage || (error instanceof Error ? error.message : "Prediction failed."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
      <form
        onSubmit={onSubmit}
        className="rounded-3xl border border-[rgba(18,36,31,0.08)] bg-white/80 p-6 shadow-[0_18px_50px_rgba(18,36,31,0.06)] sm:p-8"
        noValidate
      >
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-full bg-forest px-4 py-2 text-sm text-white"
            onClick={() => {
              setValues((current) => ({ ...DEMO_COASTAL, name: current.name, email: current.email }));
              setFieldErrors({});
              setFormError("");
            }}
          >
            Demo 1 · coastal high income
          </button>
          <button
            type="button"
            className="rounded-full bg-copper px-4 py-2 text-sm text-white"
            onClick={() => {
              setValues((current) => ({ ...DEMO_INLAND, name: current.name, email: current.email }));
              setFieldErrors({});
              setFormError("");
            }}
          >
            Demo 2 · inland lower income
          </button>
          <button
            type="button"
            className="rounded-full border border-ink/15 px-4 py-2 text-sm"
            onClick={() => {
              setValues(DEMO_COASTAL);
              setResult(null);
              setFieldErrors({});
              setFormError("");
            }}
          >
            Clear
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Your name</span>
            <input
              value={values.name}
              onChange={(event) => setField("name", event.target.value)}
              autoComplete="name"
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 outline-none ${
                fieldErrors.name ? "border-rose-400" : "border-[rgba(18,36,31,0.12)] focus:border-forest"
              }`}
            />
            {fieldErrors.name ? (
              <span className="mt-1 block text-xs text-rose-700">{fieldErrors.name}</span>
            ) : (
              <span className="mt-1 block text-xs text-ink/50">Saved with the prediction for admin history.</span>
            )}
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Your email</span>
            <input
              type="email"
              value={values.email}
              onChange={(event) => setField("email", event.target.value)}
              autoComplete="email"
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 outline-none ${
                fieldErrors.email ? "border-rose-400" : "border-[rgba(18,36,31,0.12)] focus:border-forest"
              }`}
            />
            {fieldErrors.email ? (
              <span className="mt-1 block text-xs text-rose-700">{fieldErrors.email}</span>
            ) : (
              <span className="mt-1 block text-xs text-ink/50">Not pre-filled. Use a real email, not admin.</span>
            )}
          </label>
          {FIELD_COPY.map((field) => (
            <NumberField
              key={field.key}
              id={field.key}
              label={field.label}
              hint={field.key === "median_income" && incomePreview ? incomePreview : field.hint}
              value={values[field.key]}
              error={fieldErrors[field.key]}
              allowNegative={field.allowNegative}
              onChange={(value) => setField(field.key, value)}
            />
          ))}
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-sm font-medium text-ink">Ocean proximity</span>
            <select
              value={values.ocean_proximity}
              onChange={(event) => setField("ocean_proximity", event.target.value)}
              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 outline-none ${
                fieldErrors.ocean_proximity
                  ? "border-rose-400"
                  : "border-[rgba(18,36,31,0.12)] focus:border-forest"
              }`}
            >
              <option value="">Select a band</option>
              {OCEAN_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldErrors.ocean_proximity ? (
              <span className="mt-1 block text-xs text-rose-700">{fieldErrors.ocean_proximity}</span>
            ) : (
              <span className="mt-1 block text-xs text-ink/50">
                ISLAND has only 5 training rows — treat that result as uncertain.
              </span>
            )}
          </label>
        </div>

        {formError ? (
          <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">{formError}</p>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-2xl bg-ink py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-paper transition hover:bg-forest disabled:opacity-60"
        >
          {loading ? "Scoring with the trained model…" : "Submit prediction"}
        </button>
        <p className="mt-3 text-center text-xs text-ink/50">
          Text, 0, and -0 are blocked on numeric fields. Every submit is stored for admin review.
        </p>
      </form>

      {result ? (
        <ResultCard result={result} />
      ) : (
        <aside className="rounded-3xl border border-dashed border-ink/15 bg-white/40 p-6 text-sm leading-6 text-ink/70">
          <p className="font-[family-name:var(--font-display)] text-2xl text-ink">How to demo</p>
          <ol className="mt-4 list-decimal space-y-2 pl-4">
            <li>Housing fields start filled (coastal example). Add your name and email, then Submit.</li>
            <li>Click coastal demo, then Submit — expect a high value.</li>
            <li>Click inland demo, then Submit — expect a lower value.</li>
            <li>Try typing letters, 0, or -0 in a number box to show validation.</li>
          </ol>
          <p className="mt-5 text-xs">
            The Flask service runs the real `housing_pipeline.joblib`. Express saves the scored
            row in MongoDB so the admin page can list history.
          </p>
        </aside>
      )}
    </div>
  );
}
