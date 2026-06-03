"use client";

import { SectionCard } from "@/components/SectionCard";
import { ManufacturingFlow } from "@/components/ManufacturingFlow";
import type { ManufacturingStep } from "@/lib/types";

export function ManufacturingPageClient({
  steps,
  initialStep,
}: {
  steps: ManufacturingStep[];
  initialStep?: string;
}) {
  return (
    <SectionCard title="Source cell → release testing">
      <ManufacturingFlow steps={steps} initialStep={initialStep} />
    </SectionCard>
  );
}
