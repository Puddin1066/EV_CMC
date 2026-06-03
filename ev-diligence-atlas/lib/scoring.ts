import type { ChecklistCriterion } from "./types";

export type ChecklistAnswers = Record<string, "yes" | "partial" | "no" | "unknown">;

const ANSWER_SCORES: Record<string, number> = {
  yes: 1,
  partial: 0.5,
  no: 0,
  unknown: 0.25,
};

export interface ScoreResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  breakdown: {
    id: string;
    label: string;
    weight: number;
    answer: string;
    score: number;
    weighted: number;
    deal_breaker?: boolean;
  }[];
  dealBreakers: string[];
  recommendation: string;
}

export function scoreChecklist(
  criteria: ChecklistCriterion[],
  answers: ChecklistAnswers
): ScoreResult {
  const breakdown = criteria.map((c) => {
    const answer = answers[c.id] ?? "unknown";
    const raw = ANSWER_SCORES[answer] ?? 0;
    const weighted = raw * c.weight;
    return {
      id: c.id,
      label: c.label,
      weight: c.weight,
      answer,
      score: raw,
      weighted,
      deal_breaker: c.deal_breaker,
    };
  });

  const maxScore = criteria.reduce((s, c) => s + c.weight, 0);
  const totalScore = breakdown.reduce((s, b) => s + b.weighted, 0);
  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  const dealBreakers = breakdown
    .filter((b) => b.deal_breaker && (b.answer === "no" || b.answer === "unknown"))
    .map((b) => b.label);

  let recommendation: string;
  if (dealBreakers.length > 0) {
    recommendation =
      "Do not proceed without resolving deal-breaker gaps. Expert validation recommended on CMC and potency claims.";
  } else if (percentage >= 75) {
    recommendation =
      "Proceed to deep technical diligence with focus on comparability, release testing, and indication-specific delivery evidence.";
  } else if (percentage >= 50) {
    recommendation =
      "Conditional interest only. Require mechanism-linked potency data and closed manufacturing evidence before term sheet.";
  } else {
    recommendation =
      "Not venture-ready on current profile. Revisit after defined product, potency assay, and scalable process milestones.";
  }

  return {
    totalScore,
    maxScore,
    percentage,
    breakdown,
    dealBreakers,
    recommendation,
  };
}
