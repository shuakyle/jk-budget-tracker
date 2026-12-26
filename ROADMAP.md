# Roadmap

See the [inventory](README.md) for shipped features and [maintenance guide](MAINTENANCE.md) for operating procedures. Update this file when priorities or verification results change.

## Shipped in source

- Unified tasks, bills and savings goals with checkboxes and optional dates, plus the animated greeting in [c231b0a](https://github.com/shuakyle/jk-budget-tracker/commit/c231b0a).
- Separate Sheets report workbook and account reconciliation tools. Report separation landed in [1c97bcd](https://github.com/shuakyle/jk-budget-tracker/commit/1c97bcd).
- Scheduled end-of-day and monthly summaries on the change-logs branch.

## Verification still worth doing

- [ ] Confirm the active Sheets deployment uses the separate report code. On a test workbook, refresh twice and verify one report file is reused and no report tabs appear in the source.
- [ ] Test a browser and installed phone app together with disposable data. Verify offline recovery, conflict handling and a JSON restore with local and Drive attachments.
- [ ] Check icon, launch animation, skip, reduced motion and HEIC preview on a physical iPhone.

## Deferred by choice

Automatic Apps Script releases are paused. Use manual deployment when script code changes. Revisit [Sheets automation](SHEETS-AUTO.md) only when the owner is ready. Drive automation is a separate decision.

## Suggestions awaiting prioritization

- Strengthen sync access control and plan migration without locking out existing devices.
- Add repeatable tests for balance math, cutoff boundaries, sync conflicts and report isolation.

Proposals do not authorize implementation or access to live financial data.

## Documentation automation

The project guides include AI drafts on public main pushes. Proposed ideas remain unapproved until reviewed.

<!-- jk:auto:start -->
## Recent changes on main

Generated from main through [e2947dd](https://github.com/shuakyle/jk-budget-tracker/commit/e2947dd511f75e38b619c8fcba9d5848d2879098). [Workflow](.github/workflows/docs.yml)

Commit subjects describe merged work. Verification checkboxes remain separate.

- 2026-12-26 · [e2947dd](https://github.com/shuakyle/jk-budget-tracker/commit/e2947dd511f75e38b619c8fcba9d5848d2879098) · Validate offline AI guide drafts without the model end marker
- 2026-12-26 · [b39c969](https://github.com/shuakyle/jk-budget-tracker/commit/b39c9698f5f4bb68f6a83e5b9a58b5bb734ae6b9) · Draft guide updates with an offline AI model on free public GitHub runners
- 2026-12-26 · [66b817e](https://github.com/shuakyle/jk-budget-tracker/commit/66b817ea0c7f4ba135935a153e71c048ca2d8b69) · Refresh five project guides automatically on pushes to main
- 2026-12-26 · [b9737f4](https://github.com/shuakyle/jk-budget-tracker/commit/b9737f4e796910dec2bed516cc419cba97f7ee40) · Document tracker features\, AI handoff\, maintenance and recovery
- 2026-12-26 · [c231b0a](https://github.com/shuakyle/jk-budget-tracker/commit/c231b0a0195e7158de76761a213be896be1b9907) · Animate the JK logo and greetings on launch and unify tasks\, bills and goals

> **AI draft · Future idea, pending approval** — Consider adding a feature to automatically detect and remove model end markers from AI guide drafts.
<!-- jk:auto:end -->
