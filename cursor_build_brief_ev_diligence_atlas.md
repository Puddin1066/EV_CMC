Cursor Build Brief: EV Manufacturing Diligence Atlas
Next.js interactive diligence app with expert-validation workflow
## 1. Product objective
Build a deployable Next.js application that converts the EV manufacturing diligence report into an interactive, data-backed, human-in-the-loop venture diligence atlas. The app should help investors and experts absorb a complex therapeutic modality quickly, interrogate claims, identify CMC and regulatory bottlenecks, and route key conclusions to relevant expert reviewers.
## 2. Recommended stack
| Layer | Choice | Reason |
| --- | --- | --- |
| Framework | Next.js App Router + TypeScript | Fast deployable modern frontend with clean routing |
| UI | Tailwind CSS + shadcn/ui | Polished investor-grade components without heavy template lock-in |
| Charts | Recharts initially | Simple heatmaps, bars, radar-like comparisons; easy to replace later |
| Tables | TanStack Table or shadcn table first | Filterable clinical/program/expert tables |
| Data source | Local JSON in /data | Keeps MVP static, fast, and Vercel-deployable |
| Deployment | Vercel | Lowest-friction hosting for Next.js |
| Future backend | Supabase optional | Only add when expert feedback needs persistence or auth |

## 3. Information architecture
- / - Executive dashboard with thesis, summary risks, and navigation.
- /timeline - 2015-2026 history of EV therapeutic manufacturing and company milestones.
- /manufacturing - Clickable source-cell-to-release-testing workflow.
- /companies - Case-study cards for Codiak, Capricor, Aegle, Evox, and others.
- /clinical - Filterable therapeutic EV program tracker.
- /regulatory - IND/GMP/regulatory-risk page.
- /evidence - Searchable citation and evidence library.
- /experts - Curated candidate expert validation network.
- /validation - Claim confidence, validation status, feedback log, and revision history.
- /decision-tool - Weighted investor diligence checklist and scoring output.
## 4. Directory structure
ev-diligence-atlas/
├── app/
│   ├── page.tsx
│   ├── timeline/page.tsx
│   ├── manufacturing/page.tsx
│   ├── companies/page.tsx
│   ├── clinical/page.tsx
│   ├── regulatory/page.tsx
│   ├── evidence/page.tsx
│   ├── experts/page.tsx
│   ├── validation/page.tsx
│   └── decision-tool/page.tsx
├── components/
│   ├── RiskScoreCard.tsx
│   ├── CmcRiskHeatmap.tsx
│   ├── ManufacturingFlow.tsx
│   ├── CompanyCaseCard.tsx
│   ├── EvidenceCard.tsx
│   ├── ExpertCard.tsx
│   ├── ClaimValidationTable.tsx
│   ├── ReviewRequestGenerator.tsx
│   ├── InvestorChecklist.tsx
│   └── PageHeader.tsx
├── data/
│   ├── timeline_events.json
│   ├── cmc_risks.json
│   ├── companies.json
│   ├── clinical_assets.json
│   ├── modality_comparison.json
│   ├── evidence_library.json
│   ├── experts.json
│   ├── validation_claims.json
│   ├── claim_expert_map.json
│   ├── expert_outreach_templates.json
│   ├── expert_feedback_log.json
│   └── revision_history.json
└── lib/
    ├── types.ts
    ├── scoring.ts
    ├── filters.ts
    └── citations.ts
## 5. Required components
| Component | Purpose |
| --- | --- |
| RiskScoreCard | Compact display of risk category, severity, confidence, and next action |
| CmcRiskHeatmap | Visualize CMC severity versus tractability |
| ManufacturingFlow | Clickable process pipeline from source cell to release testing |
| CompanyCaseCard | Show company history, product type, lesson, and risk tags |
| EvidenceCard | Display citation-backed claims and literature summaries |
| ExpertCard | Display candidate reviewers, relevance, validation targets, and suggested questions |
| ClaimValidationTable | Map claims to evidence strength, expert review, uncertainty, and revision status |
| ReviewRequestGenerator | Generate expert-specific outreach text asking for correction, not endorsement |
| InvestorChecklist | Weighted scoring tool for venture readiness |
| RevisionHistoryPanel | Show changes after expert feedback |

