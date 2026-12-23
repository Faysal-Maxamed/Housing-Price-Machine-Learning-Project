import Link from "next/link";
import { notFound } from "next/navigation";
import { HouseGallery } from "@/components/HouseGallery";
import { PredictThisHouseButton } from "@/components/PredictThisHouseButton";
import { getHouse, HOUSES } from "@/lib/houses";

export function generateStaticParams() {
  return HOUSES.map((house) => ({ id: house.id }));
}

export default async function HouseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const house = getHouse(id);
  if (!house) notFound();

  return (
    <article className="wrap py-10 sm:py-14">
      <Link href="/houses" className="text-sm font-semibold text-primary">
        ← All houses
      </Link>
      <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <HouseGallery house={house} />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">{house.ocean}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{house.title}</h1>
          <p className="mt-2 text-muted">{house.location}</p>
          <p className="mt-5 leading-7 text-ink/80">{house.description}</p>
          <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-card p-4 ring-1 ring-line">
              <dt className="text-xs uppercase tracking-wide text-muted">Beds</dt>
              <dd className="mt-1 text-xl font-bold">{house.beds}</dd>
            </div>
            <div className="rounded-2xl bg-card p-4 ring-1 ring-line">
              <dt className="text-xs uppercase tracking-wide text-muted">Baths</dt>
              <dd className="mt-1 text-xl font-bold">{house.baths}</dd>
            </div>
            <div className="rounded-2xl bg-card p-4 ring-1 ring-line">
              <dt className="text-xs uppercase tracking-wide text-muted">Sqft</dt>
              <dd className="mt-1 text-xl font-bold">{house.sqft.toLocaleString()}</dd>
            </div>
          </dl>
          <PredictThisHouseButton houseId={house.id} features={house.features} />
        </div>
      </div>
    </article>
  );
}
