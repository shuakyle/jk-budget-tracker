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

Generated from main through [59c31d1](https://github.com/shuakyle/jk-budget-tracker/commit/59c31d11e02c23be99b79ea3699e66809f049118). [Workflow](.github/workflows/docs.yml)

Commit subjects describe merged work. Verification checkboxes remain separate.

- 2026-12-30 · [59c31d1](https://github.com/shuakyle/jk-budget-tracker/commit/59c31d11e02c23be99b79ea3699e66809f049118) · Allow entry type corrections with balance previews and linked record checks
- 2026-12-28 · [8f9f937](https://github.com/shuakyle/jk-budget-tracker/commit/8f9f9377397b65e85436c1fe2c03d297de5ab98c) · Standardize edit forms across all 11 Quick Add entry types
- 2026-12-28 · [a997ae0](https://github.com/shuakyle/jk-budget-tracker/commit/a997ae00fcbd366d88ce56e875a4615b89a326eb) · Add collapsible Quick Add examples for all 11 entry types
- 2026-12-28 · [863ddb3](https://github.com/shuakyle/jk-budget-tracker/commit/863ddb3227b49e47f6894c4c98f3ad8b405073c1) · Wait for Review before parsing Quick Add entries
- 2026-12-28 · [8a6230a](https://github.com/shuakyle/jk-budget-tracker/commit/8a6230a045ebcad4b26be9a7e624ec0e312787c2) · Simplify Quick Add with grouped entry types and optional fields

> **AI draft · Future idea, pending approval** — Consider adding a feature to automatically correct common errors.
<!-- jk:auto:end -->
