import Link from "next/link";
import { CitationList } from "./CitationBadge";
import type { CmcRisk } from "@/lib/types";

export function RiskScoreCard({ risk }: { risk: CmcRisk }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-900">{risk.bottleneck}</h3>
        <div className="flex shrink-0 gap-2 text-xs">
          <span className="rounded bg-red-50 px-2 py-0.5 text-red-800">
            Severity {risk.severity}/10
          </span>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
            Tractability {risk.tractability}/10
          </span>
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-600">{risk.practical_implication}</p>
      <div className="mt-3">
        <CitationList ids={risk.citation_ids} />
      </div>
      <Link
        href="/manufacturing"
        className="mt-3 inline-block text-xs font-medium text-blue-700 hover:underline"
      >
        View linked process steps →
      </Link>
    </div>
  );
}
