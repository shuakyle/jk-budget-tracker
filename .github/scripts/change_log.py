"""Summarize deployed main-branch changes. No tracker data or credentials."""
import datetime as dt
import json, re, subprocess
from pathlib import Path
from zoneinfo import ZoneInfo
from collections import Counter

ZONE = ZoneInfo('Asia/Manila')
def build(commits,today):
    days={}
    for stamp,sha,title in commits:
        day=dt.datetime.fromtimestamp(int(stamp),ZONE).date()
        if day>=today: continue
        bucket=days.setdefault(day.isoformat(),[])
        title=' '.join(title.split())
        if not any(x['title']==title for x in bucket):
            bucket.append(dict(title=title,sha=sha))
    months={}
    for month in sorted({d[:7] for d in days},reverse=True):
        if month>=today.isoformat()[:7]:continue
        dates=[d for d in days if d.startswith(month)]
        titles=list(dict.fromkeys(i['title'] for d in dates for i in days[d]))
        themes=Counter()
        for title in titles:
            for theme,pattern in [('Money & cards','card|wallet|balance|money|bank'),('Attachments','file|attachment|drive|receipt'),('History','log|history|activity|delet'),('Dashboard','dashboard|chart|insight|budget'),('Quick add','quick|input|draft'),('Appearance','icon|theme|style|logo')]:
                if re.search(pattern,title,re.I):themes[theme]+=1
        months[month]=dict(days=len(dates),count=len(titles),themes=dict(themes.most_common()),highlights=titles[:4])
    return dict(months=months,days=days)

def write(data):
    folder=Path('generated');folder.mkdir(exist_ok=True)
    (folder/'history.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
    lines=['# jk Budget Tracker · Software updates','Manila time · Completed days only · [Visual changelog](https://shuakyle.github.io/jk-budget-tracker/CHANGELOG.html)','## Month-end summaries']
    def safe(title):return re.sub(r'([^\w\s])',r'\\\1',title)
    for m,r in data['months'].items():
        lines.extend(['### '+m, f"{r['count']} updates over {r['days']} active days", ' · '.join(f'{k} ({v})' for k,v in r['themes'].items()),'\n'.join('- '+safe(t) for t in r['highlights'])])
    lines.append('## Daily summaries')
    for d,items in sorted(data['days'].items(),reverse=True):
        lines.extend(['### '+d,'\n'.join(f"- [{safe(i['title'])}](https://github.com/shuakyle/jk-budget-tracker/commit/{i['sha']})" for i in items)])
    (folder/'README.md').write_text('\n\n'.join(lines)+'\n')

if __name__=='__main__':
    raw=subprocess.check_output(['git','log','--first-parent','--invert-grep','--grep=^Refresh generated tracker guides$','--format=%ct%x09%H%x09%s'],text=True)
    write(build((line.split('\t',2) for line in raw.splitlines()),dt.datetime.now(ZONE).date()))
