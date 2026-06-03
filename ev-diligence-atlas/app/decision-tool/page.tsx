import { PageHeader } from "@/components/PageHeader";
import { InvestorChecklist } from "@/components/InvestorChecklist";

export default function DecisionToolPage() {
  return (
    <div>
      <PageHeader
        title="Investor decision tool"
        description="Weighted checklist with scoring breakdown. Answer criteria, then export an IC memo (.md) or follow workflow links to manufacturing, claims, and company comparables."
      />
      <InvestorChecklist />
    </div>
  );
}
