import { data, getEvidenceMany } from "@/lib/data";
import type { Expert } from "@/lib/types";
import { claimReviewUrl, expertsUrl } from "./shareLinks";

export interface ExpertOutreachPacket {
  subject: string;
  body: string;
  markdown: string;
}

export function buildExpertOutreach(expert: Expert): ExpertOutreachPacket {
  const claims = expert.validation_targets
    .map((id) => data.claims.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => c !== undefined);

  const allCitationIds = [...new Set(claims.flatMap((c) => c.citation_ids))];
  const citations = getEvidenceMany(allCitationIds);
  const lastName = expert.name.split(" ").slice(-1)[0] ?? expert.name;

  const claimLines = claims
    .map(
      (c) =>
        `- ${c.claim}\n  Review: ${claimReviewUrl(c.id)}`
    )
    .join("\n");

  const questionLines = expert.suggested_questions.map((q) => `- ${q}`).join("\n");

  const refLines = citations
    .map((e, i) => `${i + 1}. [${e.title}](${e.url})`)
    .join("\n");

  const subject = `Technical review request (not endorsement) — EV manufacturing diligence`;

  const body = `Dear Dr. ${lastName},

We are preparing a venture diligence atlas on therapeutic EV manufacturing. We are NOT seeking endorsement. We would value correction of where our materials are wrong, incomplete, or overconfident.

Claims for your review:
${claims.map((c) => `• ${c.claim}`).join("\n")}

Suggested questions:
${expert.suggested_questions.map((q) => `• ${q}`).join("\n")}

References:
${citations.map((e) => `• ${e.title} — ${e.url}`).join("\n")}

Expert page: ${expertsUrl(expert.id)}

Conflict note: ${expert.conflict_note}

Thank you.`;

  const markdown = `# Expert review packet — ${expert.name}

**Subject:** ${subject}

${body.replace(/^/gm, "")}

## Claim review links

${claimLines}

## References

${refLines}

---

*Generated from EV Manufacturing Diligence Atlas. Not a request for endorsement.*
`;

  return { subject, body, markdown };
}
