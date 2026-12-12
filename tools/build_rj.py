#!/usr/bin/env python3
# draft/rj_*.txt  ->  rj.json   (format: === rNNN | چھپا نمبر ===)
import re, json, glob, sys
pages = {}
for fn in sorted(glob.glob('draft/rj_*.txt')):
    cur = None
    for line in open(fn, encoding='utf-8').read().split('\n'):
        m = re.match(r'^=== r(\d{3})\s*(?:\|\s*(.*?))?\s*(?:===)?\s*$', line)
        if m:
            n = int(m.group(1)); pr = (m.group(2) or '').strip(' =')
            if n not in pages:
                pages[n] = {'r': n, 'pr': pr, 'lines': []}
            elif pr and pr.startswith('(') is False and not pages[n]['pr']:
                pages[n]['pr'] = pr
            cur = n
            continue
        if cur is not None and line.strip():
            pages[cur]['lines'].append(line)
out = []
for n in sorted(pages):
    p = pages[n]
    out.append({'r': n, 'pr': p['pr'], 'text': '\n'.join(p['lines'])})
json.dump({'pages': out}, open('rj.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'pages; last', out[-1]['r'] if out else None)
