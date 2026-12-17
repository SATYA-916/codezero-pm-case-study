# PRD: Blast-Radius & Cross-Repo Contract Guard

**Document Owner:** Satya Sampath (Product Management Intern Candidate)  
**Target Product:** CodeZero AI IDE (`frigga.code0`, v2.3.4+)  
**Status:** Proposed — Ready for Design & Engineering Review

---

## 1. Problem Statement & Objectives

### Problem
Engineers working in multi-service or client/server workspaces routinely modify shared contracts—such as REST route payloads, Mongoose/SQL schemas, exported TypeScript types, or queue event fields—without immediate visibility into every downstream consumer across the organisation. Even when CodeZero's **Code Graph** already knows those cross-repository edges, developers must manually navigate the graph or rely on CI failures in another repo after pushing.

### Objectives
1. Surface affected downstream files, routes, and sibling repositories **at edit/review time** inside VS Code without leaving the developer's flow.
2. Pair impact detection with CodeZero's **Planned** workflow so engineers can spin up an explicit sync plan in one click.
3. Keep CodeZero's privacy guarantee intact: AST signature comparison runs 100% locally via `web-tree-sitter`, sending only structural symbol/route identifiers to query the org graph.

---

## 2. Target Personas & User Stories

| Persona | Core Need | User Story |
| --- | --- | --- |
| **Full-Stack / API Engineer** | Know if changing a backend field breaks frontend components or consumer services | *"As an API engineer editing `Release.js`, I want to see every UI component and sibling service reading `readinessScore` before I commit, so I don't ship a broken contract."* |
| **PR / Tech Lead Reviewer** | Review branches quickly without missing cross-repo blast radius | *"As a reviewer running `PR Reviewer`, I want a structured Blast-Radius card summarizing `Breaking` vs `Safe` contract changes so I can approve or block with confidence."* |
| **On-Call / Release Engineer** | Coordinate multi-repo rollouts safely | *"As a release owner, I want a one-click 'Generate Cross-Repo Sync Plan' button when a breaking change is detected so downstream updates are tracked in `Tasks`."* |

---

## 3. Functional Requirements

- **FR-1 (Local Contract Diffing):** On explicit scan (`Analyze Blast Radius`) or when opening `Git Tree` / `PR Reviewer`, compare working-tree / branch changes against the indexed `HEAD` snapshot using local `web-tree-sitter` parsers to detect modified HTTP routes, DB model fields, and exported function/type signatures.
- **FR-2 (Cross-Repo Impact Query):** Query CodeZero's organisation graph for all inbound dependents (local files and uncloned teammate repositories) referencing the modified symbol, route path, or DB table.
- **FR-3 (Severity Classification):** Classify each impacted consumer into:
  - `Breaking`: Field removed/renamed, required parameter added, or route path/method changed.
  - `Needs Sync`: Additive/optional field or type extension where downstream UI/tests should be updated.
  - `Safe`: Internal refactor with unchanged public signature.
- **FR-4 (Interactive Blast-Radius Drawer):** Display affected callers grouped by repository, showing file path, line number, consumer type (`Frontend Fetch`, `Route Handler`, `Test Suite`, `Sibling Service`), and a link to open local files or preview uncloned files via CodeZero's index reader.
- **FR-5 (One-Click Sync Plan Generation):** Provide a **"Create Sync Plan in Tasks"** action that pre-populates a `Planned`-mode CodeZero plan scoped to the affected repositories and required verification tests.

---

## 4. Non-Functional Requirements

- **NFR-1 (Privacy):** Zero raw source file contents may leave the local machine; only structural symbol IDs and route signatures are queried against the org backend.
- **NFR-2 (Latency):** Local AST diff + graph lookup must complete in **< 2.5 seconds** for workspaces up to 20 indexed repositories (p95).
- **NFR-3 (Graceful Offline Fallback):** If the Frigga backend is unreachable, Contract Guard must still report all **local repository** dependents from the local `sql.js` index and clearly indicate that cross-repo edges are stale/offline.

---

## 5. User Journey & Architecture Flow

```mermaid
flowchart LR
    A[Developer edits route or schema] --> B[Triggers PR Reviewer or Git Tree Contract Guard]
    B --> C[Local web-tree-sitter AST diff vs HEAD]
    C --> D{Contract signature changed?}
    D -- No --> E[Show Safe badge - No downstream impact]
    D -- Yes --> F[Query local sql.js + Frigga Org Graph]
    F --> G[Render Breaking / Needs Sync callers by Repo]
    G --> H[Click 'Generate Sync Plan' -> Opens Tasks in Planned Mode]
```

---

## 6. Wireframe Specification

```text
+-----------------------------------------------------------------------+
| CODEZERO · CONTRACT GUARD                          [Scan Working Tree] |
+-----------------------------------------------------------------------+
| Changed Contract:  server/src/models/Release.js (virtual: readiness)  |
| Classification:    [BREAKING] 1 field renamed · 4 downstream callers  |
+-----------------------------------------------------------------------+
| IMPACTED CONSUMERS BY REPOSITORY                                      |
|  v shipgate-release-tracker (local checkout)                 3 files  |
|    - server/src/routes/releases.js:34      [Route]   BREAKING         |
|    - client/src/components/ReleaseList.jsx:88 [UI]   BREAKING         |
|    - server/tests/api.test.js:52           [Test]    NEEDS SYNC       |
|  v deploy-metrics-cli (org repo - uncloned)                  1 file   |
|    - src/collectors/shipgate.ts:19         [Client]  BREAKING         |
+-----------------------------------------------------------------------+
| [Inspect Graph Edges]        [Create Cross-Repo Sync Plan (Planned)]  |
+-----------------------------------------------------------------------+
```

---

## 7. Implementation Milestones (4-Week Plan)

| Milestone | Scope | Deliverable |
| --- | --- | --- |
| **Week 1** | Local AST signature diffing | Tree-sitter diff detector for JS/TS/Python routes & schemas |
| **Week 2** | Org Graph impact query + caching | API endpoint + `sql.js` local fallback returning grouped callers |
| **Week 3** | Contract Guard UI & `PR Reviewer` hook | Interactive sidebar drawer, severity pills, uncloned file preview |
| **Week 4** | `Tasks` sync plan bridge + telemetry | One-click `Planned` mode handoff, acceptance tests, beta rollout |

---

## 8. Success Metrics & Acceptance Criteria

### Success Metrics
- **Primary Adoption:** >= 35% of active `PR Reviewer` / `Git Tree` sessions use Contract Guard within 30 days of release.
- **Actionability:** >= 25% of `Breaking` detections convert into a generated `Tasks` sync plan or pre-commit fix.
- **Reliability:** < 2% false-positive rate on `Breaking` flags during dogfooding across Frigga's own repos.

### Acceptance Criteria (Ship Gate)
1. Editing a route path or schema field in `shipgate-release-tracker` surfaces all affected Express routes, React components, and tests within 2.5s.
2. Offline mode cleanly surfaces local callers with an explicit *"Org cross-repo edges offline"* banner.
3. Clicking *Create Sync Plan* opens `CodeZero: Tasks` in `Planned` mode without modifying any file prior to user approval.
