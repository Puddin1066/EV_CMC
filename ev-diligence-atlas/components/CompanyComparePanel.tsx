"use client";

import Link from "next/link";
import { CitationList } from "./CitationBadge";
import { ShareLinkButton } from "./ShareLinkButton";
import { downloadTextFile } from "@/lib/download";
import { buildCompanyCompareMemo } from "@/lib/exportMemo";
import { companiesCompareUrl } from "@/lib/shareLinks";
import type { Company } from "@/lib/types";

export function CompanyComparePanel({
  companyA,
  companyB,
  onClear,
}: {
  companyA: Company;
  companyB: Company;
  onClear: () => void;
}) {
  const exportCompare = () => {
    const md = buildCompanyCompareMemo(
      {
        name: companyA.name,
        lesson: companyA.lesson,
        product_type: companyA.product_type,
        tags: companyA.failure_or_constraint_tags,
        citation_ids: companyA.citation_ids,
      },
      {
        name: companyB.name,
        lesson: companyB.lesson,
        product_type: companyB.product_type,
        tags: companyB.failure_or_constraint_tags,
        citation_ids: companyB.citation_ids,
      }
    );
    const slug = `${companyA.id}-vs-${companyB.id}`;
    downloadTextFile(`ev-company-compare-${slug}.md`, md);
  };

  return (
    <div className="rounded-lg border-2 border-blue-200 bg-blue-50/40 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-slate-900">
          Compare: {companyA.name} vs {companyB.name}
        </h3>
        <div className="flex flex-wrap gap-2">
          <ShareLinkButton
            url={companiesCompareUrl(companyA.id, companyB.id)}
            label="Share compare"
          />
          <button
            type="button"
            onClick={exportCompare}
            className="rounded bg-blue-900 px-3 py-1 text-sm text-white hover:bg-blue-800"
          >
            Export compare (.md)
          </button>
          <button
            type="button"
            onClick={onClear}
            className="rounded border border-slate-300 px-3 py-1 text-sm text-slate-700 hover:bg-white"
          >
            Clear
          </button>
        </div>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {[companyA, companyB].map((c) => (
          <div key={c.id} className="rounded-lg border border-slate-200 bg-white p-4">
            <h4 className="font-medium text-slate-900">{c.name}</h4>
            <p className="mt-1 text-xs text-slate-500">{c.product_type}</p>
            <p className="mt-2 text-sm text-slate-700">{c.lesson}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {c.failure_or_constraint_tags.map((t) => (
                <span key={t} className="rounded bg-amber-50 px-2 py-0.5 text-xs text-amber-900">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-2">
              <CitationList ids={c.citation_ids} />
            </div>
            {c.linked_claims.map((claimId) => (
              <Link
                key={claimId}
                href={`/validation?claim=${claimId}`}
                className="mt-1 block text-xs text-blue-700 hover:underline"
              >
                Claim: {claimId}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
