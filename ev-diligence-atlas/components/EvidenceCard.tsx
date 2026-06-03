import Link from "next/link";
import type { Evidence } from "@/lib/types";
import { formatCitation, SOURCE_TIER_LABELS } from "@/lib/citations";
import type { SourceTier } from "@/lib/types";

export function EvidenceCard({ evidence }: { evidence: Evidence }) {
  const tier = SOURCE_TIER_LABELS[evidence.source_tier as SourceTier];

  return (
    <article className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span className="rounded bg-white px-2 py-0.5 font-medium">{tier}</span>
        <span>{evidence.year}</span>
        {evidence.doi && <span className="font-mono">doi:{evidence.doi}</span>}
      </div>
      <h3 className="mt-2 text-sm font-semibold text-slate-900">{evidence.title}</h3>
      <p className="mt-1 text-xs text-slate-600">{formatCitation(evidence)}</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">{evidence.excerpt}</p>
      <Link
        href={evidence.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm font-medium text-blue-700 hover:underline"
      >
        Open source →
      </Link>
      {evidence.supports_claims.length > 0 && (
        <p className="mt-2 text-xs text-slate-500">
          Supports claims: {evidence.supports_claims.join(", ")}
        </p>
      )}
    </article>
  );
}
