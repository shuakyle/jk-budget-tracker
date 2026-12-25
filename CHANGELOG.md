# jk Budget Tracker · Change history

[Live tracker](https://shuakyle.github.io/jk-budget-tracker/) · [GitHub commit history](https://github.com/shuakyle/jk-budget-tracker/commits/main/)

The newest changes appear first. See GitHub commit history for the code behind each update. Dates and times use UTC. This log contains software changes only. Keep personal transactions, credentials and receipts out of this file.

## Scheduled reports

[Daily and monthly summaries](https://github.com/shuakyle/jk-budget-tracker/tree/change-logs) · [Visual changelog](https://shuakyle.github.io/jk-budget-tracker/CHANGELOG.html)

GitHub Actions groups main branch commit titles at 12:12 AM Philippine time. The first run of a month also summarizes the previous month. Skipped runs catch up automatically. No app, receipt or financial data is read. Screenshots are curated separately.

## Published · Credit cards

Add a card nickname, opening debt, credit limit and statement terms. Card purchases count once as expenses. Payments reduce both wallet funds and debt. Minimums and dates are updated manually. Installments are estimates based on the full purchase amount.

## Published · Recently Deleted

Under Activity, restore a transaction, task, wallet or income source and its attachments within 30 days. Deletion reverses the balance change immediately. A separate wallet history shows the reversal. After expiry the app removes record details and keeps a record ID for cleanup on other synced devices.

| Deleted purchase | Restored purchase |
| --- | --- |
| ![Deleted](mockups/recently-deleted.png) | ![Restored](mockups/restored.png) |

## Published · 25 December 2026

| Area | What changed | How to check |
| --- | --- | --- |
| Attachments | Preview optional iPhone HEIC/HEIF photos, other supported images and PDFs up to 20 MB each to expenses, income, tasks, bank accounts, e-wallets, cash, income sources and the monthly budget. | Add a test file, reload and open Files on the record. |
| Backups | Connected uploads use Google storage. JSON includes Drive references and any pending or local files. A separate Apps Script handles uploads and retrieval. | Check the file count in Settings → Data and open the Drive folder to verify uploads. |
| Wallets | Assign an expense, income or bill payment to a wallet. Money shows its current balance. The dashboard counts each transaction once. | Record an expense and check the wallet, dashboard and history. Unassigned transactions only change the overall balance. |
| Financial history | See amounts added to or deducted from banks, previous and new balances, budgets, income, expenses, bills and income sources. Settings toggles, exports, sync notifications and tasks without amounts are excluded. | Toggle charts and check that the history stays unchanged. |
| Insights | Period-specific tips cover top spending categories, daily budget, cash flow and outstanding bills. Calculated locally. | Switch periods and tap Next on the insight card. |
| Quick add | The parser distinguishes Maya wallet entries from dates in May. | Try “Maya 70” and review before saving. |

**Setup** — [Drive and backup guide](DRIVE-SETUP.md). Real Drive uploads require a deployment authorized by the owner. Preview verification used a simulated upload service.

## Mobile walkthrough

Sample transactions and simulated Drive storage. [Open the zoomable gallery](CHANGELOG.html)

| Attach a receipt | Open it in place |
| --- | --- |
| ![Attach a receipt](mockups/quick-add.png) | ![Open it in place](mockups/preview.png) | 
| Review the ₱125.25 coffee purchase, choose BPI Savings and attach a photo before saving. | Tap Files on the entry to view the receipt. Download keeps the original format. |

| Check Google storage | Follow the money |
| --- | --- |
| ![Check Google storage](mockups/drive.png) | ![Follow the money](mockups/wallets.png) | 
| The upload count and available space show whether the file reached Drive. The quota shown here is simulated. | The coffee takes BPI Savings from ₱32,000.00 to ₱31,874.75. |

| Check the deduction | See the monthly impact |
| --- | --- |
| ![Check the deduction](mockups/history.png) | ![See the monthly impact](mockups/dashboard.png) | 
| Financial history pairs the expense with the bank deduction. Settings changes stay out. | The dashboard counts the purchase once. Period insights show where a small cut could save money. |

## Published · 24 December 2026

| Time | Release | Changes |
| --- | --- | --- |
| 19:35 | [Quick add](https://github.com/shuakyle/jk-budget-tracker/commit/72f07fb64595c2c188c315aa134f728603440450) | Moved quick entry and seven manual types to +. Added editable drafts and explicit confirmation. Removed Show and Hide events from history. |
| 19:28 | [Activity](https://github.com/shuakyle/jk-budget-tracker/commit/4286c6f3384de59fd06aceba60964a0a27cfc814) | Added searchable device history, a Transactions tab, activity CSV export and history in JSON backups. |
| 19:15 | [App icons](https://github.com/shuakyle/jk-budget-tracker/commit/10757364458e08d4c8c194f065e6a46c870d41cd) | Added browser, Apple and Android icons and a web app manifest. |
| 19:07 | [Balance and charts](https://github.com/shuakyle/jk-budget-tracker/commit/391d8f509d15bd70fdc993cc00147a6a0fdc4baa) | Removed the opening adjustment. Total available uses starting wallets plus income minus expenses. Updated chart filters and local dates. |
| 18:56 | [Privacy and breakdown](https://github.com/shuakyle/jk-budget-tracker/commit/1daf256a1e91b3d3b750f68a103b2f9013c04957) | Kept dates and time visible in privacy mode and added a balance breakdown. |
| 18:42 | [Dashboard](https://github.com/shuakyle/jk-budget-tracker/commit/13a25d35c2cfa24fca861e593dec3a0c35112c86) | Introduced Total available, two-decimal currency formatting and per-page and global privacy controls. |

Earlier uploads are available in [GitHub history](https://github.com/shuakyle/jk-budget-tracker/commits/main/).
