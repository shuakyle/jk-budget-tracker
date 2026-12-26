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

Generated from main through [66b817e](https://github.com/shuakyle/jk-budget-tracker/commit/66b817ea0c7f4ba135935a153e71c048ca2d8b69). [Workflow](.github/workflows/docs.yml)

Commit subjects describe merged work. Verification checkboxes remain separate.

- 2026-12-26 · [66b817e](https://github.com/shuakyle/jk-budget-tracker/commit/66b817ea0c7f4ba135935a153e71c048ca2d8b69) · Refresh five project guides automatically on pushes to main
- 2026-12-26 · [b9737f4](https://github.com/shuakyle/jk-budget-tracker/commit/b9737f4e796910dec2bed516cc419cba97f7ee40) · Document tracker features\, AI handoff\, maintenance and recovery
- 2026-12-26 · [c231b0a](https://github.com/shuakyle/jk-budget-tracker/commit/c231b0a0195e7158de76761a213be896be1b9907) · Animate the JK logo and greetings on launch and unify tasks\, bills and goals
- 2026-12-26 · [1c97bcd](https://github.com/shuakyle/jk-budget-tracker/commit/1c97bcd31aff3d96478d23c22a4c857c664d9cfb) · Reconcile account balances\, track interest and export to a separate spreadsheet
- 2026-12-26 · [b701e08](https://github.com/shuakyle/jk-budget-tracker/commit/b701e0896057a7cf3be7b3b3fd3a5eb887c8c1a9) · Redesign balance overview\, savings goals\, payment charts and Sheets reports
<!-- jk:auto:end -->
