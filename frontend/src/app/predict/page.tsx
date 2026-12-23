import { Suspense } from "react";
import { PredictorForm } from "@/components/PredictorForm";

export default function PredictPage() {
  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Predict</h1>
      <p className="mt-2 max-w-2xl text-muted">Enter the block features. Output is median_house_value only.</p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-muted">Loading form…</p>}>
          <PredictorForm />
        </Suspense>
      </div>
    </div>
  );
}
