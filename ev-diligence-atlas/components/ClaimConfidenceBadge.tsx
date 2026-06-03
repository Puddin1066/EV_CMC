import type { ConfidenceState } from "@/lib/types";
import { cn } from "@/lib/utils";

const STYLES: Record<ConfidenceState, string> = {
  preliminary: "bg-slate-100 text-slate-700",
  "evidence-backed": "bg-blue-50 text-blue-800",
  "expert-reviewed": "bg-emerald-50 text-emerald-800",
  revised: "bg-violet-50 text-violet-800",
};

export function ClaimConfidenceBadge({ state }: { state: ConfidenceState }) {
  return (
    <span
      className={cn(
        "inline-flex rounded px-2 py-0.5 text-xs font-medium capitalize",
        STYLES[state]
      )}
    >
      {state.replace("-", " ")}
    </span>
  );
}
