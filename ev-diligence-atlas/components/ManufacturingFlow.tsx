"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CitationList } from "./CitationBadge";
import { loadChecklist } from "@/lib/checklistStorage";
import {
  getStepGaps,
  hasChecklistProfile,
  manufacturingStepStatus,
  stepBorderClass,
  type StepStatus,
} from "@/lib/checklistStepMap";
import type { ChecklistAnswers } from "@/lib/scoring";
import type { ManufacturingStep } from "@/lib/types";

function statusLabel(status: StepStatus): string | null {
  switch (status) {
    case "pass":
      return "Pass";
    case "warn":
      return "Gap";
    case "fail":
      return "Fail";
    default:
      return null;
  }
}

function statusBadgeClass(status: StepStatus): string {
  switch (status) {
    case "pass":
      return "bg-emerald-100 text-emerald-800";
    case "warn":
      return "bg-amber-100 text-amber-900";
    case "fail":
      return "bg-red-100 text-red-800";
    default:
      return "";
  }
}

export function ManufacturingFlow({
  steps,
  initialStep,
}: {
  steps: ManufacturingStep[];
  initialStep?: string;
}) {
  const sorted = [...steps].sort((a, b) => a.order - b.order);
  const validInitial =
    initialStep && sorted.some((s) => s.id === initialStep)
      ? initialStep
      : sorted[0]?.id ?? "";
  const [active, setActive] = useState(validInitial);
  const [answers, setAnswers] = useState<ChecklistAnswers>({});

  useEffect(() => {
    const stored = loadChecklist();
    if (stored?.answers) setAnswers(stored.answers);
  }, []);

  useEffect(() => {
    if (initialStep && sorted.some((s) => s.id === initialStep)) {
      setActive(initialStep);
    }
  }, [initialStep, sorted]);

  const current = sorted.find((s) => s.id === active) ?? sorted[0];
  const showOverlay = hasChecklistProfile(answers);
  const gaps = current ? getStepGaps(current.id, answers) : [];
  const currentStatus = current
    ? manufacturingStepStatus(current.id, answers)
    : "neutral";

  return (
    <div className="space-y-4">
      {showOverlay && (
        <p className="text-sm text-slate-600">
          Step highlights reflect your{" "}
          <Link href="/decision-tool" className="font-medium text-blue-700 hover:underline">
            decision-tool checklist
          </Link>{" "}
          (session). Green = pass, amber = gap, red = fail.
        </p>
      )}
      {!showOverlay && (
        <p className="text-sm text-slate-500">
          Complete the{" "}
          <Link href="/decision-tool" className="text-blue-700 hover:underline">
            investor checklist
          </Link>{" "}
          to highlight manufacturing gaps on this map.
        </p>
      )}
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <nav className="flex flex-col gap-1">
          {sorted.map((step) => {
            const status = showOverlay
              ? manufacturingStepStatus(step.id, answers)
              : "neutral";
            const badge = statusLabel(status);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActive(step.id)}
                className={`rounded-lg px-3 py-2 text-left text-sm transition-colors ${stepBorderClass(status)} ${
                  active === step.id
                    ? "bg-blue-900 text-white"
                    : "bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span>
                    <span className="font-mono text-xs opacity-70">{step.order}.</span>{" "}
                    {step.step}
                  </span>
                  {badge && showOverlay && (
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-medium uppercase ${
                        active === step.id ? "bg-white/20 text-white" : statusBadgeClass(status)
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </nav>
        {current && (
          <div
            className={`rounded-lg border border-slate-200 bg-white p-5 ${stepBorderClass(currentStatus)}`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-slate-900">{current.step}</h3>
              {showOverlay && statusLabel(currentStatus) && (
                <span className={`rounded px-2 py-0.5 text-xs font-medium ${statusBadgeClass(currentStatus)}`}>
                  Checklist: {statusLabel(currentStatus)}
                </span>
              )}
            </div>

            {showOverlay && gaps.length > 0 && (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/60 p-4">
                <h4 className="text-xs font-semibold uppercase text-amber-900">
                  Checklist gaps for this step
                </h4>
                <ul className="mt-2 space-y-2 text-sm text-amber-950">
                  {gaps.map((g) => (
                    <li key={g.checklist_id}>
                      <span className="font-medium">{g.label}:</span> {g.gap_summary}
                      {g.claim_ids.length > 0 && (
                        <span className="mt-1 block">
                          {g.claim_ids.map((cid) => (
                            <Link
                              key={cid}
                              href={`/validation?claim=${cid}`}
                              className="mr-2 text-xs text-blue-800 hover:underline"
                            >
                              {cid}
                            </Link>
                          ))}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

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
    </div>
  );
}
