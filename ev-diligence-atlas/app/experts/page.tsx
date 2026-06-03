import { Suspense } from "react";
import { ExpertsPageClient } from "./ExpertsPageClient";
import { PageHeader } from "@/components/PageHeader";
import { data } from "@/lib/data";

export default function ExpertsPage() {
  return (
    <div>
      <PageHeader
        title="Expert validation network"
        description="Curated candidate reviewers — not endorsers. Route claims for correction, not approval. All outreach asks where the report is wrong or overconfident."
        badge="Candidate reviewers only"
      />
      <Suspense fallback={<p className="text-sm text-slate-500">Loading experts…</p>}>
        <ExpertsPageClient
          experts={data.experts}
          categories={data.experts.flatMap((e) => e.category)}
        />
      </Suspense>
    </div>
  );
}
