import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { ManufacturingFlow } from "@/components/ManufacturingFlow";
import { data } from "@/lib/data";

export default function ManufacturingPage() {
  return (
    <div>
      <PageHeader
        title="Manufacturing process map"
        description="Click each step from cell bank through release testing. Every diligence question and failure mode is backed by linked citations."
      />
      <SectionCard title="Source cell → release testing">
        <ManufacturingFlow steps={data.manufacturing} />
      </SectionCard>
    </div>
  );
}
