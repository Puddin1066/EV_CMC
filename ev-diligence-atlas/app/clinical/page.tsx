import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CitationList } from "@/components/CitationBadge";
import { data } from "@/lib/data";

export default function ClinicalPage() {
  return (
    <div>
      <PageHeader
        title="Clinical program tracker"
        description="Representative EV therapeutic trials with registry links. Filter by delivery route and practicality tier when evaluating new deals."
      />

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Program</th>
              <th className="px-4 py-3">Sponsor</th>
              <th className="px-4 py-3">Indication</th>
              <th className="px-4 py-3">Route</th>
              <th className="px-4 py-3">Phase</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Practicality</th>
              <th className="px-4 py-3">Sources</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {data.clinical.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50/50">
                <td className="px-4 py-3 font-medium">{a.program}</td>
                <td className="px-4 py-3">{a.sponsor}</td>
                <td className="px-4 py-3">{a.indication}</td>
                <td className="px-4 py-3">{a.delivery_route}</td>
                <td className="px-4 py-3">{a.phase}</td>
                <td className="px-4 py-3">{a.status}</td>
                <td className="px-4 py-3">{a.practicality_tier}</td>
                <td className="px-4 py-3">
                  {a.nct_id && (
                    <Link
                      href={`https://clinicaltrials.gov/study/${a.nct_id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline"
                    >
                      {a.nct_id}
                    </Link>
                  )}
                  <div className="mt-1">
                    <CitationList ids={a.citation_ids} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
