import type { ChecklistAnswers } from "./scoring";

const STORAGE_KEY = "ev-diligence-checklist-v1";
const SCHEMA_VERSION = 1;

export interface StoredChecklist {
  version: number;
  answers: ChecklistAnswers;
  savedAt: string;
  companyLabel?: string;
}

export function loadChecklist(): StoredChecklist | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredChecklist;
    if (parsed.version !== SCHEMA_VERSION || !parsed.answers) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveChecklist(
  answers: ChecklistAnswers,
  meta?: { companyLabel?: string }
): void {
  if (typeof window === "undefined") return;
  const existing = loadChecklist();
  const payload: StoredChecklist = {
    version: SCHEMA_VERSION,
    answers,
    savedAt: new Date().toISOString(),
    companyLabel: meta?.companyLabel ?? existing?.companyLabel,
  };
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function saveChecklistMeta(companyLabel: string): void {
  const stored = loadChecklist();
  if (!stored) return;
  saveChecklist(stored.answers, { companyLabel });
}

export function clearChecklist(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(STORAGE_KEY);
}
