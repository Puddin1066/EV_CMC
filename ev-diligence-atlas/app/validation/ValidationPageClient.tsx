"use client";

import Link from "next/link";
import { EvidenceCard } from "@/components/EvidenceCard";
import { ClaimConfidenceBadge } from "@/components/ClaimConfidenceBadge";
import { CitationList } from "@/components/CitationBadge";
import { ShareLinkButton } from "@/components/ShareLinkButton";
import { getEvidenceMany } from "@/lib/data";
import { claimReviewUrl, expertsUrl } from "@/lib/shareLinks";
import type { Expert, ValidationClaim } from "@/lib/types";

export function ValidationPageClient({
  claim,
  experts,
}: {
  claim: ValidationClaim;
  experts: Expert[];
}) {
  const evidence = getEvidenceMany(claim.citation_ids);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <ShareLinkButton url={claimReviewUrl(claim.id)} label="Share claim link" />
      </div>
      <p className="text-sm text-slate-700">{claim.claim}</p>
      <div className="flex flex-wrap gap-2">
        <ClaimConfidenceBadge state={claim.confidence_state} />
        <span className="text-xs text-slate-500">
          Expert: {claim.expert_validation_status} · Uncertainty: {claim.uncertainty_level}
        </span>
      </div>
      <p className="text-sm text-slate-600">{claim.why_it_matters}</p>
      <CitationList ids={claim.citation_ids} />
      <h4 className="text-xs font-semibold uppercase text-slate-400">Linked evidence</h4>
      <div className="grid gap-3 md:grid-cols-2">
        {evidence.map((e) => (
          <EvidenceCard key={e.id} evidence={e} />
        ))}
      </div>
      <h4 className="text-xs font-semibold uppercase text-slate-400">Mapped experts</h4>
      <ul className="text-sm text-slate-700">
        {experts.map((e) => (
          <li key={e.id} className="flex flex-wrap items-center gap-2">
            <Link href={`/experts?expert=${e.id}`} className="text-blue-700 hover:underline">
              {e.name}
            </Link>
            — {e.affiliation}
            <ShareLinkButton url={expertsUrl(e.id)} label="Share" />
          </li>
        ))}
      </ul>
    </div>
  );
}
