"""Registers a new family of scene pictures in the app: python3 wire.py BedtimePicId Bedtime BedtimePic put-pajamas grandma-story good-night
Adds the type to src/content.ts (and to the Pic union) and the route in src/art/Picture.tsx. Safe to run twice."""
import os, sys
SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'src')

def edit(path, fn):
    p = os.path.join(SRC, path); s = open(p).read(); n = fn(s)
    if n != s: open(p, 'w').write(n)

if sys.argv[1] == 'sticker':  # python3 wire.py sticker <id> <pic> <bg> <en> <vi>
    sid, pic, bg, en, vi = sys.argv[2:]
    q = lambda x: x.replace("'", "\\'")
    entry = f"  '{sid}': {{ pic: '{pic}', bg: '{bg}', name: {{ en: '{q(en)}', vi: '{q(vi)}' }} }},\n"
    edit('ui/StickerBadge.tsx', lambda s: s if f"  '{sid}':" in s else s.replace("  'feel-better':", entry + "  'feel-better':", 1))
    sys.exit(print('sticker', sid))
if sys.argv[1] == 'skill':  # python3 wire.py skill <key> <Vietnamese name>
    key, name = sys.argv[2:]
    edit('screens/ParentArea.tsx', lambda s: s if f"'{key}':" in s else s.replace("  'math:count-10':", f"  '{key}': '{name}',\n  'math:count-10':", 1))
    sys.exit(print('skill', key))
typ, module, comp, *ids = sys.argv[1:]

def content(s):
    if f'export type {typ} ' in s: return s
    decl = f"export type {typ} = {' | '.join(repr(i) for i in ids)};\n".replace('"', "'")
    s = s.replace('export type Pic = ', decl + 'export type Pic = ', 1)
    head, rest = s.split('export type Pic = ', 1)
    line, tail = rest.split(';', 1)
    return head + 'export type Pic = ' + line + f' | {typ};' + tail

def picture(s):
    if f"from './{module}'" in s: return s
    s = s.replace('import type { ', f'import type {{ {typ}, ', 1)
    s = s.replace("import { SickPic } from './Sick';", f"import {{ SickPic }} from './Sick';\nimport {{ {comp} }} from './{module}';", 1)
    cond = ' || '.join(f"pic === '{i}'" for i in ids)
    anchor = "  if (pic === 'have-cold'"
    return s.replace(anchor, f'  if ({cond}) return <{comp} id={{pic as {typ}}} className={{className}} />;\n' + anchor, 1)

edit('content.ts', content)
edit('art/Picture.tsx', picture)
print('wired', typ, ids)
