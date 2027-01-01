"""Bumps the app version, writes the release notes and adds a README line: python3 tools/release.py 0.61.0 "<vi notes>" "<en notes>" "<README sentence>" """
import json, sys
ver, vi, en, readme = sys.argv[1:]
j = json.load(open('package.json')); j['version'] = ver
open('package.json', 'w').write(json.dumps(j, indent=2, ensure_ascii=False) + '\n')
json.dump({'vi': vi, 'en': en}, open('release-notes.json', 'w'), ensure_ascii=False, indent=2)
s = open('README.md').read()
if readme and readme not in s:
    key = 'đếm đến 20).'
    i = s.index(key, s.index('Level 3 – Bloom (bé 5 tuổi')) + len(key)
    # later lessons are appended after the last Level 3 sentence of the paragraph
    end = s.index('\n', i)
    s = s[:end] + ' ' + readme + s[end:]
    open('README.md', 'w').write(s)
print('version', ver)
