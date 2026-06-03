import { PageHeader } from "@/components/PageHeader";
import { CompanyCaseCard } from "@/components/CompanyCaseCard";
import { data } from "@/lib/data";

export default function CompaniesPage() {
  return (
    <div>
      <PageHeader
        title="Company & modality lessons"
        description="Historical case studies illustrate platform risk, regulatory friction, and where local or engineered delivery may still be viable."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {data.companies.map((c) => (
          <CompanyCaseCard key={c.id} company={c} />
        ))}
      </div>
    </div>
  );
}
