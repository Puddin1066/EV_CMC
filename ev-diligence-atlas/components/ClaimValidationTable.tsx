import Link from "next/link";
import { CitationList } from "./CitationBadge";
import { ClaimConfidenceBadge } from "./ClaimConfidenceBadge";
import { ShareLinkButton } from "./ShareLinkButton";
import { claimReviewUrl } from "@/lib/shareLinks";
import type { ValidationClaim } from "@/lib/types";

export function ClaimValidationTable({ claims }: { claims: ValidationClaim[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full min-w-[800px] text-left text-sm">
        <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3">Claim</th>
            <th className="px-4 py-3">Evidence</th>
            <th className="px-4 py-3">Expert status</th>
            <th className="px-4 py-3">Uncertainty</th>
            <th className="px-4 py-3">Confidence</th>
            <th className="px-4 py-3">Sources</th>
            <th className="px-4 py-3">Share</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {claims.map((c) => (
            <tr key={c.id} className="hover:bg-slate-50/50">
              <td className="px-4 py-3 align-top">
                <Link href={`/validation?claim=${c.id}`} className="font-medium text-slate-900 hover:text-blue-800">
                  {c.claim}
                </Link>
                <p className="mt-1 text-xs text-slate-500">{c.why_it_matters}</p>
              </td>
              <td className="px-4 py-3 align-top">{c.evidence_strength}</td>
              <td className="px-4 py-3 align-top capitalize">{c.expert_validation_status}</td>
              <td className="px-4 py-3 align-top">{c.uncertainty_level}</td>
              <td className="px-4 py-3 align-top">
                <ClaimConfidenceBadge state={c.confidence_state} />
              </td>
              <td className="px-4 py-3 align-top">
                <CitationList ids={c.citation_ids} />
              </td>
              <td className="px-4 py-3 align-top">
                <ShareLinkButton url={claimReviewUrl(c.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
