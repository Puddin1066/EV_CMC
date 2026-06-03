import Link from "next/link";
import type { Expert } from "@/lib/types";

const STATUS_LABELS: Record<string, string> = {
  not_contacted: "Candidate reviewer — not contacted",
  outreach_sent: "Outreach sent",
  responded: "Responded (see feedback log)",
};

export function ExpertCard({ expert }: { expert: Expert }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-900">{expert.name}</h3>
          <p className="text-sm text-slate-500">{expert.affiliation}</p>
        </div>
        <span className="shrink-0 rounded bg-amber-50 px-2 py-0.5 text-xs text-amber-900">
          {STATUS_LABELS[expert.status] ?? expert.status}
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-600">{expert.relevance}</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {expert.category.map((c) => (
          <span key={c} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
            {c}
          </span>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">{expert.conflict_note}</p>
      <div className="mt-3">
        <p className="text-xs font-semibold uppercase text-slate-400">Validation targets</p>
        <div className="mt-1 flex flex-wrap gap-2">
          {expert.validation_targets.map((t) => (
            <Link key={t} href={`/validation?claim=${t}`} className="text-xs text-blue-700 hover:underline">
              {t}
            </Link>
          ))}
        </div>
      </div>
      <ul className="mt-3 list-inside list-disc text-xs text-slate-600">
        {expert.suggested_questions.map((q) => (
          <li key={q}>{q}</li>
        ))}
      </ul>
    </article>
  );
}
