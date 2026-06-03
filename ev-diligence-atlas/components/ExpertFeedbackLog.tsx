import { data } from "@/lib/data";

export function ExpertFeedbackLog() {
  if (data.feedbackLog.length === 0) {
    return <p className="text-sm text-slate-500">No expert feedback logged yet.</p>;
  }

  return (
    <ul className="space-y-3">
      {data.feedbackLog.map((f) => {
        const expert = data.experts.find((e) => e.id === f.expert_id);
        return (
          <li key={f.id} className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap gap-2 text-xs text-slate-500">
              <span>{f.date}</span>
              <span>{expert?.name ?? f.expert_id}</span>
              <span>Claim: {f.claim_id}</span>
              {f.source === "seed_example" && (
                <span className="rounded bg-amber-100 px-2 text-amber-800">Example / mock</span>
              )}
            </div>
            <p className="mt-2 text-sm text-slate-700">{f.summary}</p>
          </li>
        );
      })}
    </ul>
  );
}
