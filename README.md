# CodeZero Product Management Case Study (`frigga.code0`)

- **Live Interactive Case Study & Clickable Prototype (Vercel):** https://codezero-pm-case-study.vercel.app/

A product strategy, teardown, prioritization, and interactive prototype repository evaluating **Frigga's CodeZero AI IDE** (`frigga.code0` v2.3.4) from a developer's perspective.

## Deliverables Map

| Path | Deliverable |
| --- | --- |
| `docs/01-product-experience-report.md` | Teardown of CodeZero's "Context first. Then code." loop, strengths, and 5 key friction points |
| `docs/02-improvement-opportunities.md` | **12 prioritized improvement opportunities** scored by Impact, Effort, and Priority Index |
| `docs/03-feature-proposals.md` | **3 detailed feature proposals** for the top-ranked opportunities (`OPP-01` – `OPP-03`) |
| `docs/04-prd-blast-radius-contract-guard.md` | Full **PRD** for *Blast-Radius & Cross-Repo Contract Guard* (personas, FR/NFRs, Mermaid diagram, wireframe, milestones, metrics) |
| `docs/05-codezero-usage-reflection.md` | Grounded exploration & verification notes referencing `frigga.code0@2.3.4` and `shipgate-release-tracker` |
| `data/pmData.json` | Structured dataset backing the opportunities matrix and interactive prototype |
| `web/` | React + Vite **Interactive PM Case Study & Clickable Wireframe Prototype** |

## Running the Interactive PM Showcase & Prototype

```bash
npm run install:all
npm run dev
```

Open `http://localhost:5175` to explore the **12-Opportunity Impact/Effort Plot**, read the **PRD**, and test the interactive **Contract Guard Prototype** inside a CodeZero-style workspace shell.
