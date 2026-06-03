import { data } from "@/lib/data";

export function RevisionHistoryPanel() {
  if (data.revisions.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        No revisions yet. Revisions will appear after expert feedback updates claim text.
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {data.revisions.map((r) => (
        <li key={r.id} className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">
            {r.date} · {r.claim_id} · {r.trigger}
          </p>
          <p className="mt-2 text-sm line-through text-slate-400">{r.previous_text}</p>
          <p className="mt-1 text-sm text-slate-800">{r.revised_text}</p>
        </li>
      ))}
    </ul>
  );
}
