# Automatically deploy Sheets sync

The workflow watches changes to SheetsSync.gs on main. It keeps the existing deployment URL and manifest. It leaves Drive, the upload key and UI-only pushes alone. It requires a single Sheets script file plus the manifest. Back up each device and the existing Google code first.

## Connect once on your laptop

1. Turn on [Google Apps Script API access](https://script.google.com/home/usersettings). In [Google Cloud](https://console.cloud.google.com/apis/library/script.googleapis.com) select or create a project and enable Google Apps Script API.
2. In Google Auth Platform configure your audience and create a **Desktop app** OAuth client. For External testing, add your Google account as a test user. Testing tokens normally expire after seven days. For long-term use, switch to Production if permitted and authorize again. Download the client JSON outside your repo.
3. In the spreadsheet open **Extensions → Apps Script**. Get **Script ID** under Project Settings and **Deployment ID** under Deploy → Manage deployments for the existing web app. Keep both private.
4. Install Python 3 and [GitHub CLI](https://cli.github.com/). In a terminal run the following, changing the last path to your downloaded JSON. On Windows use py instead of python3.

```sh
gh auth login
gh repo clone shuakyle/jk-budget-tracker jk-sync-setup
cd jk-sync-setup
python3 -m pip install google-auth-oauthlib
python3 .github/scripts/connect_sheets.py "/path/to/client.json"
```

5. Paste each ID into the hidden terminal prompt. Authorize as the Google account that owns the deployment. The helper sends the credentials directly to a GitHub Actions secret. Never commit credentials or share them in chat. These permissions cover your accessible Apps Script projects. Only allow trusted contributors to edit workflows and main. Protect main and enable two-factor authentication.
6. Go to [Deploy Sheets sync](https://github.com/shuakyle/jk-budget-tracker/actions/workflows/sheets.yml) → **Run workflow** → main → **Run workflow**. Verify a green run and check for **Synced** on both devices. This first manual run catches up already published changes.

If Google requests new permissions, consent expires or the project reaches the Apps Script version limit, maintenance may be required. Re-run the helper for expired consent. To stop automation disable the workflow, remove JK_SHEETS_CONFIG and revoke the Google grant. To roll back select the previous version in Manage deployments and revert the corresponding GitHub change.
