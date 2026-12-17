# 12 Prioritized Product Improvement Opportunities

Each opportunity was scored using **RICE-aligned Impact (1–10)** and **Engineering Effort (1–10)** where **Priority Score = (Impact × Reach_Factor) / Effort** (normalized to a 100-point priority index).

| Rank | ID | Opportunity | Problem Solved | Target Persona | Impact | Effort | Priority |
| --- | --- | --- | --- | --- | :---: | :---: | :---: |
| 1 | **OPP-01** | **Blast-Radius & Cross-Repo Contract Guard** | Prevents silent breaking changes across frontend/backend & sibling org repos before merge | Staff / Full-Stack Engineer | 9.5 | 5.0 | **95** |
| 2 | **OPP-02** | **Windows & CLI Pre-Flight Doctor** | Eliminates `.cmd` vs `.exe` spawn failures and auth confusion during first 5 minutes | New Windows Developer | 9.0 | 3.0 | **92** |
| 3 | **OPP-03** | **Plan Command Risk Classifier & Dry-Run** | Highlights read-only vs mutating vs destructive commands in `Tasks` approval cards | Tech Lead / Reviewer | 8.5 | 4.0 | **86** |
| 4 | **OPP-04** | **Guided First-Graph Onboarding Checklist** | Reduces empty-state confusion when `Settings` & `Session Usage` start collapsed | First-Time User | 8.0 | 3.5 | **82** |
| 5 | **OPP-05** | **Library & CLI Entry-Point Support in `Functions`** | Extends `Functions` tracing beyond HTTP routes to CLI commands, cron jobs, and tests | Backend / Tooling Dev | 8.0 | 5.5 | **76** |
| 6 | **OPP-06** | **Shareable Graph & Trace Snapshots** | Lets engineers link a specific node blast-radius or function trace in PR descriptions | Team Collaborator | 7.5 | 4.5 | **74** |
| 7 | **OPP-07** | **Per-Turn Specialist Budget Meter** | Shows live remaining `helperTokenBudget` (default 2M) before helpers auto-stop | Power User / Team Lead | 7.0 | 3.0 | **72** |
| 8 | **OPP-08** | **Schema Drift Alerting on Re-Index** | Flags newly divergent DTO/model fields between committed index and working tree | Full-Stack Engineer | 7.5 | 6.0 | **68** |
| 9 | **OPP-09** | **Skill Playbook Visual Editor & Validator** | Validates `.agents/skills/*/SKILL.md` frontmatter and tests triggers locally | Team Enablement Lead | 6.5 | 4.0 | **65** |
| 10 | **OPP-10** | **Interactive Conflict Hunk Explainer in `Git Tree`** | Pairs `Git Helper` specialist reasoning inline beside 3-way merge hunks | All Developers | 7.5 | 6.5 | **63** |
| 11 | **OPP-11** | **Uncommitted-vs-Committed Visual Diff Badge in Chat** | Makes it unmistakable which citations come from working tree vs indexed HEAD | Code Reviewer | 6.0 | 3.0 | **62** |
| 12 | **OPP-12** | **Session Usage Cost & Free-Tier Quota Estimator** | Estimates OpenRouter paid credit burn vs free-tier rate limits before switching models | Cost-Conscious User | 6.0 | 4.5 | **57** |
