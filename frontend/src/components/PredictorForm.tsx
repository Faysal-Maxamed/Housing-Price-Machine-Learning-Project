"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { predictHousing, savePredictionHistory } from "@/lib/api";
import { getHouse } from "@/lib/houses";
import { EMPTY_FORM, OCEAN_OPTIONS, type HousingFormValues } from "@/lib/types";
import { validateForm } from "@/lib/validation";
import { NumberField } from "./NumberField";
import { ResultCard } from "./ResultCard";

const FIELD_COPY: Array<{
  key: keyof Omit<HousingFormValues, "ocean_proximity">;
  label: string;
  allowNegative?: boolean;
}> = [
  { key: "longitude", label: "Longitude", allowNegative: true },
  { key: "latitude", label: "Latitude" },
  { key: "housing_median_age", label: "Median house age (years)" },
  { key: "total_rooms", label: "Total rooms" },
  { key: "total_bedrooms", label: "Total bedrooms" },
  { key: "population", label: "Population" },
  { key: "households", label: "Households" },
  { key: "median_income", label: "Median income (× $10,000)" },
];

function readPrefill(houseId: string | null): HousingFormValues | null {
  const listed = getHouse(houseId ?? "")?.features;
  if (listed) return listed;
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem("horyaal-prefill");
    return raw ? (JSON.parse(raw) as HousingFormValues) : null;
  } catch {
    return null;
  }
}

export function PredictorForm() {
  const params = useSearchParams();
  const houseId = params.get("house");
  const [values, setValues] = useState<HousingFormValues>(
    () => readPrefill(houseId) ?? EMPTY_FORM,
  );
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof HousingFormValues, string>>>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [medianHouseValue, setMedianHouseValue] = useState<number | null>(null);

  useEffect(() => {
    const filled = readPrefill(houseId);
    if (!filled) return;
    setValues(filled);
    setMedianHouseValue(null);
    setFieldErrors({});
    setFormError("");
  }, [houseId]);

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
      setMedianHouseValue(null);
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
      if (flask.error) throw new Error(String(flask.error));
      const median = Number(flask.median_house_value);
      if (!Number.isFinite(median)) throw new Error("The model did not return median_house_value.");
      await savePredictionHistory(checked.value, { median_house_value: median });
      setMedianHouseValue(median);
    } catch (error) {
      setMedianHouseValue(null);
      const axiosMessage = (error as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setFormError(axiosMessage || (error instanceof Error ? error.message : "Prediction failed."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
      <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-card p-6 sm:p-8" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          {FIELD_COPY.map((field) => (
            <NumberField
              key={field.key}
              id={field.key}
              label={field.label}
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
              className={`w-full rounded-xl border bg-paper px-3.5 py-2.5 text-ink outline-none ${
                fieldErrors.ocean_proximity ? "border-rose-400" : "border-line focus:border-primary"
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
            ) : null}
          </label>
        </div>

        {formError ? (
          <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">{formError}</p>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 rounded-2xl bg-primary py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-white disabled:opacity-60"
          >
            {loading ? "Scoring…" : "Submit prediction"}
          </button>
          <button
            type="button"
            className="rounded-2xl border border-line px-5 py-3.5 text-sm"
            onClick={() => {
              setValues(EMPTY_FORM);
              setMedianHouseValue(null);
              setFieldErrors({});
              setFormError("");
            }}
          >
            Clear
          </button>
        </div>
      </form>

      {medianHouseValue != null ? (
        <ResultCard medianHouseValue={medianHouseValue} />
      ) : (
        <aside className="rounded-3xl border border-dashed border-line bg-card p-6 text-sm text-muted">
          Fill the form. The result is only median_house_value.
        </aside>
      )}
    </div>
  );
}
