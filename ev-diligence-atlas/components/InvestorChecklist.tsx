"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { data } from "@/lib/data";
import { scoreChecklist, type ChecklistAnswers } from "@/lib/scoring";
import {
  loadChecklist,
  saveChecklist,
  saveChecklistMeta,
  clearChecklist,
} from "@/lib/checklistStorage";
import { buildIcMemo } from "@/lib/exportMemo";
import { downloadTextFile } from "@/lib/download";
import { SITE_URL } from "@/lib/site";
import { CitationList } from "./CitationBadge";

const OPTIONS = ["yes", "partial", "no", "unknown"] as const;

export function InvestorChecklist() {
  const [answers, setAnswers] = useState<ChecklistAnswers>({});
  const [companyLabel, setCompanyLabel] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = loadChecklist();
    if (stored) {
      setAnswers(stored.answers);
      if (stored.companyLabel) setCompanyLabel(stored.companyLabel);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveChecklist(answers, { companyLabel: companyLabel || undefined });
  }, [answers, companyLabel, hydrated]);

  const result = useMemo(
    () => scoreChecklist(data.checklist, answers),
    [answers]
  );

  const hasAnswers = Object.keys(answers).length > 0;

  const exportMemo = () => {
    const md = buildIcMemo({
      result,
      answers,
      companyLabel,
      siteUrl: SITE_URL,
    });
    const slug = companyLabel.trim()
      ? companyLabel.trim().replace(/\s+/g, "-").toLowerCase().slice(0, 40)
      : "profile";
    downloadTextFile(`ev-diligence-ic-memo-${slug}.md`, md);
  };

  const firstGapStep = data.checklistStepMap.find((m) => {
    const a = answers[m.checklist_id];
    return a === "no" || a === "partial" || a === "unknown";
  })?.manufacturing_step_ids[0];

  const exportToolbar = (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <button
        type="button"
        onClick={exportMemo}
        disabled={!hasAnswers}
        className="rounded bg-blue-900 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
      >
        Export IC memo (.md)
      </button>
      {!hasAnswers && (
        <p className="text-sm text-slate-600">
          Select <span className="font-medium">yes / partial / no / unknown</span> on at least one
          criterion below to enable export.
        </p>
      )}
      {hasAnswers && (
        <p className="text-sm text-slate-600">
          Memo includes score, deal-breakers, and diligence links.
          {hydrated && (
            <>
              {" "}
              <button
                type="button"
                onClick={() => {
                  clearChecklist();
                  setAnswers({});
                  setCompanyLabel("");
                }}
                className="font-medium text-blue-700 hover:underline"
              >
                Reset checklist
              </button>
            </>
          )}
        </p>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="rounded-lg border-2 border-blue-200 bg-blue-50/40 p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-blue-900">
          Export & workflow
        </h2>
        <div className="mt-3">{exportToolbar}</div>
        {hasAnswers && (
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <li>
              <Link href="/manufacturing" className="font-medium text-blue-700 hover:underline">
                Manufacturing map
              </Link>
            </li>
            <li>
              <Link href="/validation" className="font-medium text-blue-700 hover:underline">
                Claims
              </Link>
            </li>
            <li>
              <Link href="/companies" className="font-medium text-blue-700 hover:underline">
                Company lessons
              </Link>
            </li>
          </ul>
        )}
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <label className="text-sm font-medium text-slate-700" htmlFor="company-label">
          Company / deal label (optional, for export)
        </label>
        <input
          id="company-label"
          type="text"
          value={companyLabel}
          onChange={(e) => {
            setCompanyLabel(e.target.value);
            if (hydrated) saveChecklistMeta(e.target.value);
          }}
          placeholder="e.g. Series A — EV therapeutics Co."
          className="mt-2 w-full max-w-md rounded border border-slate-300 px-3 py-2 text-sm"
        />
        {hydrated && hasAnswers && (
          <p className="mt-2 text-xs text-slate-500">Answers saved in this browser session.</p>
        )}
      </div>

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
                <td>
                  {b.weighted.toFixed(1)} / {b.weight}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {hasAnswers && (
          <div className="mt-6 border-t border-blue-200 pt-4">{exportToolbar}</div>
        )}

        {hasAnswers && (
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4">
            <h4 className="text-sm font-semibold text-slate-900">Next in workflow</h4>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <Link
                  href={
                    firstGapStep
                      ? `/manufacturing?step=${firstGapStep}`
                      : "/manufacturing"
                  }
                  className="font-medium text-blue-700 hover:underline"
                >
                  Manufacturing map
                  {firstGapStep ? ` — focus: ${firstGapStep.replace(/_/g, " ")}` : ""}
                </Link>
              </li>
              <li>
                <Link href="/validation" className="font-medium text-blue-700 hover:underline">
                  Validate linked claims
                </Link>
              </li>
              <li>
                <Link href="/companies" className="font-medium text-blue-700 hover:underline">
                  Compare company lessons
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
