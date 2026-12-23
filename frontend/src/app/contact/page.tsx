"use client";

import { FormEvent, useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div>
      <section className="hero-band">
        <div className="wrap py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary">Contact</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Talk to Horyaal</h1>
          <p className="mt-3 max-w-xl text-white/80">
            Questions about a prediction, the gallery, or a studio walkthrough.
          </p>
        </div>
      </section>

      <div className="wrap grid gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="space-y-5">
          <div className="rounded-2xl bg-card p-6 ring-1 ring-line">
            <h2 className="font-semibold">Studio</h2>
            <p className="mt-2 text-sm leading-7 text-muted">
              450 Mission Street
              <br />
              San Francisco, CA 94105
              <br />
              hello@horyaal.homes
              <br />
              +1 (415) 555-0142
            </p>
          </div>
          <div className="rounded-2xl bg-card p-6 ring-1 ring-line">
            <h2 className="font-semibold">Hours</h2>
            <p className="mt-2 text-sm leading-7 text-muted">
              Monday–Friday 9:00–18:00 PT
              <br />
              Saturday 10:00–14:00 PT
              <br />
              Closed Sunday
            </p>
          </div>
          {sent ? (
            <p className="rounded-2xl bg-secondary/40 p-6 text-sm">Thanks — the Horyaal desk has the message for this demo.</p>
          ) : (
            <form onSubmit={onSubmit} className="space-y-3 rounded-2xl bg-card p-6 ring-1 ring-line">
              <input
                required
                placeholder="Name"
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-ink"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-ink"
              />
              <input
                placeholder="Subject"
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-ink"
              />
              <textarea
                required
                rows={4}
                placeholder="Message"
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-ink"
              />
              <button type="submit" className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white">
                Send
              </button>
            </form>
          )}
        </aside>

        <div className="min-h-[320px] overflow-hidden rounded-3xl ring-1 ring-line">
          <iframe
            title="Horyaal studio map"
            className="h-full min-h-[320px] w-full border-0 lg:min-h-[560px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=San%20Francisco%20California&t=&z=12&ie=UTF8&iwloc=&output=embed"
          />
        </div>
      </div>
    </div>
  );
}
