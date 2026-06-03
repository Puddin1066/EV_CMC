import type { Evidence, SourceTier } from "./types";

export const SOURCE_TIER_LABELS: Record<SourceTier, string> = {
  regulatory: "Regulatory",
  peer_reviewed: "Peer-reviewed",
  registry: "Clinical registry",
  company_disclosure: "Company disclosure",
  isev_position: "ISEV position",
  secondary_media: "Secondary media",
  preprint: "Preprint",
};

export function formatCitation(evidence: Evidence): string {
  const authors =
    evidence.authors.length > 2
      ? `${evidence.authors[0]} et al.`
      : evidence.authors.join(", ");
  return `${authors} (${evidence.year}). ${evidence.title}`;
}

export function isStale(lastVerified: string, days = 90): boolean {
  const verified = new Date(lastVerified);
  const now = new Date();
  const diff = (now.getTime() - verified.getTime()) / (1000 * 60 * 60 * 24);
  return diff > days;
}
