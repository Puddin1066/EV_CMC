export type SourceTier =
  | "regulatory"
  | "peer_reviewed"
  | "registry"
  | "company_disclosure"
  | "isev_position"
  | "secondary_media"
  | "preprint";

export type ConfidenceState =
  | "preliminary"
  | "evidence-backed"
  | "expert-reviewed"
  | "revised";

export type ExpertStatus =
  | "not_contacted"
  | "outreach_sent"
  | "responded";

export interface Evidence {
  id: string;
  type: string;
  source_tier: SourceTier;
  title: string;
  authors: string[];
  year: number;
  venue?: string;
  doi?: string;
  url: string;
  pmcid?: string;
  pmid?: string;
  excerpt: string;
  supports_claims: string[];
  qualifies_or_limits?: string[];
  report_sections: string[];
  last_verified: string;
}

export interface TimelineEvent {
  id: string;
  era: string;
  year_start: number;
  year_end: number;
  field_state: string;
  manufacturing_reality: string;
  venture_interpretation: string;
  hype_risk_level: "low" | "medium" | "high";
  citation_ids: string[];
  linked_company_ids?: string[];
}

export interface CmcRisk {
  id: string;
  bottleneck: string;
  why_it_matters: string;
  practical_implication: string;
  severity: number;
  tractability: number;
  linked_steps: string[];
  linked_claims: string[];
  citation_ids: string[];
}

export interface ManufacturingStep {
  id: string;
  step: string;
  order: number;
  diligence_questions: string[];
  typical_failure_modes: string[];
  citation_ids: string[];
  expert_categories: string[];
}

export interface Company {
  id: string;
  name: string;
  story_arc: string;
  product_type: string;
  lesson: string;
  failure_or_constraint_tags: string[];
  era: string;
  linked_claims: string[];
  citation_ids: string[];
}

export interface ClinicalAsset {
  id: string;
  program: string;
  sponsor: string;
  indication: string;
  delivery_route: string;
  phase: string;
  status: string;
  nct_id?: string;
  practicality_tier: string;
  citation_ids: string[];
}

export interface ModalityComparison {
  modality: string;
  cogs_maturity: number;
  regulatory_maturity: number;
  delivery_flexibility: number;
  clinical_validation: number;
  notes: string;
  citation_ids: string[];
}

export interface Expert {
  id: string;
  name: string;
  affiliation: string;
  category: string[];
  relevance: string;
  contact_priority: string;
  status: ExpertStatus;
  conflict_note: string;
  validation_targets: string[];
  suggested_questions: string[];
}

export interface ValidationClaim {
  id: string;
  claim: string;
  evidence_strength: string;
  expert_validation_status: string;
  uncertainty_level: string;
  confidence_state: ConfidenceState;
  revision_status: string;
  why_it_matters: string;
  recommended_expert_categories: string[];
  citation_ids: string[];
}

export interface ClaimExpertMap {
  claim_id: string;
  expert_ids: string[];
  priority: string;
}

export interface ExpertFeedback {
  id: string;
  expert_id: string;
  claim_id: string;
  date: string;
  feedback_type: string;
  summary: string;
  source: string;
}

export interface RevisionEntry {
  id: string;
  claim_id: string;
  date: string;
  previous_text: string;
  revised_text: string;
  trigger: string;
}

export interface InvestabilityGate {
  id: string;
  title: string;
  description: string;
  linked_steps: string[];
  linked_claims: string[];
  citation_ids: string[];
}

export interface ChecklistCriterion {
  id: string;
  label: string;
  weight: number;
  description: string;
  citation_ids: string[];
  deal_breaker?: boolean;
}

export interface ChecklistStepMap {
  checklist_id: string;
  manufacturing_step_ids: string[];
  claim_ids: string[];
  gap_summary: string;
}

export interface UseCase {
  id: string;
  use_case: string;
  practicality: string;
  rationale: string;
  citation_ids: string[];
}
