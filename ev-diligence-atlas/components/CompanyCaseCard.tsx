import Link from "next/link";
import { CitationList } from "./CitationBadge";
import type { Company } from "@/lib/types";

export function CompanyCaseCard({
  company,
  compareSelected,
  onToggleCompare,
}: {
  company: Company;
  compareSelected?: boolean;
  onToggleCompare?: () => void;
}) {
  return (
    <article
      className={`rounded-lg border bg-white p-5 ${
        compareSelected ? "border-blue-500 ring-2 ring-blue-200" : "border-slate-200"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-semibold text-slate-900">{company.name}</h3>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{company.era}</span>
        </div>
        {onToggleCompare && (
          <button
            type="button"
            onClick={onToggleCompare}
            className={`rounded px-2 py-1 text-xs font-medium ${
              compareSelected
                ? "bg-blue-900 text-white"
                : "border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {compareSelected ? "In compare" : "Compare"}
          </button>
        )}
      </div>
      <p className="mt-1 text-sm text-slate-500">{company.story_arc}</p>
      <p className="mt-1 text-xs font-medium text-slate-400">{company.product_type}</p>
      <p className="mt-4 text-sm leading-relaxed text-slate-700">{company.lesson}</p>
      <div className="mt-3 flex flex-wrap gap-1">
        {company.failure_or_constraint_tags.map((t) => (
          <span key={t} className="rounded bg-amber-50 px-2 py-0.5 text-xs text-amber-900">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-4">
        <CitationList ids={company.citation_ids} />
      </div>
      {company.linked_claims.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {company.linked_claims.map((c) => (
            <Link
              key={c}
              href={`/validation?claim=${c}`}
              className="text-xs font-medium text-blue-700 hover:underline"
            >
              Claim: {c}
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}
