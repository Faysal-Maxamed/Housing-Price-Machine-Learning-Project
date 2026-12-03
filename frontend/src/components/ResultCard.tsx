import { money } from "@/lib/format";
import type { PredictionResult } from "@/lib/types";

export function ResultCard({ result }: { result: PredictionResult }) {
  const { prediction, model } = result;

  return (
    <aside className="overflow-hidden rounded-3xl bg-ink text-paper shadow-[0_24px_60px_rgba(18,36,31,0.18)]">
      <div className="border-b border-white/10 px-6 py-5">
        <p className="text-xs uppercase tracking-[0.22em] text-sand">Estimated median value</p>
        <p className="mt-2 font-[family-name:var(--font-display)] text-5xl leading-none">
          {money(prediction.predicted_price)}
        </p>
        <p className="mt-3 text-sm text-paper/70">{prediction.unit}</p>
      </div>
      <div className="grid gap-4 px-6 py-5 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-sand">Likely range</p>
          <p className="mt-1 text-lg">
            {money(prediction.lower_bound)} – {money(prediction.upper_bound)}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-sand">Band</p>
          <p className="mt-1 text-lg">{prediction.category}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-sand">Model</p>
          <p className="mt-1 text-sm">{model.name}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-sand">Held-out R²</p>
          <p className="mt-1 text-sm">{model.r2}</p>
        </div>
      </div>
      <p className="border-t border-white/10 px-6 py-4 text-xs leading-5 text-paper/65">
        {prediction.confidence_note} High-end areas are capped near {money(500001)} in the
        training data, so luxury estimates are a lower bound.
      </p>
    </aside>
  );
}
