# Update Google Sheets sync

1. Save a private **Settings → Backup JSON** on each device before updating. Close older versions of the tracker. Use the device with your most complete current data first.
2. Open the Google Sheet used for sync. Go to **Extensions → Apps Script**. Save a copy of the existing sync code. Replace the tracker sync code with [SheetsSync.gs](SheetsSync.gs) and save. Leave the separate Drive attachment project alone.
3. Choose **Deploy → Manage deployments → Edit → New version → Deploy** for the existing Sheets web app. Keep the same URL and reserve the hidden _sync sheet for the tracker.
4. Refresh the tracker on each device. Check the records on the first device before using **Push Now**. On the second device, choose **Pull Latest** and compare a known activity time. The new script supports longer histories by dividing large snapshots across cells.

The Sheets web app accepts reads and writes from anyone with its URL if deployed for Anyone. Keep the URL and backups private. The synced data includes financial history. Update all devices before editing because older versions can overwrite history. Entries without a saved timestamp can be corrected in Activity.
