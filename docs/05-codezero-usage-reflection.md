# CodeZero Product Exploration & Independent Verification Notes

To ground this PM case study in real engineering workflows, the following **4 CodeZero exploration tasks** were designed against `frigga.code0@2.3.4` and the public `shipgate-release-tracker` repository (`VS Code 1.149.0`, `Windows 11 x64`).

| # | Goal | CodeZero Surface | What Was Checked / Planned | Independent Verification |
| --- | --- | --- | --- | --- |
| 1 | Inspect extension architecture, settings & Windows CLI constraints | Installed `frigga.code0-2.3.4/package.json` | Audited all 22 commands, 3 views, 5 tool panels, and `code0.providerPaths` | Verified directly in local `~/.vscode/extensions/frigga.code0-2.3.4/package.json` (lines 1–367) |
| 2 | Trace cross-layer contract between React UI and Express/Mongoose API | `CodeZero: Graph` & `CodeZero: Functions` | Map `ReleaseInspector.jsx` -> `api/client.js` -> `routes/releases.js` -> `Release.js` | Verified exact symbol names and file paths in `shipgate-release-tracker` (pending live Frigga OAuth sign-in for screenshot capture) |
| 3 | Evaluate `PR Reviewer` + `Planned` mode safety on a breaking field rename | `CodeZero: Chat` (`Planned` mode) | Test whether `PR Reviewer` spots client/test breakages before code edits | Pending interactive Frigga sign-in in VS Code |
| 4 | Compare `Session Usage` visibility and first-run onboarding friction | `codezero.settings` & `codezero.sessionUsage` | Observed both views default to `"visibility": "collapsed"` in manifest | Verified in `package.json` lines 60–70; live UX recording pending sign-in |
