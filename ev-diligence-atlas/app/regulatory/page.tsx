import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { CitationList } from "@/components/CitationBadge";
import { data, getEvidenceMany } from "@/lib/data";

const ISEV_REGULATORY_IDS = [
  "isev-clinical-trials-2015",
  "isev-regulatory-task-force",
  "isev-tra-2025",
] as const;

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
        <p className="text-sm text-slate-700">
          ISEV guidance complements FDA: how EV trials, potency, and agency engagement are usually
          framed. Not a substitute for IND advice or company-specific regulatory counsel.
        </p>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-slate-700">
          {getEvidenceMany([...ISEV_REGULATORY_IDS]).map((e) => (
            <li key={e.id}>
              <Link
                href={e.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                {e.title} ({e.year})
              </Link>
            </li>
          ))}
        </ul>
      </SectionCard>
    </div>
  );
}
