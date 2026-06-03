import { PageHeader } from "@/components/PageHeader";
import { ManufacturingPageClient } from "@/components/ManufacturingPageClient";
import { data } from "@/lib/data";

export default async function ManufacturingPage({
  searchParams,
}: {
  searchParams: Promise<{ step?: string }>;
}) {
  const params = await searchParams;
  const initialStep = params.step;

  return (
    <div>
      <PageHeader
        title="Manufacturing process map"
        description="Click each step from cell bank through release testing. Every diligence question and failure mode is backed by linked citations."
      />
      <ManufacturingPageClient steps={data.manufacturing} initialStep={initialStep} />
    </div>
  );
}
