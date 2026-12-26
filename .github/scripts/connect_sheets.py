"""Run locally with the Google desktop client JSON outside the repository."""
import json
import subprocess
import sys
from getpass import getpass
from google_auth_oauthlib.flow import InstalledAppFlow

repo='shuakyle/jk-budget-tracker'
subprocess.run(['gh','auth','status'],check=True)
script=getpass('Sheets script ID (hidden): ').strip()
deployment=getpass('Existing web app deployment ID (hidden): ').strip()
flow=InstalledAppFlow.from_client_secrets_file(sys.argv[1], scopes=[
    'https://www.googleapis.com/auth/script.projects',
    'https://www.googleapis.com/auth/script.deployments'], autogenerate_code_verifier=True)
credentials=flow.run_local_server(host='127.0.0.1',port=0,prompt='consent',authorization_prompt_message='Authorize in your browser.')
if not credentials.refresh_token:
    sys.exit('Google did not issue offline access.')
secret=dict(script=script,deployment=deployment,client_id=credentials.client_id,
            client_secret=credentials.client_secret,refresh_token=credentials.refresh_token)
subprocess.run(['gh','secret','set','JK_SHEETS_CONFIG','--repo',repo],
               input=json.dumps(secret),text=True,check=True)
print('Connected. Run Deploy Sheets sync in GitHub Actions for the initial update.')
