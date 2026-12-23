import Image from "next/image";
import Link from "next/link";
import { HouseCard } from "@/components/HouseCard";
import { HouseRow } from "@/components/HouseRow";
import { HOUSES } from "@/lib/houses";

const stats = [
  { label: "Census blocks trained", value: "20,640" },
  { label: "Held-out R²", value: "0.84" },
  { label: "Test RMSE", value: "$45.8k" },
  { label: "Ocean bands", value: "5" },
];

const why = [
  {
    title: "A real trained model",
    body: "Flask scores every submit with the saved joblib pipeline — not a mock number.",
  },
  {
    title: "California-first data",
    body: "Location, income, occupancy, and ocean proximity from 20,640 census blocks.",
  },
  {
    title: "Clear screening output",
    body: "You see one figure: median_house_value. Talk to us if you want a next step.",
  },
];

const steps = [
  { n: "01", title: "Browse a house", body: "Open a listing and review photos of the neighbourhood." },
  { n: "02", title: "Predict this house", body: "We fill the form with that block’s features." },
  { n: "03", title: "Read median_house_value", body: "The model returns a screening estimate in USD." },
  { n: "04", title: "Contact Horyaal", body: "Ask a planner to walk through the result with you." },
];

const quotes = [
  {
    name: "Amina Yusuf",
    role: "City planner",
    quote: "Horyaal gives me a first-pass neighbourhood value in seconds. I still inspect on site, but the model is a honest starting point.",
  },
  {
    name: "James Ortega",
    role: "Housing analyst",
    quote: "The form is strict about letters and zeros. That sounds small until you have seen a demo fail on a live stage.",
  },
  {
    name: "Sara Nguyen",
    role: "Graduate researcher",
    quote: "I send inland vs near-bay blocks through the same pipeline. The contrast is exactly what our studio needed.",
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="relative isolate min-h-[560px] overflow-hidden sm:min-h-[640px] lg:min-h-[720px]">
        <Image
          src="/brand/hero-home.jpg"
          alt="California house"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/50" />
        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-4xl flex-col items-center justify-center px-5 py-20 text-center sm:min-h-[640px] lg:min-h-[720px]">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/80">
            California housing since 2026
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow sm:text-6xl lg:text-7xl">
            Predict your perfect house.
          </h1>
          <Link
            href="/predict"
            className="mt-8 rounded-md bg-primary px-7 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white"
          >
            Predict now
          </Link>
        </div>
      </section>

      <section className="relative z-10 -mt-8 pb-8 sm:-mt-10">
        <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl bg-card px-5 py-6 text-center shadow-[0_16px_40px_rgba(0,150,199,0.14)] ring-1 ring-secondary/50"
            >
              <p className="text-3xl font-extrabold tracking-tight text-primary">{stat.value}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap py-6 sm:py-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Listings</p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight">Houses to explore</h2>
          </div>
          <Link href="/houses" className="text-sm font-semibold text-primary">
            View all
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOUSES.slice(0, 4).map((house) => (
            <HouseCard key={house.id} house={house} />
          ))}
        </div>
      </section>

      <section className="wrap py-10">
        <h2 className="text-3xl font-extrabold tracking-tight">Featured property</h2>
        <p className="mt-2 text-muted">Open a row to see more photos. Price appears only after you predict.</p>
        <div className="mt-6 grid gap-4">
          {HOUSES.slice(0, 4).map((house) => (
            <HouseRow key={`row-${house.id}`} house={house} />
          ))}
        </div>
      </section>

      <section className="bg-secondary/30 py-12">
        <div className="wrap">
          <h2 className="text-center text-3xl font-extrabold tracking-tight">Why choose Horyaal</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {why.map((item) => (
              <article key={item.title} className="rounded-2xl bg-card p-6 ring-1 ring-line">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-12">
        <h2 className="text-3xl font-extrabold tracking-tight">How it works</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article key={step.n} className="rounded-2xl bg-card p-5 ring-1 ring-line">
              <p className="text-sm font-bold text-primary">{step.n}</p>
              <h3 className="mt-2 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hero-band">
        <div className="wrap py-12">
          <h2 className="text-center text-3xl font-extrabold text-white">What clients say</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {quotes.map((item) => (
              <blockquote key={item.name} className="rounded-2xl bg-white/10 p-6 text-white">
                <p className="text-sm leading-7 text-white/90">“{item.quote}”</p>
                <footer className="mt-4 text-sm font-semibold">
                  {item.name}
                  <span className="block font-normal text-secondary">{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-12 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight">Ready to score a block?</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Open Predict, enter the features, and read median_house_value. Then contact the Horyaal desk.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/predict" className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">
            Predict now
          </Link>
          <Link href="/contact" className="rounded-full border border-line px-6 py-3 text-sm font-semibold">
            Contact
          </Link>
        </div>
      </section>
    </div>
  );
}
