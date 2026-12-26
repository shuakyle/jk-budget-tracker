"""Update only the bound tracker project and its existing web app."""
import json
import os
import re
import sys
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlencode
from urllib.error import HTTPError

def require(ok, message):
    if not ok:
        raise SystemExit(message)

def request(req):
    with urlopen(req, timeout=45) as response:
        return json.load(response)

def deploy(config, source):
    script, deployment = config['script'], config['deployment']
    require(all(re.fullmatch(r'[\w-]+', x) for x in (script, deployment)), 'Check both IDs.')
    token = request(Request('https://oauth2.googleapis.com/token', urlencode({
        'grant_type':'refresh_token', **{k:config[k] for k in ('client_id','client_secret','refresh_token')}
    }).encode()))['access_token']

    def api(path='', method='GET', body=None):
        return request(Request('https://script.googleapis.com/v1/projects/'+script+path,
            method=method, data=None if body is None else json.dumps(body).encode(),
            headers={'Authorization':'Bearer '+token, 'Content-Type':'application/json'}))

    target = '/deployments/'+deployment
    require(api().get('parentId'), 'Expected a spreadsheet-bound project.')
    current = api(target)
    require(any(x['entryPointType']=='WEB_APP' for x in current['entryPoints']), 'Expected a web app.')
    old = current['deploymentConfig']
    def read(path):
        files = [{k:file[k] for k in ('name','type','source')} for file in api(path)['files']]
        code = [f for f in files if f['type']=='SERVER_JS']
        require(len(code)==1 and len(files)==2 and any(f['name']=='appsscript' and f['type']=='JSON' for f in files),
                'Expected just one script and its manifest. Review project manually.')
        require(all(k in code[0]['source'] for k in ('_sync','SpreadsheetApp','doPost','doGet')),
                'Unrecognized Sheets project. Stopping.')
        return sorted(files,key=lambda f:f['name']), code[0]
    files, code = read('/content')
    live, active = read('/content?versionNumber='+str(old['versionNumber']))
    require(files==live or code['source'].strip()==source.strip() and
            all(a==b for a,b in zip(files,live) if a['type']=='JSON'),
            'Unpublished Google edits detected. Review and reconcile before deploying.')
    if active['source'].strip()==source.strip():
        print('Already deployed.')
        return
    code['source']=source
    if files!=live and active['source']!=source:
        api('/content','PUT',{'files':files})
    require(read('/content')[0]==files, 'Saved content differs. Deployment stopped.')
    version=api('/versions','POST',{'description':'GitHub Sheets sync'})['versionNumber']
    require(read('/content?versionNumber='+str(version))[0]==files and api(target)['deploymentConfig']==old,
            'Concurrent change detected. Deployment stopped.')
    api(target,'PUT',{'deploymentConfig':dict(old,versionNumber=version)})
    require(api(target)['deploymentConfig']['versionNumber']==version,'Verify deployment manually.')
    print('Verified Sheets version',version,'Previous version',old['versionNumber'])

if __name__=='__main__':
    require(os.getenv('JK_SHEETS_CONFIG'), 'Run the one-time setup in SHEETS-AUTO.md.')
    try:
        deploy(json.loads(os.environ['JK_SHEETS_CONFIG']), Path('SheetsSync.gs').read_text())
    except HTTPError as error:
        sys.exit('Google API HTTP '+str(error.code)+'. Check consent, API access and deployment IDs.')
    except Exception as error:
        sys.exit('Deployment stopped: '+type(error).__name__)
