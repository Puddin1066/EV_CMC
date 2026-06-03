"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ExpertCard } from "@/components/ExpertCard";
import { ExpertFilterBar } from "@/components/ExpertFilterBar";
import { ReviewRequestGenerator } from "@/components/ReviewRequestGenerator";
import { filterExpertsByCategory } from "@/lib/filters";
import type { Expert } from "@/lib/types";

export function ExpertsPageClient({
  experts,
  categories,
}: {
  experts: Expert[];
  categories: string[];
}) {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<string | null>(null);
  const [activeExpert, setActiveExpert] = useState<string | null>(experts[0]?.id ?? null);

  const uniqueCategories = useMemo(() => [...new Set(categories)].sort(), [categories]);
  const filtered = filterExpertsByCategory(experts, selected);
  const expert = experts.find((e) => e.id === activeExpert);

  useEffect(() => {
    const id = searchParams.get("expert");
    if (id && experts.some((e) => e.id === id)) {
      setActiveExpert(id);
    }
  }, [searchParams, experts]);

  return (
    <div className="space-y-6">
      <ExpertFilterBar
        categories={uniqueCategories}
        selected={selected}
        onSelect={setSelected}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          {filtered.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setActiveExpert(e.id)}
              className={`w-full text-left ${activeExpert === e.id ? "ring-2 ring-blue-500 rounded-lg" : ""}`}
            >
              <ExpertCard expert={e} />
            </button>
          ))}
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase text-slate-500">
            Review request generator
          </h3>
          {expert ? <ReviewRequestGenerator expert={expert} /> : null}
        </div>
      </div>
    </div>
  );
}
