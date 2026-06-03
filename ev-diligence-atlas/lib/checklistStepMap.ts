import type { ChecklistAnswers } from "./scoring";
import type { ChecklistStepMap } from "./types";
import { data } from "./data";

export type StepStatus = "pass" | "warn" | "fail" | "neutral";

const STATUS_RANK: Record<StepStatus, number> = {
  neutral: 0,
  pass: 1,
  warn: 2,
  fail: 3,
};

/** yes → pass; partial → warn; no → fail; unknown → warn */
export function criterionStatus(
  checklistId: string,
  answers: ChecklistAnswers
): StepStatus {
  const answer = answers[checklistId];
  if (!answer) return "neutral";
  switch (answer) {
    case "yes":
      return "pass";
    case "partial":
      return "warn";
    case "no":
      return "fail";
    case "unknown":
      return "warn";
    default:
      return "neutral";
  }
}

export function manufacturingStepStatus(
  stepId: string,
  answers: ChecklistAnswers,
  map: ChecklistStepMap[] = data.checklistStepMap
): StepStatus {
  const entries = map.filter((m) => m.manufacturing_step_ids.includes(stepId));
  if (entries.length === 0) return "neutral";

  let worst: StepStatus = "neutral";
  for (const entry of entries) {
    const s = criterionStatus(entry.checklist_id, answers);
    if (STATUS_RANK[s] > STATUS_RANK[worst]) worst = s;
  }
  return worst;
}

export interface StepGap {
  checklist_id: string;
  label: string;
  gap_summary: string;
  claim_ids: string[];
  status: StepStatus;
}

export function getStepGaps(
  stepId: string,
  answers: ChecklistAnswers,
  map: ChecklistStepMap[] = data.checklistStepMap
): StepGap[] {
  const entries = map.filter((m) => m.manufacturing_step_ids.includes(stepId));
  return entries
    .map((entry) => {
      const criterion = data.checklist.find((c) => c.id === entry.checklist_id);
      const status = criterionStatus(entry.checklist_id, answers);
      return {
        checklist_id: entry.checklist_id,
        label: criterion?.label ?? entry.checklist_id,
        gap_summary: entry.gap_summary,
        claim_ids: entry.claim_ids,
        status,
      };
    })
    .filter((g) => g.status === "warn" || g.status === "fail");
}

export function hasChecklistProfile(answers: ChecklistAnswers): boolean {
  return Object.keys(answers).length > 0;
}

export function stepBorderClass(status: StepStatus): string {
  switch (status) {
    case "pass":
      return "border-l-4 border-l-emerald-500";
    case "warn":
      return "border-l-4 border-l-amber-500";
    case "fail":
      return "border-l-4 border-l-red-500";
    default:
      return "";
  }
}
