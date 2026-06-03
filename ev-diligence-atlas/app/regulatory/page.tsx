import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { CitationList } from "@/components/CitationBadge";
import { data } from "@/lib/data";

export default function RegulatoryPage() {
  return (
    <div>
      <PageHeader
        title="Regulatory & commercial reality"
        description="Therapeutic EV products should be assumed to require IND-enabled development and GMP manufacturing. Cash-pay exosome clinics are not a credible venture pathway."
      />

      <SectionCard title="FDA posture (no approved exosome products)">
        <p className="text-sm text-slate-700">
          Exosomes intended to treat disease are regulated as drugs and biological products requiring
          premarket approval. There are currently no FDA-approved exosome products.
        </p>
        <div className="mt-3">
          <CitationList
            ids={[
              "fda-exosome-notification-2019",
              "fda-consumer-exosomes",
              "fda-exosome-alert-2019",
            ]}
          />
        </div>
      </SectionCard>

      <SectionCard title="Use-case practicality matrix" className="mt-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Use case</th>
                <th className="px-4 py-3">Practicality</th>
                <th className="px-4 py-3">Rationale</th>
                <th className="px-4 py-3">Sources</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.useCases.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-medium">{u.use_case}</td>
                  <td className="px-4 py-3">{u.practicality}</td>
                  <td className="px-4 py-3 text-slate-600">{u.rationale}</td>
                  <td className="px-4 py-3">
                    <CitationList ids={u.citation_ids} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="ISEV regulatory resources" className="mt-6">
        <CitationList ids={["isev-clinical-trials-2015", "isev-regulatory-task-force", "isev-tra-2025"]} />
      </SectionCard>
    </div>
  );
}
