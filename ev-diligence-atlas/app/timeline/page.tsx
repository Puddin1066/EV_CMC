import { PageHeader } from "@/components/PageHeader";
import { SectionCard } from "@/components/SectionCard";
import { CitationList } from "@/components/CitationBadge";
import { data } from "@/lib/data";

export default function TimelinePage() {
  const sorted = [...data.timeline].sort((a, b) => a.year_start - b.year_start);

  return (
    <div>
      <PageHeader
        title="Field evolution (2015–2026)"
        description="Scrub through eras of EV therapeutic manufacturing hype, regulatory scrutiny, platform setbacks, and selective biologics-focused opportunity."
      />

      <div className="relative space-y-0">
        {sorted.map((event, i) => (
          <div key={event.id} className="grid gap-4 pb-10 lg:grid-cols-[120px_1fr]">
            <div className="flex lg:flex-col lg:items-end">
              <span className="text-lg font-semibold text-slate-900">{event.era}</span>
              {event.hype_risk_level === "high" && (
                <span className="mt-1 rounded bg-red-100 px-2 py-0.5 text-xs text-red-800">
                  High hype risk
                </span>
              )}
            </div>
            <SectionCard title="Three-lane view">
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <h4 className="text-xs font-semibold uppercase text-slate-400">Field state</h4>
                  <p className="mt-1 text-sm text-slate-700">{event.field_state}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase text-slate-400">Manufacturing</h4>
                  <p className="mt-1 text-sm text-slate-700">{event.manufacturing_reality}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase text-slate-400">Venture read</h4>
                  <p className="mt-1 text-sm font-medium text-slate-800">{event.venture_interpretation}</p>
                </div>
              </div>
              <div className="mt-4">
                <CitationList ids={event.citation_ids} />
              </div>
              {i < sorted.length - 1 && (
                <div className="absolute left-[60px] hidden h-full w-px bg-slate-200 lg:block" />
              )}
            </SectionCard>
          </div>
        ))}
      </div>
    </div>
  );
}
