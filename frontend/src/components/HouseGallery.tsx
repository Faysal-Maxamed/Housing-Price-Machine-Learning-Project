"use client";

import Image from "next/image";
import { useState } from "react";
import type { House } from "@/lib/houses";

export function HouseGallery({ house }: { house: House }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        className="relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] bg-card"
        onClick={() => setOpen(true)}
      >
        <Image
          src={house.images[active]}
          alt={`${house.title} photo ${active + 1}`}
          fill
          priority
          className="object-cover transition duration-700 hover:scale-105"
          sizes="100vw"
        />
        <span className="absolute bottom-4 right-4 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur">
          {active + 1} / {house.images.length} · tap to enlarge
        </span>
      </button>

      <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
        {house.images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(index)}
            className={`relative aspect-square overflow-hidden rounded-2xl ring-2 transition ${
              index === active ? "ring-forest" : "ring-transparent opacity-80 hover:opacity-100"
            }`}
          >
            <Image src={src} alt={`${house.title} thumbnail ${index + 1}`} fill className="object-cover" sizes="160px" />
          </button>
        ))}
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 anim-in"
          onClick={() => setOpen(false)}
        >
          <div className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl">
            <Image
              src={house.images[active]}
              alt={house.title}
              width={1600}
              height={1000}
              className="h-auto max-h-[90vh] w-full object-contain"
            />
            <div className="absolute inset-x-0 bottom-0 flex justify-between gap-3 p-4">
              <button
                type="button"
                className="rounded-full bg-white/90 px-4 py-2 text-sm text-hero"
                onClick={(event) => {
                  event.stopPropagation();
                  setActive((index) => (index === 0 ? house.images.length - 1 : index - 1));
                }}
              >
                Previous
              </button>
              <button
                type="button"
                className="rounded-full bg-white/90 px-4 py-2 text-sm text-hero"
                onClick={(event) => {
                  event.stopPropagation();
                  setActive((index) => (index + 1) % house.images.length);
                }}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
