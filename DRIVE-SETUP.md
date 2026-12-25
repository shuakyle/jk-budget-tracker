# Save and verify budget attachments

## Choose a photo on iPhone

Use Photo Library or Files. The tracker stores the file supplied by the picker. To preserve HEIC when Photos offers a converted image, choose the original through Files. The viewer tries native image support first and can load a decoder for HEIC and HEIF. Conversion for display happens on the device. Use Download for the original or if a PDF cannot display in your browser.

## Save and check a file

1. Tap **+**, review an entry, choose an image or PDF up to 20 MB per file, then **Confirm & save**. For an existing record, use **+ Attach** or **Files**. For the monthly budget, open **Edit budget**.
2. Reload and use **Files** on the record to preview or download the saved file. **Settings → Data** shows the device total.
3. Choose **Backup JSON** and save the download somewhere private outside your browser, such as Files or a private Drive folder. The filename includes the number of files. The backup contains private financial data, history, local file contents, Drive references and any configured Sheets URL. Keep it out of GitHub. The separate Drive upload key stays on the device.
4. Repeat after adding files and before clearing site data, removing the app or changing devices. **Restore JSON** replaces current records and history. Backups containing files replace the local file collection too. Back up the destination first.

## Save originals to Google Drive

Use a separate Apps Script project for uploads. Keep the existing Sheets project and its URL unchanged. Connect the live app on each trusted device.

**Already deployed the attachment script?** Replace the code in the same standalone project with the latest version. Save, then use Deploy → Manage deployments → Edit → New version → Deploy. Keep the existing folder, key and URL. Reconnect and follow step 7.

1. On a laptop, sign in to the intended Google account and open [a new Apps Script project](https://script.google.com/home/projects/create). Name it **jk Budget Attachments**.
2. Replace the starter code with [DriveAttachments.gs](DriveAttachments.gs) or use **Settings → Google Drive → Set up private file backups → Copy Drive script** in the tracker. Save.
3. Select **setupDrive** in the function menu and click **Run**. Review the Drive permissions and authorize your own script. This creates **jk Budget Attachments** in My Drive. Keep the folder private.
4. Open **Project Settings → Script Properties**. Refresh if necessary. Copy the value named **uploadKey**. Never put this key in the public HTML, repository or a screenshot. Anyone with the key and web app URL can use your quota and read attachments with their matching identifiers.
5. Select **Deploy → New deployment → Web app**. Choose **Execute as Me** and **Who has access Anyone**. Deploy and copy the URL ending in **/exec**. If your organization prevents this, use private JSON backups instead.
6. On each trusted device, paste the new URL and key in **Settings → Google Drive**. Select **Connect & back up files**. This uploads all local attachments, including existing ones. The connection is separate from Sheets and saved in this browser.
7. Add a sample photo. Check that the backed-up count includes the file, tap **Open jk Budget Attachments** and open the file in Drive to confirm. Files use a unique prefix followed by the original filename. If a file remains local, keep the app open and tap **Retry pending uploads** when online.

## Storage and recovery

The Google storage meter reflects the connected account at the last check. Other Google services may share that allowance. The tracker limits each upload to 20 MB. Google service limits may also apply. The browser needs temporary space while uploading. Without a connection, files stay local and use browser storage. If Drive is full, free space and retry before clearing browser data.

On another device, back up the destination first, restore your JSON and connect the same attachment script. Check Files on a known entry. Keep separate copies of irreplaceable originals.

## What stays where

- Google Sheets sync now includes financial records and activity history. Files and their links still require JSON transfer. See [Sheets update](SHEETS-UPDATE.md).
- Drive holds the originals. After a confirmed upload, the browser retains a reference. You need internet and the same Drive connection to view the file. A JSON backup does not duplicate Drive originals. Keep the folder and file names intact. It does not automatically rebuild file links on a second device. Use Backup JSON and Restore JSON to transfer records with their attachments.
- Drive status records the last successful upload. Moving or deleting files directly in Drive does not change that status. Check the folder periodically.
- Deleting an entry moves it and its files to Activity → Recently Deleted for 30 days. Restore there to reverse deletion. After expiry the app removes the record and local files when open. The updated script moves attached Drive files to Google Drive Trash when the device holding their links is online and connected. Google applies its own Trash retention. Upgrade the existing script as described above. Older scripts cannot perform cleanup. Keep the app data until cleanup succeeds. Independent JSON backups remain unchanged. Removing a single file manually bypasses Recently Deleted and leaves Drive originals intact. Start Fresh clears device records and local files. Neither action deletes Drive copies.
- Disconnect stops new uploads on this device. To revoke a compromised key, remove the uploadKey property, run setupDrive again and reconnect trusted devices with the new value.
