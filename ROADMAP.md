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

Generated from main through [ca906f7](https://github.com/shuakyle/jk-budget-tracker/commit/ca906f734de0a3186d8dd42daa58f268e5104d36). [Workflow](.github/workflows/docs.yml)

Commit subjects describe merged work. Verification checkboxes remain separate.

- 2026-12-27 · [ca906f7](https://github.com/shuakyle/jk-budget-tracker/commit/ca906f734de0a3186d8dd42daa58f268e5104d36) · Retry incomplete AI drafts and limit sentence length
- 2026-12-27 · [d39f36e](https://github.com/shuakyle/jk-budget-tracker/commit/d39f36e6844e4094091513fdb7c60279931fb8c0) · Separate recorded decisions from AI review questions
- 2026-12-26 · [3854ed9](https://github.com/shuakyle/jk-budget-tracker/commit/3854ed97659ad0db51b58cebb3c55a5c1b98a314) · Keep AI guide summaries concise and prevent midword cutoffs
- 2026-12-26 · [e2947dd](https://github.com/shuakyle/jk-budget-tracker/commit/e2947dd511f75e38b619c8fcba9d5848d2879098) · Validate offline AI guide drafts without the model end marker
- 2026-12-26 · [b39c969](https://github.com/shuakyle/jk-budget-tracker/commit/b39c9698f5f4bb68f6a83e5b9a58b5bb734ae6b9) · Draft guide updates with an offline AI model on free public GitHub runners

> **AI draft · Future idea, pending approval** — Consider adding a limit to the number of sentences AI drafts can be.
<!-- jk:auto:end -->
