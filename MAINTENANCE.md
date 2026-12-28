# Maintenance and recovery

[Overview](README.md) · [Money rules](PROJECT_CONTEXT.md) · [Roadmap](ROADMAP.md)

## Protect your records first

**If records disappear, pause syncing and keep the original device intact.** Avoid clearing browser data, uninstalling the PWA, resetting the app or using Push Now or Pull Latest until you have preserved each copy.

1. Disconnect affected devices from the network before opening the tracker if possible. Keep any open working session open. Pause automatic sync on each device.
2. Use **Settings → Backup JSON** on each device. Label each private copy with the device and date. Verify the download is nonempty and readable. Keep an additional copy in secure storage.
3. Preserve the source Google spreadsheet separately using Make a copy or version history. Keep the hidden _sync sheet with the visible table. Preserve important Drive originals separately.
4. Treat JSON as sensitive. It can include financial history, sync settings, local file contents and Drive references. Keep your upload key separately in a password manager. CSV and reports are incomplete recovery sources.

## Choose a recovery path

| Symptom | First action |
| --- | --- |
| Empty app after switching devices | Check the exact [live URL](https://shuakyle.github.io/jk-budget-tracker/), browser profile and original Home Screen installation. Look for data on the original device first. |
| Accidental deletion | Open Recently Deleted and restore within 30 days. Verify the original item and open its attachments. Cleanup may run later. After expiry, look for an older private backup. |
| Saved locally or update script warning | Preserve local edits. Check network, sync URL and deployed Sheets version. Follow the deployment steps below before retrying. |
| Devices disagree | Compare backups by record, amount and timestamp. Preserve unique changes on both sides. Resolve conflicting edits before resuming sync. |
| Missing receipt | Check the original browser and Drive account. Verify upload status and open the actual file. Check Drive Trash if needed. A preview or saved link alone does not guarantee recovery. |
| Broken release | Preserve data first, then use the code rollback procedure below. |

### Restore a trusted copy

1. Test **Settings → Restore JSON** in a separate browser profile with the app loaded and network disconnected. Restore can replace records and attachments. Restored settings may reactivate sync. Keep the test profile offline and discard it after testing.
2. Check account totals, card debt, recent entries, goals and a local receipt. Compare against all device copies and the cloud. Reconcile missing transactions once in the chosen master copy. Avoid entering the same transaction on multiple devices.
3. If cloud data is damaged, secure a copy first and inspect version history on the original. Recover a consistent workbook version including _sync. Its timestamp and payload chunks belong together. Editing Sheet1 alone cannot reconstruct sync state.
4. With all other devices paused and backups secured, restore the verified JSON on the intended device offline if needed. Review sync settings before reconnecting. **Push Now** can replace cloud data. Use it only when the device has the complete authoritative copy. **Pull Latest** can replace local data. Use it only when the cloud copy is verified and local changes are safe.
5. Verify totals and latest records on a second device, check Drive files online, then resume automatic sync one device at a time. Stop if a conflict appears.

## How storage works

The browser stores records under `jk_budget_tracker_v1`, merge state under the related `.mergeBase` key, preferences under `jk.visibility.v1` and `jk.drive.v1`, and local attachments in IndexedDB `jk-receipts-v1`. Avoid manually editing these stores. Offline changes can queue while the app is loaded. A fresh offline launch may need network resources.

The Sheets backend stores the sync payload in _sync and refreshes a readable table in the source workbook. Ordinary sync can overwrite that table. Keep manual notes elsewhere. Distinct record IDs allow independent edits to merge. Two separate entries for the same purchase can both survive.

**Settings → Open in Google Sheets** generates or refreshes the separate **JK Budget Tracker · Reports** snapshot. The script property `standalone.id` identifies the report. If export adds tabs to the source, stop exporting and check the deployment. Preserve the source workbook before any cleanup.

## Update Google integrations

A GitHub push alone does not confirm a new Google deployment. Documentation and ordinary interface changes need no Apps Script update.

- **Sheets** — Follow [SHEETS-UPDATE.md](SHEETS-UPDATE.md). Open the original sync spreadsheet → Extensions → Apps Script. Save a copy of the previous code and deployment version. Replace the tracker script with [SheetsSync.gs](SheetsSync.gs), save, then Deploy → Manage deployments → existing web app → Edit → New version → Deploy. Authorize expected permissions. Updating the same deployment preserves the web app URL.
- **Drive** — Follow [DRIVE-SETUP.md](DRIVE-SETUP.md) in the separate Drive project using [DriveAttachments.gs](DriveAttachments.gs). Preserve the existing upload key and deployment unless deliberately rotating credentials. Test with a harmless sample file and verify it opens in Drive.
- **Automation** — The [Sheets workflow](.github/workflows/sheets.yml) needs JK_SHEETS_CONFIG. If authorization is missing, check [SHEETS-AUTO.md](SHEETS-AUTO.md) or deploy manually. Pages publication and script deployment are separate. Keep web app URLs private. Anyone with a publicly accessible sync endpoint URL may be able to read or modify data.

## Preview, publish and roll back

Run `python3 -m http.server 8000 --bind 127.0.0.1` from a clean repository root. Open http://127.0.0.1:8000/ in a separate profile with sample data. No build step is required. Follow [AGENTS.md](AGENTS.md) for checks.

After approval, publish the reviewed commit to main. Verify [Actions](https://github.com/shuakyle/jk-budget-tracker/actions) and the live page. Hard-refresh on desktop or close and reopen the phone app. Avoid clearing storage.

For a regression, find the last working revision in [history](https://github.com/shuakyle/jk-budget-tracker/commits/main/). Review the offending commit and any data migrations. On a clean branch use `git revert <bad-commit>` for a single ordinary commit. Test against a disposable copy and obtain approval before publishing. If a backend changed, restore a compatible Apps Script version through Manage deployments. Verify reading and saving before resuming sync. Reverting code does not restore financial records.

## AI documentation

The read-only draft job downloads checksum-verified Qwen 2.5 1.5B Instruct weights and runs a pinned llama.cpp container without network access. Its prompt uses filtered public commit subjects, optional Decision and Plan trailers and recognized changed file names. Keep all commit metadata public-safe. Never include private records or keys. The model receives no repository mount or Google credentials.

Both jobs require public visibility and use standard Ubuntu runners under GitHub's current free public repository terms. There is no paid inference fallback. If the draft fails, the regular guide refresh can still run. Check Actions → Refresh project guides and rerun on main to retry. To stop both jobs, disable that workflow. Review GitHub pricing before changing visibility or runner type.

<!-- jk:auto:start -->
## Source revisions for troubleshooting

Generated from main through [863ddb3](https://github.com/shuakyle/jk-budget-tracker/commit/863ddb3227b49e47f6894c4c98f3ad8b405073c1). [Workflow](.github/workflows/docs.yml)

- [index.html](index.html) last changed in [863ddb3](https://github.com/shuakyle/jk-budget-tracker/commit/863ddb3227b49e47f6894c4c98f3ad8b405073c1)
- [manifest.webmanifest](manifest.webmanifest) last changed in [1075736](https://github.com/shuakyle/jk-budget-tracker/commit/10757364458e08d4c8c194f065e6a46c870d41cd)
- [SheetsSync.gs](SheetsSync.gs) last changed in [1c97bcd](https://github.com/shuakyle/jk-budget-tracker/commit/1c97bcd31aff3d96478d23c22a4c857c664d9cfb)
- [DriveAttachments.gs](DriveAttachments.gs) last changed in [df991fc](https://github.com/shuakyle/jk-budget-tracker/commit/df991fc2d4e8dcd0b4a7c026cd78d68b16eaa318)

Compare these revisions with the active deployments before recovery. Git history cannot verify Google deployments.

> **AI draft · Suggested verification** — Verify the new feature by ensuring that entries can be added without a review and that the system'segrityisnt.
<!-- jk:auto:end -->
