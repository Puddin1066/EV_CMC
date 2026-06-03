"use client";

import { useState } from "react";
import { CitationList } from "./CitationBadge";
import type { ManufacturingStep } from "@/lib/types";

export function ManufacturingFlow({ steps }: { steps: ManufacturingStep[] }) {
  const sorted = [...steps].sort((a, b) => a.order - b.order);
  const [active, setActive] = useState(sorted[0]?.id ?? "");

  const current = sorted.find((s) => s.id === active) ?? sorted[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <nav className="flex flex-col gap-1">
        {sorted.map((step) => (
          <button
            key={step.id}
            type="button"
            onClick={() => setActive(step.id)}
            className={`rounded-lg px-3 py-2 text-left text-sm transition-colors ${
              active === step.id
                ? "bg-blue-900 text-white"
                : "bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span className="font-mono text-xs opacity-70">{step.order}.</span> {step.step}
          </button>
        ))}
      </nav>
      {current && (
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h3 className="text-lg font-semibold text-slate-900">{current.step}</h3>
          <div className="mt-4">
            <h4 className="text-xs font-semibold uppercase text-slate-500">Diligence questions</h4>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-700">
              {current.diligence_questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
          <div className="mt-4">
            <h4 className="text-xs font-semibold uppercase text-slate-500">Typical failure modes</h4>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
              {current.typical_failure_modes.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div className="mt-4">
            <h4 className="text-xs font-semibold uppercase text-slate-500">Expert categories</h4>
            <p className="mt-1 text-sm text-slate-600">{current.expert_categories.join(" · ")}</p>
          </div>
          <div className="mt-4">
            <h4 className="text-xs font-semibold uppercase text-slate-500">Sources</h4>
            <div className="mt-2">
              <CitationList ids={current.citation_ids} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
