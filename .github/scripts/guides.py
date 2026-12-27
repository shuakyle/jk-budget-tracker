"""Build bounded source summaries from tracked code and first-parent history."""
from pathlib import Path
import base64
import os
import notes
import re
import subprocess

BOT = 'Refresh generated tracker guides'
START = '<!-- jk:auto:start -->'
END = '<!-- jk:auto:end -->'
URL = 'https://github.com/shuakyle/jk-budget-tracker/commit/'


def git(*args):
    return subprocess.check_output(['git', *args], text=True).strip()


def revision(*paths):
    args = ['log', '--first-parent', '--invert-grep', '--grep=^' + BOT + '$',
            '-1', '--format=%H']
    return git(*args, '--', *paths)


def link(sha):
    return f'[{sha[:7]}]({URL}{sha})'


def update(path, heading, body):
    file = Path(path)
    original = file.read_text()
    key = {'PROJECT_CONTEXT.md': 'Decision', 'ROADMAP.md': 'Plan'}.get(path)
    if key:
        history = git('log', '--first-parent', '-100', '--format=%H %(trailers:key=' + key + ',valueonly)')
        records = []
        for row in history.splitlines():
            commit, _, note = row.partition(' ')
            if re.fullmatch('[a-f0-9]{40}', commit) and re.fullmatch(r"[A-Za-z][A-Za-z ,'-]{10,198}[.]", note):
                records.append(f'- {link(commit)} — {note}')
        if records:
            body += f'\n\n**{key} notes from recent commits**\n\n' + '\n'.join(records[:5])
    if path in drafts:
        body += f'\n\n> **AI draft · {notes.LABELS[path]}** — {drafts[path]}'
    block = f'{START}\n## {heading}\n\n{stamp}\n\n{body}\n{END}'
    if START in original or END in original:
        if original.count(START) != 1 or original.count(END) != 1 or original.index(START) > original.index(END):
            raise ValueError(f'Check generated section markers in {path}')
        result = original.split(START)[0] + block + original.split(END)[1]
    else:
        result = original.rstrip() + '\n\n' + block + '\n'
    if result != original:
        file.write_text(result)


head = revision()
drafts = {}
sha, _, payload = os.getenv('JK_NOTES', '').partition('.')
if sha == head and len(payload) < 2000:
    try:
        drafts = notes.validate(base64.b64decode(payload, validate=True).decode('ascii'))
    except ValueError:
        print('Rejected invalid notes. Continuing with source summaries.')

stamp = f'Generated from main through {link(head)}. [Workflow](.github/workflows/docs.yml)'
source = Path('index.html').read_text()
functions = set(re.findall(r'^\s*(?:async )?function (\w+)\(', source, re.M))
areas = {
    'Dashboard': 'renderBalance renderCharts renderPlan',
    'Transactions': 'renderTransactions openEntryModal parseNaturalInput',
    'Money': 'renderWalletsAndStreams renderCards interestData',
    'Tasks and goals': 'renderTasks goal',
    'History and recovery': 'renderLog renderBin sweepBin',
    'Cloud and files': 'pushToCloud pullFromCloud openReport showFiles uploadCopies',
}
active = {k: [f for f in v.split() if f in functions] for k, v in areas.items()}
inventory = ', '.join(k for k, v in active.items() if v)
# Include newly added views even before the curated feature table is revised.
views = sorted(re.sub(r'(?<!^)([A-Z])', r' \1', f[6:]) for f in functions
               if f.startswith('render') and f not in ('renderAll', 'render'))
update('README.md', 'Current app inventory',
       f'Detected areas in [index.html](index.html) include {inventory}.\n\n'
       + 'View functions cover ' + ', '.join(views) + '.')

mapping = ['- **' + area + '** — ' + ', '.join(f'`{f}`' for f in names)
           for area, names in active.items() if names]
update('AGENTS.md', 'Current code entry points',
       'Look up these functions in index.html. Keep manual edits outside generated markers.\n\n'
       + '\n'.join(mapping))

components = ['index.html', 'manifest.webmanifest', 'SheetsSync.gs', 'DriveAttachments.gs']
versions = {p: revision(p) for p in components if Path(p).exists()}
lines = [f'- [{p}]({p}) last changed in {link(s)}' for p, s in versions.items()]
update('MAINTENANCE.md', 'Source revisions for troubleshooting',
       '\n'.join(lines) + '\n\nCompare these revisions with the active deployments before recovery. Git history cannot verify Google deployments.')

rules = ['walletBalances', 'getPeriodWindow', 'scaledBudget', 'getPeriodStats', 'interestData', 'goal']
refs = []
for name in rules:
    if name in functions:
        # Track the body through the next function at the same indentation.
        match = re.search(r'^([ \t]*)(?:async )?function ' + name + r'\(', source, re.M)
        start = source.count('\n', 0, match.start()) + 1
        following = re.search(r'^' + match[1] + r'(?:async )?function \w+\(', source[match.end():], re.M)
        end = source.count('\n', 0, match.end() + following.start()) if following else len(source.splitlines())
        sha = git('log', '-1', '--format=%H', '--no-patch', '-L', f'{start},{end}:index.html')
        if sha:
            refs.append(f'- `{name}` section last edited in {link(sha)}')
update('PROJECT_CONTEXT.md', 'Financial logic references',
       'Each link tracks the source section up to the next peer function. Review the diff before inferring a change in policy.\n\n' + '\n'.join(refs))

history = git('log', '--first-parent', '--invert-grep', '--grep=^' + BOT + '$',
              '-5', '--format=%H %as %s').splitlines()
rows = []
for item in history:
    sha, date, title = item.split(' ', 2)
    safe = re.sub(r'([^\w\s])', r'\\\1', title[:130])
    rows.append(f'- {date} · {link(sha)} · {safe}')
update('ROADMAP.md', 'Recent changes on main',
       'Commit subjects describe merged work. Verification checkboxes remain separate.\n\n' + '\n'.join(rows))
