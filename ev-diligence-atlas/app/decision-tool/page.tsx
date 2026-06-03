import { PageHeader } from "@/components/PageHeader";
import { InvestorChecklist } from "@/components/InvestorChecklist";

export default function DecisionToolPage() {
  return (
    <div>
      <PageHeader
        title="Investor decision tool"
        description="Weighted diligence checklist with transparent scoring breakdown. Deal-breaker criteria override percentage scores."
      />
      <InvestorChecklist />
    </div>
  );
}
