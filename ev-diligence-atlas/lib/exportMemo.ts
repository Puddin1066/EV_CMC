import { data, getEvidenceMany } from "./data";
import type { ScoreResult, ChecklistAnswers } from "./scoring";
import {
  claimReviewUrl,
  companiesUrl,
  decisionToolUrl,
  manufacturingStepUrl,
} from "./shareLinks";
import { getStepGaps } from "./checklistStepMap";

export function buildIcMemo(params: {
  result: ScoreResult;
  answers: ChecklistAnswers;
  companyLabel?: string;
  siteUrl: string;
}): string {
  const { result, answers, companyLabel, siteUrl } = params;
  const date = new Date().toISOString().slice(0, 10);
  const label = companyLabel?.trim() || "Unnamed profile";

  const citationIds = [
    ...new Set(data.checklist.flatMap((c) => c.citation_ids)),
  ];
  const evidence = getEvidenceMany(citationIds);

  const dealBreakersSection =
    result.dealBreakers.length > 0
      ? result.dealBreakers.map((d) => `- ${d}`).join("\n")
      : "- None identified on current answers";

  const criteriaTable = result.breakdown
    .map(
      (b) =>
        `| ${b.label} | ${b.answer} | ${b.weighted.toFixed(1)} / ${b.weight} | ${b.deal_breaker ? "Yes" : "No"} |`
    )
    .join("\n");

  const refs = evidence
    .map((e, i) => `${i + 1}. [${e.title}](${e.url}) (${e.year}, ${e.source_tier})`)
    .join("\n");

  const nextSteps: string[] = [];
  const releaseGap = getStepGaps("release_testing", answers, data.checklistStepMap);
  if (releaseGap.length > 0) {
    nextSteps.push(
      `**Manufacturing — release testing:** ${manufacturingStepUrl("release_testing")}`
    );
  } else {
    nextSteps.push(`**Manufacturing map:** ${siteUrl}/manufacturing`);
  }

  const failedClaims = [
    ...new Set(
      data.checklistStepMap
        .filter((m) => {
          const a = answers[m.checklist_id];
          return a === "no" || a === "unknown" || a === "partial";
        })
        .flatMap((m) => m.claim_ids)
    ),
  ];
  if (failedClaims.length > 0) {
    failedClaims.slice(0, 3).forEach((cid) => {
      nextSteps.push(`**Validate claim:** [${cid}](${claimReviewUrl(cid)})`);
    });
  } else {
    nextSteps.push(`**Claims:** ${siteUrl}/validation`);
  }
  nextSteps.push(`**Company comparables:** ${companiesUrl()}`);

  return `# EV Manufacturing Diligence — IC Snapshot

**Company / deal:** ${label}  
**Generated:** ${date}  
**Atlas:** ${siteUrl}

## Venture readiness score: ${result.percentage}%

${result.recommendation}

## Deal breakers

${dealBreakersSection}

## Criteria

| Criterion | Answer | Weighted | Deal breaker |
| --- | --- | --- | --- |
${criteriaTable}

## Recommended diligence next steps

${nextSteps.join("\n")}

## References (criteria citations)

${refs}

---

*Citations support diligence hypotheses; not investment advice. Expert review pending where noted. Regenerate from ${decisionToolUrl()}.*
`;
}

export function buildCompanyCompareMemo(
  companyA: { name: string; lesson: string; product_type: string; tags: string[]; citation_ids: string[] },
  companyB: { name: string; lesson: string; product_type: string; tags: string[]; citation_ids: string[] }
): string {
  const date = new Date().toISOString().slice(0, 10);
  const refs = getEvidenceMany([
    ...new Set([...companyA.citation_ids, ...companyB.citation_ids]),
  ]);
  const refBlock = refs
    .map((e, i) => `${i + 1}. [${e.title}](${e.url})`)
    .join("\n");

  return `# EV Company Compare — ${companyA.name} vs ${companyB.name}

**Generated:** ${date}

## ${companyA.name}
- **Product:** ${companyA.product_type}
- **Tags:** ${companyA.tags.join(", ")}
- **Lesson:** ${companyA.lesson}

## ${companyB.name}
- **Product:** ${companyB.product_type}
- **Tags:** ${companyB.tags.join(", ")}
- **Lesson:** ${companyB.lesson}

## References

${refBlock}
`;
}
