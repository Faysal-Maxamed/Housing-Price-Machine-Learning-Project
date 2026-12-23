"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { HouseCard } from "@/components/HouseCard";
import { HouseRow } from "@/components/HouseRow";
import { searchHouses } from "@/lib/houses";

function HousesInner() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const houses = useMemo(() => searchHouses(query), [query]);

  return (
    <div>
      <section className="hero-band">
        <div className="wrap py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary">Gallery</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Houses</h1>
          <p className="mt-3 max-w-xl text-white/80">
            Browse neighbourhood examples. Open a home for more photos, then predict its value.
          </p>
        </div>
      </section>

      <div className="wrap py-10 sm:py-14">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Malibu, inland, bay…"
          className="w-full max-w-xl rounded-full border border-line bg-card px-5 py-3 text-ink outline-none placeholder:text-muted"
        />
        <p className="mt-4 text-sm text-muted">{houses.length} homes</p>

        <section className="mt-10">
          <h2 className="text-2xl font-extrabold tracking-tight">Featured property</h2>
          <p className="mt-1 text-sm text-muted">Horizontal listings — tap a row for photos and details.</p>
          <div className="mt-6 grid gap-4">
            {houses.map((house) => (
              <HouseRow key={house.id} house={house} />
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-extrabold tracking-tight">All houses</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {houses.map((house) => (
              <HouseCard key={`card-${house.id}`} house={house} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function HousesPage() {
  return (
    <Suspense fallback={<div className="wrap py-12 text-muted">Loading houses…</div>}>
      <HousesInner />
    </Suspense>
  );
}
