import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { RiskScoreCard } from "@/components/RiskScoreCard";
import { CmcRiskHeatmap } from "@/components/CmcRiskHeatmap";
import { ValidationProgressBar } from "@/components/ValidationProgressBar";
import { CitationList } from "@/components/CitationBadge";
import { data } from "@/lib/data";

export default function DashboardPage() {
  const topRisks = [...data.cmcRisks]
    .sort((a, b) => b.severity - a.severity)
    .slice(0, 5);

  return (
    <div>
      <PageHeader
        title="EV Manufacturing Diligence Atlas"
        description="Extracellular vesicle therapeutics remain scientifically plausible but commercially hard. EV manufacturing is no longer impossible, but it is a CMC-heavy development problem with unclear comparability standards and limited late-stage clinical validation."
        badge="Investor & expert mode"
      />

      <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <strong>Venture conclusion:</strong> A therapeutic EV company is investable only with a
        specific product definition, fit-for-purpose potency assay, scalable closed manufacturing
        process, and an indication where local delivery or immune modulation creates clear advantage
        over cells, proteins, LNPs, viral vectors, or gene therapy.
        <div className="mt-2">
          <CitationList
            ids={["ahn-2022-manufacturing", "willis-2017-potency", "gimona-2017-manufacturing"]}
          />
        </div>
      </div>

      <ValidationProgressBar />

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {data.gates.map((gate) => (
          <div
            key={gate.id}
            className="rounded-lg border border-slate-200 bg-white p-4"
          >
            <h3 className="text-sm font-semibold text-slate-900">{gate.title}</h3>
            <p className="mt-2 text-xs text-slate-600">{gate.description}</p>
            <div className="mt-3">
              <CitationList ids={gate.citation_ids} />
            </div>
            <Link
              href="/manufacturing"
              className="mt-3 inline-block text-xs font-medium text-blue-700 hover:underline"
            >
              View process map →
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <SectionCard title="CMC risk landscape">
          <CmcRiskHeatmap risks={data.cmcRisks} />
        </SectionCard>
        <SectionCard
          title="Top risks"
          action={
            <Link href="/manufacturing" className="text-xs font-medium text-blue-700">
              Full process map →
            </Link>
          }
        >
          <div className="space-y-3">
            {topRisks.map((r) => (
              <RiskScoreCard key={r.id} risk={r} />
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Navigate" className="mt-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/timeline", label: "10-year field evolution", desc: "2015–2026" },
            { href: "/companies", label: "Company lessons", desc: "Codiak, Capricor, Aegle, Evox" },
            { href: "/validation", label: "Claim validation", desc: "Human-in-the-loop" },
            { href: "/evidence", label: "Evidence library", desc: "Linked citations & URLs" },
            { href: "/decision-tool", label: "Investor checklist", desc: "Weighted scoring" },
            { href: "/regulatory", label: "Regulatory matrix", desc: "Use-case practicality" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-slate-100 bg-slate-50 p-4 hover:bg-white"
            >
              <p className="font-medium text-slate-900">{item.label}</p>
              <p className="text-sm text-slate-500">{item.desc}</p>
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
