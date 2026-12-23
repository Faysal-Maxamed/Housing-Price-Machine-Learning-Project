import Image from "next/image";
import Link from "next/link";
import type { House } from "@/lib/houses";

export function HouseCard({ house }: { house: House; index?: number }) {
  return (
    <Link
      href={`/houses/${house.id}`}
      className="group block overflow-hidden rounded-2xl bg-card ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary/30">
        <Image
          src={house.images[0]}
          alt={house.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-primary">
          {house.ocean}
        </span>
      </div>
      <div className="space-y-1.5 p-4">
        <h3 className="text-base font-semibold tracking-tight">{house.title}</h3>
        <p className="text-sm text-muted">{house.location}</p>
        <p className="line-clamp-2 text-sm leading-6 text-ink/75">{house.description}</p>
        <p className="pt-1 text-xs font-medium uppercase tracking-[0.12em] text-primary">
          {house.beds} beds · {house.baths} baths · {house.sqft.toLocaleString()} sqft
        </p>
      </div>
    </Link>
  );
}
