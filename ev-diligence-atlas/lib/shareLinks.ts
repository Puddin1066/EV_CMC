import { SITE_URL } from "./site";

export function claimReviewUrl(claimId: string): string {
  return `${SITE_URL}/validation?claim=${encodeURIComponent(claimId)}`;
}

export function manufacturingStepUrl(stepId: string): string {
  return `${SITE_URL}/manufacturing?step=${encodeURIComponent(stepId)}`;
}

export function companiesCompareUrl(id1: string, id2: string): string {
  return `${SITE_URL}/companies?compare=${encodeURIComponent(id1)},${encodeURIComponent(id2)}`;
}

export function expertsUrl(expertId?: string): string {
  if (expertId) {
    return `${SITE_URL}/experts?expert=${encodeURIComponent(expertId)}`;
  }
  return `${SITE_URL}/experts`;
}

export function decisionToolUrl(): string {
  return `${SITE_URL}/decision-tool`;
}

export function companiesUrl(): string {
  return `${SITE_URL}/companies`;
}
