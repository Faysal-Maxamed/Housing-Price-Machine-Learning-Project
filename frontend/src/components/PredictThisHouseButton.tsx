"use client";

import { useRouter } from "next/navigation";
import type { HousingFormValues } from "@/lib/types";

export function PredictThisHouseButton({
  houseId,
  features,
}: {
  houseId: string;
  features: HousingFormValues;
}) {
  const router = useRouter();

  function onClick() {
    try {
      window.sessionStorage.setItem("horyaal-prefill", JSON.stringify(features));
      window.sessionStorage.setItem("horyaal-house", houseId);
    } catch {
      /* ignore quota / private mode */
    }
    router.push(`/predict?house=${encodeURIComponent(houseId)}`);
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white"
    >
      Predict this house
    </button>
  );
}
