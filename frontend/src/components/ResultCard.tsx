"use client";

import Link from "next/link";
import { money } from "@/lib/format";

export function ResultCard({ medianHouseValue }: { medianHouseValue: number }) {
  return (
    <aside className="overflow-hidden rounded-3xl bg-primary text-white shadow-lg">
      <div className="px-6 py-8">
        <p className="text-xs uppercase tracking-[0.22em] text-secondary">median_house_value</p>
        <p className="mt-3 text-5xl font-extrabold leading-none">{money(medianHouseValue)}</p>
        <Link
          href="/contact"
          className="mt-6 flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-primary"
        >
          Contact
        </Link>
      </div>
    </aside>
  );
}
