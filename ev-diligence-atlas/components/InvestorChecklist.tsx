"use client";

import { useState, useMemo } from "react";
import { data } from "@/lib/data";
import { scoreChecklist, type ChecklistAnswers } from "@/lib/scoring";
import { CitationList } from "./CitationBadge";

const OPTIONS = ["yes", "partial", "no", "unknown"] as const;

export function InvestorChecklist() {
  const [answers, setAnswers] = useState<ChecklistAnswers>({});

  const result = useMemo(
    () => scoreChecklist(data.checklist, answers),
    [answers]
  );

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {data.checklist.map((c) => (
          <div key={c.id} className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-medium text-slate-900">
                  {c.label}
                  {c.deal_breaker && (
                    <span className="ml-2 text-xs text-red-600">Deal breaker</span>
                  )}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{c.description}</p>
                <div className="mt-2">
                  <CitationList ids={c.citation_ids} />
                </div>
              </div>
              <span className="text-xs text-slate-400">Weight {c.weight}%</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAnswers((a) => ({ ...a, [c.id]: opt }))}
                  className={`rounded px-3 py-1 text-sm capitalize ${
                    answers[c.id] === opt
                      ? "bg-blue-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border-2 border-blue-200 bg-blue-50/50 p-6">
        <h3 className="text-lg font-semibold text-slate-900">Scoring output</h3>
        <p className="mt-2 text-3xl font-bold text-blue-900">{result.percentage}%</p>
        <p className="mt-2 text-sm text-slate-700">{result.recommendation}</p>
        {result.dealBreakers.length > 0 && (
          <ul className="mt-3 list-inside list-disc text-sm text-red-700">
            {result.dealBreakers.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-slate-500">
              <th className="py-1">Criterion</th>
              <th>Answer</th>
              <th>Weighted</th>
            </tr>
          </thead>
          <tbody>
            {result.breakdown.map((b) => (
              <tr key={b.id} className="border-t border-slate-200">
                <td className="py-2">{b.label}</td>
                <td>{b.answer}</td>
                <td>{b.weighted.toFixed(1)} / {b.weight}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
