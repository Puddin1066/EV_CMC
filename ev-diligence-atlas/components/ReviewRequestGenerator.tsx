"use client";

import { useState } from "react";
import { data, getEvidenceMany } from "@/lib/data";
import type { Expert } from "@/lib/types";

export function ReviewRequestGenerator({ expert }: { expert: Expert }) {
  const [copied, setCopied] = useState(false);
  const claims = expert.validation_targets
    .map((id) => data.claims.find((c) => c.id === id))
    .filter(Boolean);
  const allCitationIds = [...new Set(claims.flatMap((c) => c?.citation_ids ?? []))];
  const citations = getEvidenceMany(allCitationIds);

  const text = `Subject: Technical review request (not endorsement) — EV manufacturing diligence

Dear Dr. ${expert.name.split(" ").slice(-1)[0]},

We are preparing a venture diligence atlas on therapeutic EV manufacturing. We are NOT seeking endorsement. We would value correction of where our materials are wrong, incomplete, or overconfident.

Claims for your review:
${claims.map((c) => `• ${c?.claim}`).join("\n")}

Suggested questions:
${expert.suggested_questions.map((q) => `• ${q}`).join("\n")}

References:
${citations.map((e) => `• ${e.title} — ${e.url}`).join("\n")}

Conflict note: ${expert.conflict_note}

Thank you.`;

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <pre className="max-h-48 overflow-auto whitespace-pre-wrap text-xs text-slate-700">{text}</pre>
      <button
        type="button"
        onClick={copy}
        className="mt-3 rounded bg-blue-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-800"
      >
        {copied ? "Copied" : "Copy outreach text"}
      </button>
    </div>
  );
}
