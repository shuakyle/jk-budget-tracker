# Roadmap

See the [inventory](README.md) for shipped features and [maintenance guide](MAINTENANCE.md) for operating procedures. Update this file when priorities or verification results change.

## Shipped in source

- Launch and Dashboard share one automatic greeting per morning, afternoon and evening. Korean and Japanese greetings appear in Hangul and kana with pronunciation guides.
- The header controls amount visibility across all pages. Eye icons control individual pages.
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

Generated from main through [863ddb3](https://github.com/shuakyle/jk-budget-tracker/commit/863ddb3227b49e47f6894c4c98f3ad8b405073c1). [Workflow](.github/workflows/docs.yml)

Commit subjects describe merged work. Verification checkboxes remain separate.

- 2026-12-28 · [863ddb3](https://github.com/shuakyle/jk-budget-tracker/commit/863ddb3227b49e47f6894c4c98f3ad8b405073c1) · Wait for Review before parsing Quick Add entries
- 2026-12-28 · [8a6230a](https://github.com/shuakyle/jk-budget-tracker/commit/8a6230a045ebcad4b26be9a7e624ec0e312787c2) · Simplify Quick Add with grouped entry types and optional fields
- 2026-12-27 · [3a0ff2c](https://github.com/shuakyle/jk-budget-tracker/commit/3a0ff2c184a6df16ec08924699f91428c721a4b1) · Anchor balance privacy icons to the right edge of each row
- 2026-12-27 · [9044a4c](https://github.com/shuakyle/jk-budget-tracker/commit/9044a4c2113e1aba8a26b4607593183738d31ff1) · Reduce pronunciation guide size on launch and Dashboard
- 2026-12-27 · [b952e90](https://github.com/shuakyle/jk-budget-tracker/commit/b952e9026865585a36ab1e5bd98778ddf3222be7) · Show pronunciation guides for Korean and Japanese greetings

> **AI draft · Future idea, pending approval** — Consider implementing a feature that allows users to quickly add entries without waiting for a review.
<!-- jk:auto:end -->
