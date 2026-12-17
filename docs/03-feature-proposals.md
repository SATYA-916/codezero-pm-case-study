# Top 3 Feature Proposals — CodeZero AI IDE

---

## Proposal 1 (Selected for Full PRD): Blast-Radius & Cross-Repo Contract Guard (`OPP-01`)

- **Problem Statement:** Developers editing a shared API endpoint, Mongoose/SQL schema, or TypeScript interface often discover downstream breakages only after CI fails in another repository or QA catches a mismatched UI payload. While CodeZero already computes a cross-repo `Code Graph`, that graph is passive until the user manually inspects it.
- **Target Users:** Full-stack engineers, backend API owners, and PR reviewers working across multi-service or client/server repositories.
- **Proposed Solution:** Add a **Contract Guard** drawer inside `PR Reviewer` and `Git Tree` that automatically inspects uncommitted or branch diffs against CodeZero's indexed graph, identifies affected API/schema consumers (within the repo and across the org), classifies impact severity (`Breaking`, `Needs Sync`, `Safe`), and offers a one-click **"Create Cross-Repo Sync Plan"** in `Tasks`.
- **User Workflow:** Edit schema/route -> Open `Git Tree` or run `PR Reviewer` -> View impacted callers & contract diff card -> Click *Generate Sync Plan* or acknowledge safe change.
- **Expected Benefits:** Cuts cross-service regression escapes, turns CodeZero's passive `Code Graph` into an active daily safety net, and increases `Tasks` & `PR Reviewer` retention.
- **Technical Considerations:** Reuses existing tree-sitter symbol/route/DB table extraction and cross-repo edges in the org graph; requires lightweight AST signature diffing between `HEAD` and working tree on save/demand.

---

## Proposal 2: Windows & CLI Pre-Flight Doctor (`OPP-02`)

- **Problem Statement:** On Windows, developers frequently install `claude` or `copilot` via `npm -g`, placing `.cmd` wrappers on `PATH`. Because the underlying SDKs require native `.exe` or `npm-loader.js` entry points, first-time setup fails silently or requires manual JSON editing in `code0.providerPaths`.
- **Target Users:** Windows developers and new CodeZero installers evaluating local agent CLIs or OpenRouter.
- **Proposed Solution:** A **"Run Environment Doctor"** panel in `Settings` and the Chat provider menu that probes Frigga auth, OpenRouter key validity, Git availability, and CLI binary types (`.cmd` vs native `.exe`), offering one-click auto-resolution to `%APPDATA%\npm\node_modules\...` when a `.cmd` shim is detected.
- **User Workflow:** Install CodeZero -> Onboarding banner offers *Check Setup (10s)* -> Doctor detects `claude.cmd`, resolves native `claude.exe`, confirms green checkmarks.
- **Expected Benefits:** Removes the #1 Windows onboarding drop-off and reduces support tickets to `hello@frigga.cloud`.
- **Technical Considerations:** Uses Node `fs.existsSync` and `where` / `which` resolution strictly within local workspace/user paths; zero network overhead.

---

## Proposal 3: Plan Command Risk Classifier & Dry-Run (`OPP-03`)

- **Problem Statement:** CodeZero's `Tasks` plans list `Commands this plan allows`, which is great for transparency, but presents `npm test`, `git reset --hard`, and `curl` with identical visual weight. Reviewers hesitate to click **Approve** when command side effects aren't categorized.
- **Target Users:** Tech leads, security-conscious engineers, and `Auto`/`Planned` mode users.
- **Proposed Solution:** Parse proposed plan commands into three visual badges—`Read-Only` (green), `Workspace Mutating` (amber), and `External / Destructive` (red)—with per-command toggle checkboxes so reviewers can approve a plan while excluding a risky command or running a read-only dry-run first.
- **User Workflow:** Agent generates plan -> Reviewer sees risk badges on each command -> Unchecks optional destructive step -> Approves plan safely.
- **Expected Benefits:** Faster plan approval turnaround and higher trust in autonomous `Coffee` execution.
- **Technical Considerations:** Deterministic regex + shell AST tokenizer on the extension side before rendering the plan webview; zero LLM cost.
