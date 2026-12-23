import Link from "next/link";

const steps = [
  { title: "Clean", body: "Median impute for bedrooms, IQR clip on skewed counts, log1p + scale." },
  { title: "Engineer", body: "Rooms, bedrooms, and people per household from the raw block totals." },
  { title: "Encode", body: "One-hot ocean proximity across five bands, including rare ISLAND." },
  { title: "Score", body: "Tuned histogram gradient boosting predicts log price, inverted to USD." },
];

const quotes = [
  {
    name: "Laila Hassan",
    role: "Housing fellow",
    quote: "The about page finally matches the form. I can explain the cap at $500,001 without opening the notebook.",
  },
  {
    name: "Omar Bekele",
    role: "Product designer",
    quote: "Horyaal feels like a studio site, not a leftover Jupyter export. That matters when we demo to faculty.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="hero-band">
        <div className="wrap py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary">About us</p>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Built to screen California neighbourhoods.
          </h1>
        </div>
      </section>

      <section className="wrap grid gap-8 py-12 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold">Introduction</h2>
          <p className="mt-3 leading-7 text-ink/80">
            Horyaal is a California housing studio. We combine a live web form with a trained regressor so
            a planner can type census-block features and receive median_house_value in seconds.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl bg-card p-6 ring-1 ring-line">
            <h3 className="font-semibold text-primary">Vision</h3>
            <p className="mt-2 text-sm leading-7 text-muted">
              Honest, fast neighbourhood screening — never sold as a legal appraisal.
            </p>
          </article>
          <article className="rounded-2xl bg-card p-6 ring-1 ring-line">
            <h3 className="font-semibold text-primary">Mission</h3>
            <p className="mt-2 text-sm leading-7 text-muted">
              Put a real joblib pipeline behind a calm, international product surface.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-secondary/25 py-12">
        <div className="wrap">
          <h2 className="text-2xl font-extrabold">Why choose Horyaal</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            <li className="rounded-2xl bg-card p-5 ring-1 ring-line">Trained on 20,640 California blocks.</li>
            <li className="rounded-2xl bg-card p-5 ring-1 ring-line">Empty form — you type, the model scores.</li>
            <li className="rounded-2xl bg-card p-5 ring-1 ring-line">History stored for the admin desk.</li>
          </ul>
        </div>
      </section>

      <section className="wrap py-12">
        <h2 className="text-2xl font-extrabold">Testimonials</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {quotes.map((item) => (
            <blockquote key={item.name} className="rounded-2xl bg-card p-6 ring-1 ring-line">
              <p className="leading-7 text-ink/80">“{item.quote}”</p>
              <footer className="mt-4 text-sm font-semibold">
                {item.name} <span className="font-normal text-muted">· {item.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="wrap pb-14">
        <h2 className="text-2xl font-extrabold">How the model works</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step.title} className="rounded-2xl bg-card p-5 ring-1 ring-line">
              <p className="text-xs font-bold text-primary">Step {index + 1}</p>
              <h3 className="mt-2 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{step.body}</p>
            </article>
          ))}
        </div>
        <Link
          href="/about/model"
          className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-white"
        >
          More detail
        </Link>
      </section>
    </div>
  );
}
