#!/usr/bin/env python3
# draft/gh_*.txt  ->  gh.json
# فارمیٹ:  === sNNN | چھپے صفحے A-B ===   پھر  [AR] عربی متن  اور  [UR] اردو ترجمہ
import re, json, glob
pages = {}
for fn in sorted(glob.glob('draft/gh_*.txt')):
    cur = None; sec = None
    for line in open(fn, encoding='utf-8').read().split('\n'):
        m = re.match(r'^=== s(\d{3})\s*(?:\|\s*(.*?))?\s*(?:===)?\s*$', line)
        if m:
            cur = int(m.group(1)); sec = None
            pages.setdefault(cur, {'s': cur, 'pr': (m.group(2) or '').strip(' ='), 'ar': [], 'ur': []})
            continue
        if cur is None: continue
        t = line.strip()
        if t == '[AR]': sec = 'ar'; continue
        if t == '[UR]': sec = 'ur'; continue
        if sec and t: pages[cur][sec].append(line.rstrip())
out = [{'s': n, 'pr': p['pr'], 'ar': '\n'.join(p['ar']), 'ur': '\n'.join(p['ur'])} for n, p in sorted(pages.items())]
json.dump({'pages': out}, open('gh.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'pages; last', out[-1]['s'] if out else None)
