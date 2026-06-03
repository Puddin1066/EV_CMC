import evidenceLibrary from "@/data/evidence_library.json";
import timelineEvents from "@/data/timeline_events.json";
import cmcRisks from "@/data/cmc_risks.json";
import companies from "@/data/companies.json";
import clinicalAssets from "@/data/clinical_assets.json";
import modalityComparison from "@/data/modality_comparison.json";
import experts from "@/data/experts.json";
import validationClaims from "@/data/validation_claims.json";
import claimExpertMap from "@/data/claim_expert_map.json";
import expertFeedbackLog from "@/data/expert_feedback_log.json";
import revisionHistory from "@/data/revision_history.json";
import manufacturingSteps from "@/data/manufacturing_steps.json";
import investabilityGates from "@/data/investability_gates.json";
import checklistCriteria from "@/data/checklist_criteria.json";
import checklistStepMap from "@/data/checklist_step_map.json";
import useCases from "@/data/use_cases.json";
import expertOutreachTemplates from "@/data/expert_outreach_templates.json";
import validationQuestions from "@/data/validation_questions.json";

import type {
  CmcRisk,
  ClinicalAsset,
  Company,
  Evidence,
  Expert,
  ExpertFeedback,
  InvestabilityGate,
  ManufacturingStep,
  ModalityComparison,
  RevisionEntry,
  TimelineEvent,
  UseCase,
  ValidationClaim,
  ClaimExpertMap,
  ChecklistCriterion,
  ChecklistStepMap,
} from "./types";

export const data = {
  evidence: evidenceLibrary as Evidence[],
  timeline: timelineEvents as TimelineEvent[],
  cmcRisks: cmcRisks as CmcRisk[],
  companies: companies as Company[],
  clinical: clinicalAssets as ClinicalAsset[],
  modality: modalityComparison as ModalityComparison[],
  experts: experts as Expert[],
  claims: validationClaims as ValidationClaim[],
  claimExpertMap: claimExpertMap as ClaimExpertMap[],
  feedbackLog: expertFeedbackLog as ExpertFeedback[],
  revisions: revisionHistory as RevisionEntry[],
  manufacturing: manufacturingSteps as ManufacturingStep[],
  gates: investabilityGates as InvestabilityGate[],
  checklist: checklistCriteria as ChecklistCriterion[],
  checklistStepMap: checklistStepMap as ChecklistStepMap[],
  useCases: useCases as UseCase[],
  outreachTemplates: expertOutreachTemplates as Record<string, string>,
  validationQuestions: validationQuestions as Record<string, string[]>,
};

export function getEvidence(id: string): Evidence | undefined {
  return data.evidence.find((e) => e.id === id);
}

export function getEvidenceMany(ids: string[]): Evidence[] {
  return ids.map(getEvidence).filter((e): e is Evidence => e !== undefined);
}

export function getClaim(id: string): ValidationClaim | undefined {
  return data.claims.find((c) => c.id === id);
}

export function getExpertsForClaim(claimId: string): Expert[] {
  const map = data.claimExpertMap.find((m) => m.claim_id === claimId);
  if (!map) return [];
  return map.expert_ids
    .map((id) => data.experts.find((e) => e.id === id))
    .filter((e): e is Expert => e !== undefined);
}
