"""Review lessons: one after every 5 lessons of a level, built from those 5 lessons.

Run it again after adding or moving lessons: it removes the old review lessons from the
manifest and puts fresh ones back in place. Each review takes, from the 5 lessons before it:
one story page, one listen-and-pick question, three say-it lines, a sentence or two to build,
one pattern game and two counting questions.
"""
import copy, json, os
from lib import ROOT, t

EVERY = 5


def load(entry):
    return json.load(open(f"{ROOT}/{entry['path']}"))


def act(unit, aid):
    return next((a for a in unit['activities'] if a['id'] == aid), None)


def review_unit(level, n, no, lessons):
    units = [load(e) for e in lessons]
    names = ', '.join(u['title']['en'] for u in units)
    # Story: a hello page, then the first real page of each lesson.
    en_n, vi_n = {5: ('five', 'năm'), 4: ('four', 'bốn'), 3: ('three', 'ba'), 2: ('two', 'hai')}[len(units)]
    pages = [{'pose': 'wave', 'text': t(f"Let's remember! We learned {en_n} lessons. Can you say them with me?",
                                         f'Mình cùng ôn lại nhé! Bọn mình đã học {vi_n} bài. Bạn nói cùng tớ nhé!')}]
    for u in units:
        st = act(u, 'story')
        if st and len(st['pages']) > 1:
            pages.append(copy.deepcopy(st['pages'][1]))
    pages.append({'pose': 'clap', 'text': t('You remember so much! Now let us play.', 'Bạn nhớ nhiều quá! Giờ mình cùng chơi nhé.')})
    acts = [{'id': 'story', 'type': 'story', 'skill': 'listening', 'pages': pages}]

    picks = [copy.deepcopy(act(u, 'pick')['items'][0]) for u in units if act(u, 'pick')]
    if picks:
        acts.append({'id': 'pick', 'type': 'listen_pick', 'skill': 'listening:review',
                     'instruction': t('Listen and tap the right picture.', 'Bé nghe và chạm vào tranh đúng nhé!'), 'items': picks})

    builds = [copy.deepcopy(act(u, 'build')['items'][0]) for u in units if act(u, 'build')]
    builds.sort(key=lambda it: -len(it['cards']))  # the test runner needs 3+ cards in the first item
    if len(builds) >= 2:
        acts.append({'id': 'build', 'type': 'sentence_build', 'skill': 'grammar:sentence',
                     'instruction': t('Tap the cards in order to make the sentence.', 'Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),
                     'items': builds[:3]})

    lines = [copy.deepcopy(act(u, 'say')['lines'][0]) for u in units if act(u, 'say')]
    lines = lines[::2][:3]  # three lines are enough to say in one go
    if lines:
        acts.append({'id': 'say', 'type': 'say_it', 'skill': 'speaking',
                     'instruction': t('Listen and say it with Momo.', 'Bé nghe rồi nói theo Momo nhé!'), 'lines': lines})

    for u in reversed(units):
        game = next((a for a in u['activities'] if a['type'] in ('pattern', 'odd_one_out') and len(a.get('items', [])) >= 2), None)
        if game:
            game = copy.deepcopy(game)
            acts.append(game)
            break

    counts = [copy.deepcopy(act(u, 'count')['items'][0]) for u in units if act(u, 'count')]
    if counts:
        acts.append({'id': 'count', 'type': 'count_tap', 'skill': act(units[-1], 'count')['skill'] if act(units[-1], 'count') else 'math:count',
                     'items': [counts[1 % len(counts)], counts[-1]] if len(counts) > 1 else counts})

    # Level 3 sums: one adding and one taking-away item from the lessons, when they have them.
    sums = []
    for kind in ('plus', 'minus'):
        for u in units:
            item = next((copy.deepcopy(i) for a in u['activities'] if a['type'] == 'count_tap' for i in a['items'] if kind in i), None)
            if item:
                sums.append(item)
                break
    if sums:
        acts.append({'id': 'sums', 'type': 'count_tap', 'skill': 'math:add-10', 'items': sums})

    uid = f'L{level}-review-r{n}'
    pats = [u['patterns'][0] for u in units if u.get('patterns')]
    vocab = sorted({v for u in units for v in u.get('vocab', [])})[:16]
    unit = {'schemaVersion': 1, 'id': uid, 'level': level, 'world': 'review',
            'title': t(f'Review Time {no}', f'Ôn tập {no}'), 'patterns': pats, 'vocab': vocab,
            'sticker': f'review-{level}-{n}',
            'outro': t('Great job! You remember everything. Bye-bye!', 'Giỏi quá! Bạn nhớ hết rồi. Tạm biệt nhé!'),
            'review': [u['id'] for u in units], 'activities': acts}
    path = f'content/L{level}/review/r{n}/unit.json'
    os.makedirs(os.path.dirname(f'{ROOT}/{path}'), exist_ok=True)
    json.dump(unit, open(f'{ROOT}/{path}', 'w'), ensure_ascii=False, indent=2)
    print('wrote', path, '←', names)
    return {'id': uid, 'level': level, 'world': 'review', 'title': unit['title'], 'path': path,
            'sticker': unit['sticker'], 'review': True}


TAIL = {1, 3}  # these levels end with a review of their leftover lessons
mp = f'{ROOT}/content/manifest.json'
m = json.load(open(mp))
lessons = [e for e in m['units'] if not e.get('review')]
out = []
no = 0  # titles count on across levels, so no two review lessons share a name
for level in sorted({e['level'] for e in lessons}):
    group = [e for e in lessons if e['level'] == level]
    for i, e in enumerate(group, 1):
        out.append(e)
        if i % EVERY == 0:
            no += 1
            out.append(review_unit(level, i // EVERY, no, group[i - EVERY:i]))
    # Levels listed in TAIL also get a review of the last lessons that did not make a full five.
    left = len(group) % EVERY
    if level in TAIL and left >= 2:
        no += 1
        out.append(review_unit(level, len(group) // EVERY + 1, no, group[-left:]))
m['units'] = out
# The content version stays whatever the last lesson script set.
json.dump(m, open(mp, 'w'), ensure_ascii=False, indent=2)
print(len(out), 'units,', sum(1 for e in out if e.get('review')), 'reviews')
