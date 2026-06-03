import Link from "next/link";
import { CitationList } from "./CitationBadge";
import type { Company } from "@/lib/types";

export function CompanyCaseCard({ company }: { company: Company }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold text-slate-900">{company.name}</h3>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{company.era}</span>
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
