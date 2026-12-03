import { PredictorForm } from "@/components/PredictorForm";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.24em] text-copper">Challenge 2026 · Track B</p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-[1.1] text-ink sm:text-6xl">
          Estimate a California neighbourhood&apos;s typical house value.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/70">
          This form talks to a real trained model, not a mock. Enter census-block features,
          get a dollar estimate with a confidence range, and every submit is stored so an
          admin can review history.
        </p>
      </section>
      <PredictorForm />
    </div>
  );
}
