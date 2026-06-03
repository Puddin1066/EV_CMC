import { ValidationPageClient } from "./ValidationPageClient";
import { PageHeader } from "@/components/PageHeader";
import { ClaimValidationTable } from "@/components/ClaimValidationTable";
import { ExpertFeedbackLog } from "@/components/ExpertFeedbackLog";
import { RevisionHistoryPanel } from "@/components/RevisionHistoryPanel";
import { SectionCard } from "@/components/SectionCard";
import { data, getExpertsForClaim } from "@/lib/data";

export default function ValidationPage({
  searchParams,
}: {
  searchParams: Promise<{ claim?: string }>;
}) {
  return (
    <ValidationPageWrapper searchParams={searchParams} />
  );
}

async function ValidationPageWrapper({
  searchParams,
}: {
  searchParams: Promise<{ claim?: string }>;
}) {
  const params = await searchParams;
  const claimId = params.claim;
  const claim = claimId ? data.claims.find((c) => c.id === claimId) : null;
  const experts = claimId ? getExpertsForClaim(claimId) : [];

  return (
    <div>
      <PageHeader
        title="Claim validation layer"
        description="Map claims to evidence strength, expert review status, uncertainty, and revision history. Confidence states: preliminary → evidence-backed → expert-reviewed → revised."
      />

      <ClaimValidationTable claims={data.claims} />

      {claim && (
        <SectionCard title={`Claim detail: ${claim.id}`} className="mt-8">
          <ValidationPageClient claim={claim} experts={experts} />
        </SectionCard>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <SectionCard title="Expert feedback log">
          <ExpertFeedbackLog />
        </SectionCard>
        <SectionCard title="Revision history">
          <RevisionHistoryPanel />
        </SectionCard>
      </div>
    </div>
  );
}
