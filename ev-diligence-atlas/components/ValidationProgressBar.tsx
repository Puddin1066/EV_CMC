import { data } from "@/lib/data";

export function ValidationProgressBar() {
  const total = data.claims.length;
  const documented = data.claims.filter((c) => c.expert_validation_status === "documented").length;
  const pending = data.claims.filter((c) => c.expert_validation_status === "pending").length;
  const pct = total > 0 ? Math.round((documented / total) * 100) : 0;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-slate-700">Expert validation progress</span>
        <span className="text-slate-500">
          {documented}/{total} documented · {pending} pending
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full bg-blue-600 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Citations support hypotheses; expert feedback updates confidence — not endorsement.
      </p>
    </div>
  );
}
