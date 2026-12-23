import Image from "next/image";
import Link from "next/link";
import type { House } from "@/lib/houses";

export function HouseRow({ house }: { house: House }) {
  return (
    <Link
      href={`/houses/${house.id}`}
      className="flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-line transition hover:shadow-md sm:flex-row"
    >
      <div className="relative h-44 w-full shrink-0 bg-secondary/30 sm:h-auto sm:w-56">
        <Image src={house.images[0]} alt={house.title} fill className="object-cover" sizes="224px" />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-1.5 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold">{house.title}</h3>
          <span className="text-xs font-semibold text-primary">{house.ocean}</span>
        </div>
        <p className="text-sm text-muted">{house.location}</p>
        <p className="line-clamp-2 text-sm leading-6 text-ink/70">{house.description}</p>
        <p className="text-xs text-muted">
          {house.beds} beds · {house.baths} baths · {house.sqft.toLocaleString()} sqft · ★ {house.rating} (
          {house.reviews})
        </p>
      </div>
    </Link>
  );
}
