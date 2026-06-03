import Link from "next/link";
import { getEvidence } from "@/lib/data";
import { SOURCE_TIER_LABELS, isStale } from "@/lib/citations";
import type { SourceTier } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CitationBadgeProps {
  citationId: string;
  compact?: boolean;
}

export function CitationBadge({ citationId, compact }: CitationBadgeProps) {
  const evidence = getEvidence(citationId);
  if (!evidence) {
    return (
      <span className="inline-flex items-center rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-800">
        Missing citation: {citationId}
      </span>
    );
  }

  const stale = isStale(evidence.last_verified);
  const tier = SOURCE_TIER_LABELS[evidence.source_tier as SourceTier] ?? evidence.source_tier;

  return (
    <Link
      href={evidence.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-700 hover:border-blue-300 hover:text-blue-800",
        stale && "border-amber-300",
        compact && "max-w-[200px] truncate"
      )}
      title={`${evidence.title} (${tier})`}
    >
      <span className="font-medium">{evidence.year}</span>
      <span className="truncate">{evidence.authors[0]?.split(" ")[0] ?? "Ref"}</span>
      {stale && <span className="text-amber-600">⚠</span>}
    </Link>
  );
}

export function CitationList({ ids }: { ids: string[] }) {
  if (ids.length === 0) {
    return (
      <p className="text-xs text-amber-700">No citations linked — do not use in IC without sources.</p>
    );
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {ids.map((id) => (
        <CitationBadge key={id} citationId={id} />
      ))}
    </div>
  );
}
