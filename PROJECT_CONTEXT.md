# Project context

[Feature inventory](README.md) · [Maintenance](MAINTENANCE.md) · [Next steps](ROADMAP.md)

## Product choices

- Plan around the 15th and 30th cutoffs, accounting for shorter months. Category allocations can differ between paydays. Use the app’s getPeriodWindow for date boundaries.
- Keep the mobile layout compact. Prioritize Total available, insights and recent activity. Group balances by category with account details on demand. Keep chart filters aligned with dashboard periods.
- Keep amounts at two decimal places. Mask money only. Preserve actual logged timestamps in the style “Dec 25, 2026 at 12:40 AM”. Recover older times from stored event metadata when possible. Never invent a time from a transaction date.
- Keep financial history meaningful. Include balance changes, additions, edits, payments, deletions and restores. Exclude display preferences. Keep rows concise with actions inside details.
- Prefer practical, lightly witty insights grounded in real totals. Quick entry uses local parsing and a confirmation step. Avoid sending financial text to external models.
- Keep hosting and normal use within free allowances. Discuss any new cost, permission or external service before adoption.

## Money rules

**Total available** = current wallet balances + unassigned balance − outstanding card debt. This is an all-time balance. A period filter changes period flow, not account ownership. Include opening debt once. Use integer cents for sums.

**Spendable** excludes positive balances reserved as savings or locked deposits. A goal target, pending bill or estimated interest does not move cash. Goal progress alone creates no transfer. Checking off a task changes status. Use the bill payment action to record spending.

| Example with sample amounts | Expected result |
| --- | --- |
| Start with ₱1,000.00 cash and ₱200.00 card debt | ₱800.00 available |
| Charge a ₱100.00 purchase | ₱700.00 available and ₱300.00 owed. Record one expense. |
| Pay ₱150.00 from cash | ₱850.00 cash and ₱150.00 owed. Available stays ₱700.00. |

Reconcile against a bank’s displayed balance. Classify real earnings as interest, cashback or other income and fees as expenses. Use a correction for a bookkeeping difference without creating income or spending. Deposit projections use simple interest and actual days over 365 with tax settings. Confirm credited amounts against the bank. There is no direct bank feed.

## Data boundaries

- Browser storage is specific to the origin and browser profile. Installed apps may be isolated. Local saves can precede cloud confirmation.
- Sheets sync owns the source workbook’s data table and hidden _sync payload. Keep the original Sheet1 and _sync intact. Reports belong in a separate spreadsheet. Never place report tabs back in the source.
- Drive file storage has its own deployment and upload key. A reference to a file cannot recover deleted file bytes.
- Keep identifying details, real balances, private URLs and secrets out of this public repository. Preserve manual Apps Script deployment until automation is deliberately enabled and verified.

## Decision provenance

AI drafts raise review questions. Short plain English Decision and Plan trailers ending in a period are listed separately with their source commits. Only owner-confirmed decisions belong in the permanent product rules. Private discussions are outside the workflow's inputs.

<!-- jk:auto:start -->
## Financial logic references

Generated from main through [8a6230a](https://github.com/shuakyle/jk-budget-tracker/commit/8a6230a045ebcad4b26be9a7e624ec0e312787c2). [Workflow](.github/workflows/docs.yml)

Each link tracks the source section up to the next peer function. Review the diff before inferring a change in policy.

- `walletBalances` section last edited in [1c97bcd](https://github.com/shuakyle/jk-budget-tracker/commit/1c97bcd31aff3d96478d23c22a4c857c664d9cfb)
- `getPeriodWindow` section last edited in [8945f9f](https://github.com/shuakyle/jk-budget-tracker/commit/8945f9f328e50dedc4c4dd3d90890cbd2f184df9)
- `scaledBudget` section last edited in [8945f9f](https://github.com/shuakyle/jk-budget-tracker/commit/8945f9f328e50dedc4c4dd3d90890cbd2f184df9)
- `getPeriodStats` section last edited in [8945f9f](https://github.com/shuakyle/jk-budget-tracker/commit/8945f9f328e50dedc4c4dd3d90890cbd2f184df9)
- `interestData` section last edited in [1c97bcd](https://github.com/shuakyle/jk-budget-tracker/commit/1c97bcd31aff3d96478d23c22a4c857c664d9cfb)
- `goal` section last edited in [b701e08](https://github.com/shuakyle/jk-budget-tracker/commit/b701e0896057a7cf3be7b3b3fd3a5eb887c8c1a9)

**Decision notes from recent commits**

- [d39f36e](https://github.com/shuakyle/jk-budget-tracker/commit/d39f36e6844e4094091513fdb7c60279931fb8c0) — Keep recorded decisions traceable to commits and avoid guessing user intent.
- [e2947dd](https://github.com/shuakyle/jk-budget-tracker/commit/e2947dd511f75e38b619c8fcba9d5848d2879098) — Keep the five draft notes focused on the latest change and reject malformed text.
- [b39c969](https://github.com/shuakyle/jk-budget-tracker/commit/b39c9698f5f4bb68f6a83e5b9a58b5bb734ae6b9) — Avoid paid inference and isolate AI from private financial data and write access.

> **AI draft · Decision review question** — Does this change aim to streamline the process or reduce complexity?
<!-- jk:auto:end -->
