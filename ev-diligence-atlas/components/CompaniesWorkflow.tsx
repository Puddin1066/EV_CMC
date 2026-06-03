"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CompanyCaseCard } from "./CompanyCaseCard";
import { CompanyComparePanel } from "./CompanyComparePanel";
import type { Company } from "@/lib/types";

export function CompaniesWorkflow({ companies }: { companies: Company[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    companies.forEach((c) =>
      c.failure_or_constraint_tags.forEach((t) => tags.add(t))
    );
    return [...tags].sort();
  }, [companies]);

  const syncUrl = useCallback(
    (ids: string[]) => {
      const params = new URLSearchParams(searchParams.toString());
      if (ids.length === 2) {
        params.set("compare", ids.join(","));
      } else {
        params.delete("compare");
      }
      const q = params.toString();
      router.replace(q ? `/companies?${q}` : "/companies", { scroll: false });
    },
    [router, searchParams]
  );

  useEffect(() => {
    const raw = searchParams.get("compare");
    if (!raw) return;
    const ids = raw.split(",").filter((id) => companies.some((c) => c.id === id));
    if (ids.length >= 2) {
      setCompareIds(ids.slice(0, 2));
    }
  }, [searchParams, companies]);

  const filtered = useMemo(() => {
    if (!tagFilter) return companies;
    return companies.filter((c) =>
      c.failure_or_constraint_tags.includes(tagFilter)
    );
  }, [companies, tagFilter]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((x) => x !== id);
        syncUrl(next);
        return next;
      }
      if (prev.length >= 2) {
        const next = [prev[1], id];
        syncUrl(next);
        return next;
      }
      const next = [...prev, id];
      syncUrl(next);
      return next;
    });
  };

  const companyA = companies.find((c) => c.id === compareIds[0]);
  const companyB = companies.find((c) => c.id === compareIds[1]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase text-slate-500">Filter by tag</span>
        <button
          type="button"
          onClick={() => setTagFilter(null)}
          className={`rounded px-2 py-1 text-xs ${
            tagFilter === null ? "bg-blue-900 text-white" : "bg-slate-100 text-slate-700"
          }`}
        >
          All
        </button>
        {allTags.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTagFilter(t)}
            className={`rounded px-2 py-1 text-xs ${
              tagFilter === t ? "bg-blue-900 text-white" : "bg-slate-100 text-slate-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {compareIds.length > 0 && (
        <p className="text-sm text-slate-600">
          Select two companies to compare ({compareIds.length}/2 selected).
        </p>
      )}

      {companyA && companyB && (
        <CompanyComparePanel
          companyA={companyA}
          companyB={companyB}
          onClear={() => {
            setCompareIds([]);
            syncUrl([]);
          }}
        />
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((c) => (
          <CompanyCaseCard
            key={c.id}
            company={c}
            compareSelected={compareIds.includes(c.id)}
            onToggleCompare={() => toggleCompare(c.id)}
          />
        ))}
      </div>
    </div>
  );
}
