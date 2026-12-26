# Enable simultaneous saves

Wait until the new app version is published before upgrading your live sheet. For a preview, use a separate test spreadsheet and deployment.

1. Save a private **Settings → Backup JSON** on each device. Check that your latest entries are present. If the devices have different unsynced entries, reconcile them before selecting a starting version. Close all old tracker tabs and the installed app.
2. Open the sync spreadsheet and choose **Extensions → Apps Script**. Back up the existing script, then replace the tracker sync code with [SheetsSync.gs](SheetsSync.gs). Leave the separate Drive attachment project and upload key unchanged.
3. Save and select **Deploy → Manage deployments → Edit → New version → Deploy** on the existing web app. Keep the same URL private. Anyone with this URL can read and modify financial data if access is set to Anyone.
4. Refresh both clients. Check that **Auto-sync** is enabled and both use the same Sheets URL. If asked to initialize sync, use **Pull Latest** when the sheet is the complete version. Use **Push Now** only if the device should replace the sheet. Pull that baseline on the other device before entering data.
5. Verify the status on each dashboard. While visible the app checks every 15 seconds and on return. Checks can wait until an editor closes. Pending entries are stored in this browser. Leave the app open online until synced before clearing browser data or reinstalling.

Separate records merge by ID. Retrying an upload preserves IDs. Entering a purchase twice creates two records. If both devices change the same record differently, automatic sync pauses. Back up both versions and reconcile them before choosing a manual push or pull. The new script rejects uploads from older app versions.
