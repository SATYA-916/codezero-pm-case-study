# Product Experience Report — CodeZero AI IDE (`frigga.code0`)

**Product:** CodeZero AI IDE (`frigga.code0`, v2.3.4)  
**Environment:** VS Code `1.149.0`, Windows 11 (`10.0.26300` x64)  
**Reference Public Repository:** `https://github.com/SATYA-916/shipgate-release-tracker`

---

## 1. Product Positioning & Core Loop

CodeZero positions itself around **"Context first. Then code."** Unlike generic editor copilots that index only the open folder, CodeZero builds a **local structural code map** (symbols, dependency edges, HTTP routes, DB tables, service calls) via `web-tree-sitter` and merges it into an organisation-wide graph—without uploading raw source files.

Its core user loop follows three clear phases:
1. **Understand:** Index repos via `+`, inspect `Code Graph`, trace requests in `Functions`, and inspect commit history in `Git Tree`.
2. **Plan:** Turn a prompt into phased tasks, open questions, and an explicit list of allowed shell commands (`Planned` / `Auto` mode).
3. **Build:** Execute within approved boundaries (`Normal`, `Auto`, `Planned`, `Coffee` modes) with a lead agent (`Code-Zero`) delegating read-only checks to up to 3 concurrent specialists (`PR Reviewer`, `Security Reviewer`, `Git Helper`, `Bug Hunter`, `Test Writer`).

---

## 2. What Works Well (Product Strengths)

1. **Privacy-Preserving Local Parsing:** Keeping source files local while syncing structural metadata addresses enterprise security resistance without sacrificing cross-repo awareness.
2. **Clear Execution Mode Guardrails:** Separating `Planned` (read-only planning) from `Coffee` (strict no-commit/no-push execution) solves a major developer trust gap around runaway agents.
3. **Bring-Your-Own-CLI + Free OpenRouter Onboarding:** Supporting `claude`, `codex`, `copilot`, and `cursor-agent` alongside zero-card free OpenRouter models lowers adoption friction for individual contributors.
4. **Built-in Role Specialists:** Pre-packaged specialists (`PR Reviewer`, `Security Reviewer`, `Bug Hunter`, `Test Writer`, `Git Helper`) turn vague prompting into repeatable engineering habits.

---

## 3. Observed Friction Points & Gaps

1. **Windows CLI Wrapper Friction (`package.json` `code0.providerPaths`):** On Windows, global npm installs create `.cmd` shims (`claude.cmd`, `copilot.cmd`) that the underlying SDKs cannot spawn directly. Discovering that a native `.exe` or `npm-loader.js` path is required happens late in setup rather than during a pre-flight check.
2. **No Interactive "Blast-Radius Diff Preview" Before Editing Shared Contracts:** While `Code Graph` shows module dependencies, developers modifying a shared API payload or Mongoose schema must manually click through graph nodes and separately invoke `PR Reviewer` to see which downstream repos or UI callers will break.
3. **Non-Web Repository Dead Ends in `Functions` View:** As visible in CodeZero's own Marketplace screenshot on `Foundry`, repositories lacking conventional HTTP entry points can surface sparse or confusing traces without guiding users toward CLI/event-handler entry points.
4. **Hidden Discoverability of `Settings` & `Session Usage`:** Both webviews default to `"visibility": "collapsed"` in the sidebar, causing new users to miss OpenRouter setup, `diarySweep` controls, and token telemetry.
5. **Flat Command Approval List in Plans:** `Commands this plan allows` lists commands (`go test`, `npm test`, shell calls) without risk classification (read-only vs. state-mutating vs. destructive), forcing reviewers to mentally audit every line.
