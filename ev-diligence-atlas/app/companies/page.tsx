import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { CompaniesWorkflow } from "@/components/CompaniesWorkflow";
import { data } from "@/lib/data";

export default function CompaniesPage() {
  return (
    <div>
      <PageHeader
        title="Company & modality lessons"
        description="Historical case studies illustrate platform risk, regulatory friction, and where local or engineered delivery may still be viable. Filter by tag, compare two companies, and export a compare memo."
      />
      <Suspense
        fallback={
          <p className="text-sm text-slate-500">Loading company workflow…</p>
        }
      >
        <CompaniesWorkflow companies={data.companies} />
      </Suspense>
    </div>
  );
}
