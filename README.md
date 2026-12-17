# CodeZero Product Management Case Study (`frigga.code0`)

> **Live Interactive Case Study & Clickable IDE Prototype (Vercel):** https://codezero-pm-case-study.vercel.app/

A product strategy teardown, opportunity prioritization, feature proposal suite, full PRD, and interactive VS Code prototype evaluating **Frigga's CodeZero AI IDE** (`frigga.code0` v2.3.4) from a developer's perspective.

---

## CodeZero Core Product Loop & Friction Mapping

```mermaid
flowchart LR
    U["1. Understand: Files, Code Graph, Functions, Git Tree"] --> P["2. Plan: Phases, Tasks, Allowed Commands"]
    P --> B["3. Build: Normal / Auto / Planned / Coffee Modes"]
    U -. "Friction: Passive cross-repo breakages" .-> O1["OPP-01: Contract Guard PRD"]
    U -. "Friction: Windows .cmd CLI shims" .-> O2["OPP-02: Pre-Flight Doctor"]
    P -. "Friction: Flat command approval list" .-> O3["OPP-03: Risk Classifier"]
```

## Proposed Architecture — Blast-Radius & Cross-Repo Contract Guard (`OPP-01`)

```mermaid
flowchart TD
    E["Developer edits Route / Mongoose Schema"] --> T["PR Reviewer or Git Tree triggers Contract Guard"]
    T --> AST["Local web-tree-sitter AST diff vs HEAD"]
    AST --> Q{"Signature or Payload Changed?"}
    Q -- No --> SAFE["Show Safe Badge"]
    Q -- Yes --> G["Query sql.js local index + Frigga Org Graph"]
    G --> C["Classify Breaking / Needs Sync / Safe Callers"]
    C --> PL["One-Click: Stage Sync Plan in Tasks - Planned Mode"]
```

---

## Deliverables Map

| Path | Deliverable |
| --- | --- |
| `docs/01-product-experience-report.md` | Teardown of CodeZero's "Context first. Then code." loop, strengths, and 5 key friction points |
| `docs/02-improvement-opportunities.md` | **12 prioritized improvement opportunities** scored by Impact, Effort, and Priority Index |
| `docs/03-feature-proposals.md` | **3 detailed feature proposals** for the top-ranked opportunities (`OPP-01` – `OPP-03`) |
| `docs/04-prd-blast-radius-contract-guard.md` | Full **PRD** for *Blast-Radius & Cross-Repo Contract Guard* (personas, FR/NFRs, wireframe, milestones, KPIs) |
| `docs/05-codezero-usage-reflection.md` | Grounded exploration & verification notes referencing `frigga.code0@2.3.4` and `shipgate-release-tracker` |
| `data/pmData.json` | Structured dataset backing the interactive opportunities matrix and IDE prototype |
| `web/` | React + Vite **Interactive PM Case Study & Dark VS Code Prototype** |

## Running Locally

```bash
npm run install:all
npm run dev
```
