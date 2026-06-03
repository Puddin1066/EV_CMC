# EV Manufacturing Diligence Atlas

Interactive venture diligence atlas for therapeutic extracellular vesicle (EV) and exosome manufacturing. Converts the static diligence report into a citation-backed, human-in-the-loop product for investors and expert reviewers.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Recharts (CMC risk heatmap)
- Local JSON in `/data` (no external APIs required for MVP)

## Quick start

```bash
cd ev-diligence-atlas
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Executive dashboard, investability gates, top risks |
| `/timeline` | 2015–2026 field evolution |
| `/manufacturing` | Clickable CMC process map |
| `/companies` | Case studies (9 companies with linked citations) |
| `/clinical` | Program tracker with NCT links |
| `/regulatory` | FDA posture and use-case matrix |
| `/evidence` | Searchable citation library with URLs |
| `/experts` | Candidate expert network + outreach generator |
| `/validation` | Claims, confidence, feedback log |
| `/decision-tool` | Weighted investor checklist |

## Workflow & export (W1–W7)

| Feature | Description |
|---------|-------------|
| W1 | Checklist answers persist in `sessionStorage` for the browser session |
| W2 | `checklist_step_map.json` drives pass/warn/fail highlights on `/manufacturing` |
| W3 | **Export IC memo (.md)** from `/decision-tool` with score, deal-breakers, and links |
| W4 | Post-checklist CTAs to manufacturing, validation, and companies |
| W5 | Company tag filter, compare-two UI, `?compare=id1,id2`, compare memo export |
| W6 | **Copy link** on claims (`/validation?claim=`) and experts (`/experts?expert=`) |
| W7 | Expert outreach **Download packet (.md)** on `/experts` |

Optional env for absolute URLs in exports:

```bash
NEXT_PUBLIC_SITE_URL=https://ev-diligence-atlas.vercel.app
```

## Data model

All facts render from JSON — not hard-coded in components.

- `data/evidence_library.json` — sources with `url`, `doi`, `source_tier`, `supports_claims`
- `data/validation_claims.json` — claims with `citation_ids` and confidence states
- `data/checklist_step_map.json` — checklist criteria → manufacturing steps and claims
- `data/experts.json` — candidate reviewers (`status`: not_contacted)
- `data/expert_feedback_log.json` — seed example marked `"source": "seed_example"`

Confidence states: `preliminary` → `evidence-backed` → `expert-reviewed` → `revised`.

## Citation policy

- Every claim, bottleneck, company lesson, and checklist item links to `citation_ids`
- Prefer FDA, PMC/DOI, SEC, ClinicalTrials.gov over secondary media
- UI footer: citations are not investment advice or expert endorsement

## Deploy to Vercel

```bash
npm run build
```

Connect the `ev-diligence-atlas` directory to Vercel. Set `NEXT_PUBLIC_SITE_URL` to your production URL for share/export links (defaults to the deployed atlas URL).

## Future: Supabase

When expert feedback needs persistence or auth:

1. Add Supabase tables: `feedback`, `revisions`, `claim_states`
2. Replace static `expert_feedback_log.json` reads with API routes
3. Keep `evidence_library.json` static or sync from admin UI

## Source documents

- `../updated_ev_manufacturing_diligence_report.md`
- `../cursor_build_brief_ev_diligence_atlas.md`