## 6. Cursor agent master prompt
You are building a Next.js interactive venture diligence atlas called EV Manufacturing Diligence Atlas.

Use Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Recharts, and local JSON files in /data as the source of truth.

Goal: Convert a static venture diligence report on therapeutic extracellular vesicle and exosome manufacturing into an interactive, data-backed, human-in-the-loop diligence product. The app must help investors and experts absorb the field quickly, inspect CMC risks, compare modalities, review company history, navigate citations, and route claims to expert reviewers for validation.

Create pages: /, /timeline, /manufacturing, /companies, /clinical, /regulatory, /evidence, /experts, /validation, /decision-tool.

Create reusable components: RiskScoreCard, CmcRiskHeatmap, ManufacturingFlow, CompanyCaseCard, EvidenceCard, ExpertCard, ExpertFilterBar, ExpertClaimMap, ExpertQuestionBank, ClaimValidationTable, ValidationProgressBar, ReviewRequestGenerator, ExpertFeedbackLog, ClaimConfidenceBadge, RevisionHistoryPanel, InvestorChecklist, PageHeader, SectionCard, CitationBadge.

Create local JSON files: timeline_events.json, cmc_risks.json, companies.json, clinical_assets.json, modality_comparison.json, evidence_library.json, experts.json, expert_categories.json, validation_claims.json, claim_expert_map.json, validation_questions.json, expert_outreach_templates.json, expert_feedback_log.json, revision_history.json.

Important: Do not hard-code report facts directly into components. Render facts from JSON files. Do not imply any expert has endorsed the report unless the feedback log says so. Clearly mark all experts as candidate reviewers unless validated. Make uncertainty visible. Use confidence states: preliminary, evidence-backed, expert-reviewed, revised. Link each expert to the claims they are suited to challenge. Use sober investor-grade language, not promotional biotech hype. Make the first version deployable to Vercel with no external APIs.
## 7. Example JSON schemas
experts.json item:
{
  "id": "kenneth-witwer",
  "name": "Kenneth Witwer",
  "affiliation": "Johns Hopkins University",
  "category": ["EV standards", "characterization", "skeptical review"],
  "relevance": "Relevant for EV rigor, terminology, RNA cargo interpretation, and avoiding overclaiming.",
  "contact_priority": "High",
  "status": "not_contacted",
  "conflict_note": "Verify current role and conflicts before outreach.",
  "validation_targets": ["ev_heterogeneity", "potency_assay_ambiguity", "terminology_rigor"],
  "suggested_questions": ["Which EV characterization claims are most often overstated?", "What minimum analytical package would make an EV therapeutic credible?"]
}

validation_claims.json item:
{
  "id": "potency_assay_ambiguity",
  "claim": "Potency assay ambiguity remains one of the central bottlenecks in therapeutic EV development.",
  "evidence_strength": "High",
  "expert_validation_status": "pending",
  "uncertainty_level": "Medium",
  "why_it_matters": "Without a mechanism-linked potency assay, batch release and comparability are weakened.",
  "recommended_expert_categories": ["EV characterization", "GMP manufacturing", "potency assay development"],
  "revision_status": "preliminary"
}
## 8. Acceptance criteria
- All pages build without TypeScript errors.
- All report facts render from JSON files, not hard-coded page text.
- App deploys to Vercel without external APIs.
- Expert pages clearly distinguish candidate reviewers from validated reviewers.
- Validation table exposes uncertainty and claim confidence.
- Investor checklist produces a transparent scoring output with explanation.
- Design is clean, dense, readable, and skeptical of hype.
- README explains setup, data model, and future Supabase upgrade path.
## 9. First build sequence for Cursor
- Initialize Next.js TypeScript app with Tailwind.
- Install and configure shadcn/ui.
- Create /data JSON files with placeholder report-backed content.
- Create TypeScript interfaces in lib/types.ts.
- Build layout, navigation, PageHeader, SectionCard, and CitationBadge.
- Build executive dashboard, risk cards, timeline, and manufacturing flow.
- Build experts and validation pages after core report pages render.
- Build investor checklist last.
- Run lint, build, and deploy to Vercel.