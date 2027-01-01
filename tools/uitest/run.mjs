// Walks through the "I Can Move!" lesson in Chrome at iPad landscape size and screenshots each step.
import puppeteer from 'puppeteer-core';
import { readFileSync, mkdirSync } from 'node:fs';

const URL = process.argv[2] ?? 'http://localhost:4173/';
const OUT = new globalThis.URL((process.env.OUT||'./shots/'), import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const units = process.argv.slice(3).map((f) => JSON.parse(readFileSync(f, 'utf8')));
let unit, acts, tag;

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1180, height: 820, hasTouch: true, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

// Fast fake speech: the test checks the flow, not the voice.
await page.evaluateOnNewDocument(() => {
  window.__spoken = [];
  const fake = {
    speak(u) {
      window.__spoken.push(`${u.lang}:${u.text}`);
      setTimeout(() => u.onstart?.(), 5);
      setTimeout(() => u.onend?.(), 60);
    },
    cancel() {},
    getVoices: () => [
      { name: 'Samantha', lang: 'en-US', localService: true },
      { name: 'Linh', lang: 'vi-VN', localService: true },
    ],
    onvoiceschanged: null,
  };
  Object.defineProperty(window, 'speechSynthesis', { value: fake });
  window.SpeechSynthesisUtterance = class {
    constructor(t) { this.text = t; }
  };
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let n = 0;
const shot = async (name) => {
  await page.screenshot({ path: `${OUT}${String(++n).padStart(2, '0')}-${tag}-${name}.png` });
};
const click = async (sel) => {
  await page.waitForSelector(sel, { visible: true, timeout: 15000 });
  await page.click(sel);
};
const step = async (label, fn) => {
  try {
    await fn();
    console.log('OK  ', label);
  } catch (e) {
    console.log('FAIL', label, '-', e.message);
    await shot(`FAIL-${label.replace(/\W+/g, '_')}`);
  }
};

async function playUnit(u, ui) {
unit = u; tag = u.id; acts = Object.fromEntries(unit.activities.map((a) => [a.type, a]));
console.log('---', unit.id);
if (ui === 0) {
  await page.goto(URL, { waitUntil: 'networkidle0' });
  // A full run takes longer than a child's daily limit, so the test gets ten hours a day.
  await page.evaluate(() => new Promise((res, rej) => {
    const req = indexedDB.open('tiny-explorers', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('kv');
    req.onsuccess = () => {
      const tx = req.result.transaction('kv', 'readwrite');
      tx.objectStore('kv').put({ langDefault: 'vi', lang: 'vi', langLocked: false, dailyLimitMin: 600, unlockAll: false }, 'settings');
      tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error);
    };
  }));
  if (!process.env.SEED) await page.reload({ waitUntil: 'networkidle0' });
}
if (ui === 0 && process.env.SEED) {
  // Mark earlier units done so the first unit under test is the current one.
  await page.evaluate((ids) => new Promise((res, rej) => {
    const req = indexedDB.open('tiny-explorers', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('kv');
    req.onsuccess = () => {
      const units = Object.fromEntries(ids.map((id) => [id, { activityIndex: 0, completed: true, plays: 1 }]));
      const tx = req.result.transaction('kv', 'readwrite');
      tx.objectStore('kv').put({ progressVersion: 1, units, stickers: [], log: [], usage: { date: new Date().toLocaleDateString('sv-SE'), seconds: 0 } }, 'progress');
      tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error);
    };
  }), process.env.SEED.split(','));
  await page.reload({ waitUntil: 'networkidle0' });
}
if (ui === 0) await step('start screen', async () => {
  await page.waitForSelector('.start');
  await shot('start');
  await click('.start');
});
await step('home screen', async () => {
  await page.waitForSelector('.node.current');
  const label = await page.$eval('.node.current .label', (el) => el.textContent);
  if (label !== unit.title.en) throw new Error(`current node is ${label}, expected ${unit.title.en}`);
  const locked = await page.$$eval('.node.locked .label', (els) => els.map((e) => e.textContent));
  console.log('     locked:', locked.join(', '));
  await shot('home');
  await click('.node.current');
});

// Shortest way through a maze grid ('#' bush, 'S' start, 'G' goal), both ends included.
function mazeRoute(grid) {
  const find = (ch) => { for (let r = 0; r < grid.length; r++) { const c = grid[r].indexOf(ch); if (c >= 0) return [r, c]; } };
  const [s, g] = [find('S'), find('G')];
  const prev = new Map([[s.join(), null]]);
  const q = [s];
  while (q.length) {
    const [r, c] = q.shift();
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n = [r + dr, c + dc];
      if (!grid[n[0]]?.[n[1]] || grid[n[0]][n[1]] === '#' || prev.has(n.join())) continue;
      prev.set(n.join(), [r, c]);
      q.push(n);
    }
  }
  const out = [];
  for (let c = g; c; c = prev.get(c.join())) out.unshift(c);
  return out;
}

const ROOT = { find_it: '.find', sentence_build: '.build', sort: '.sort', story: '.story', tap_explore: '.explore', listen_pick: '.pick', say_it: '.sayit', count_tap: '.count', pattern: '.match', odd_one_out: '.pick', puzzle: '.puzzle', maze: '.maze' };
for (const [ai, act] of unit.activities.entries()) {
  await step(`${act.id} (${act.type})`, async () => {
    await page.waitForSelector(ROOT[act.type], { timeout: 30000 });
    await sleep(300);
    switch (act.type) {
      case 'story':
        for (let i = 0; i < act.pages.length; i++) {
          await shot(`story-p${i + 1}`);
          await click('.nav.next');
          await sleep(250);
        }
        break;
      case 'tap_explore':
        await shot('explore');
        for (const part of act.spots.map((s) => s.part)) {
          await page.$eval(`.part-${part}`, (el) => el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
          await sleep(400);
        }
        await shot('explore-done');
        break;
      case 'listen_pick':
        for (const [i, item] of act.items.entries()) {
          await sleep(400);
          if (i === 0) {
            const wrong = item.options.find((o) => o !== item.answerId);
            await click(`.pick .card[aria-label="${wrong}"]`);
            await sleep(650);
          }
          await shot(`${act.id}-${i + 1}`);
          await click(`.pick .card[aria-label="${item.answerId}"]`);
          await sleep(900);
        }
        break;
      case 'say_it':
        await shot('sayit');
        break;
      case 'count_tap':
        for (const item of act.items) {
          await sleep(400);
          const things = await page.$$('.thing');
          if (things.length !== item.count + (item.minus ?? 0)) throw new Error(`expected ${item.count + (item.minus ?? 0)} objects, got ${things.length}`);
          for (const t of things) {
            await t.click();
            await sleep(150);
          }
          if (item.minus && (await page.$$('.thing.gone')).length !== item.minus) throw new Error('the things taken away are not marked');
          await shot(`count-${item.object}`);
          for (const b of await page.$$('.num')) {
            if ((await b.$eval('.digit', (d) => d.textContent)) === String(item.count)) await b.click();
          }
          await sleep(900);
        }
        break;
      case 'pattern': {
        const [first, second] = act.items;
        await shot('match');
        const ans = first.options.find((o) => o.id === first.answerId);
        const sb = await (await page.$(`.tray .card[data-id="${ans.id}"]`)).boundingBox();
        const slot = await (await page.$('.slot')).boundingBox();
        await page.mouse.move(sb.x + sb.width / 2, sb.y + sb.height / 2);
        await page.mouse.down();
        for (let k = 1; k <= 10; k++) {
          await page.mouse.move(
            sb.x + sb.width / 2 + ((slot.x + slot.width / 2 - sb.x - sb.width / 2) * k) / 10,
            sb.y + sb.height / 2 + ((slot.y + slot.height / 2 - sb.y - sb.height / 2) * k) / 10,
          );
          await sleep(20);
        }
        await page.mouse.up();
        await sleep(1100);
        const ans2 = second.options.find((o) => o.id === second.answerId);
        await click(`.tray .card[data-id="${ans2.id}"]`);
        await sleep(150);
        await click('.slot');
        await sleep(900);
        break;
      }
      case 'find_it':
        for (const [i, item] of act.items.entries()) {
          await sleep(400);
          if (i === 0) {
            const wrong = ['ball', 'book', 'car', 'teddy'].find((t) => t !== item.target);
            await click(`.find [data-target="${wrong}"]`);
            await sleep(650);
            await shot('find');
          }
          await click(`.find [data-target="${item.target}"]`);
          await sleep(900);
        }
        await shot('find-done');
        break;
      case 'sentence_build':
        for (const [i, item] of act.items.entries()) {
          await sleep(500);
          if (i === 0) {
            await click(`.tray.words .word[data-id="${item.cards[2].id}"]`);
            await sleep(650);
          }
          for (const [k, c] of item.cards.entries()) {
            await click(`.tray.words .word[data-id="${c.id}"]`);
            await sleep(250);
            if (i === 0 && k === 1) await shot('build-half');
          }
          await shot(`build-${i + 1}`);
          await sleep(1200);
        }
        break;
      case 'sort': {
        await sleep(400);
        await shot('sort');
        const [first, ...rest] = act.items;
        // drag the first thing into its group
        const tb = await (await page.$(`.sort-thing[data-id="${first.id}"]`)).boundingBox();
        const gb = await (await page.$(`.bin[data-group="${first.group}"]`)).boundingBox();
        await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
        await page.mouse.down();
        for (let k = 1; k <= 10; k++) {
          await page.mouse.move(tb.x + tb.width / 2 + ((gb.x + gb.width / 2 - tb.x - tb.width / 2) * k) / 10, tb.y + tb.height / 2 + ((gb.y + gb.height / 2 - tb.y - tb.height / 2) * k) / 10);
          await sleep(20);
        }
        await page.mouse.up();
        await sleep(500);
        // one wrong group by tapping, then the rest right by tapping
        const wrongGroup = act.groups.find((g) => g.id !== rest[0].group).id;
        await click(`.sort-thing[data-id="${rest[0].id}"]`);
        await sleep(150);
        await click(`.bin[data-group="${wrongGroup}"]`);
        await sleep(700);
        for (const t of rest) {
          await click(`.sort-thing[data-id="${t.id}"]`);
          await sleep(150);
          await click(`.bin[data-group="${t.group}"]`);
          await sleep(300);
          if (t === rest[2]) await shot('sort-half');
        }
        await shot('sort-done');
        await sleep(400);
        break;
      }
      case 'puzzle':
        for (const [i, item] of act.items.entries()) {
          await page.waitForSelector('.puzzle-piece[data-piece="0"]', { visible: true, timeout: 15000 });
          await sleep(400);
          if (i === 0) {
            await shot('puzzle');
            // one wrong place by tapping: piece 1 into place 0
            await click('.puzzle-piece[data-piece="1"]');
            await sleep(150);
            await click('.puzzle-slot[data-slot="0"]');
            await sleep(700);
          }
          // drag piece 0 into its place
          const pb = await (await page.$('.puzzle-piece[data-piece="0"]')).boundingBox();
          const sb = await (await page.$('.puzzle-slot[data-slot="0"]')).boundingBox();
          const [ax, ay, bx, by] = [pb.x + pb.width / 2, pb.y + pb.height / 2, sb.x + sb.width / 2, sb.y + sb.height / 2];
          await page.mouse.move(ax, ay);
          await page.mouse.down();
          for (let k = 1; k <= 10; k++) {
            await page.mouse.move(ax + ((bx - ax) * k) / 10, ay + ((by - ay) * k) / 10);
            await sleep(20);
          }
          await page.mouse.up();
          await sleep(400);
          if (i === 0) await shot('puzzle-half');
          for (let p = 1; p < item.pieces; p++) {
            await click(`.puzzle-piece[data-piece="${p}"]`);
            await sleep(150);
            await click(`.puzzle-slot[data-slot="${p}"]`);
            await sleep(300);
          }
          await shot(`puzzle-${i + 1}-done`);
          await page.waitForFunction(() => !document.querySelector('.puzzle-board.complete'), { timeout: 15000 }).catch(() => {});
        }
        break;
      case 'maze':
        for (const [i, item] of act.items.entries()) {
          await page.waitForSelector('.maze-board:not(.won)', { timeout: 15000 });
          await sleep(400);
          const way = mazeRoute(item.grid);
          const center = async ([r, c]) => {
            const b = await (await page.$(`.maze-cell[data-cell="${r}-${c}"]`)).boundingBox();
            return [b.x + b.width / 2, b.y + b.height / 2];
          };
          if (i === 0) {
            await shot('maze');
            // bump into a bush next to the start three times: the way lights up
            const [sr, sc] = way[0];
            const bush = [[sr + 1, sc], [sr, sc + 1], [sr - 1, sc], [sr, sc - 1]].find(([r, c]) => item.grid[r]?.[c] === '#');
            if (bush) {
              for (let k = 0; k < 3; k++) {
                await click(`.maze-cell[data-cell="${bush[0]}-${bush[1]}"]`);
                await sleep(750);
              }
              if (!(await page.$('.maze-cell.way'))) throw new Error('no hint after three bumps');
              await shot('maze-hint');
            }
            // then drag Momo along the whole way with one finger
            const pts = [];
            for (const cell of way) pts.push(await center(cell));
            await page.mouse.move(...pts[0]);
            await page.mouse.down();
            for (let k = 1; k < pts.length; k++) {
              for (let j = 1; j <= 4; j++) {
                await page.mouse.move(pts[k - 1][0] + ((pts[k][0] - pts[k - 1][0]) * j) / 4, pts[k - 1][1] + ((pts[k][1] - pts[k - 1][1]) * j) / 4);
                await sleep(15);
              }
              if (k === Math.floor(pts.length / 2)) await shot('maze-half');
            }
            await page.mouse.up();
          } else {
            for (const [r, c] of way.slice(1)) {
              await click(`.maze-cell[data-cell="${r}-${c}"]`);
              await sleep(120);
            }
          }
          await page.waitForSelector('.maze-board.won', { timeout: 5000 });
          await shot(`maze-${i + 1}-done`);
          await page.waitForFunction(() => !document.querySelector('.maze-board.won'), { timeout: 15000 }).catch(() => {});
        }
        break;
      case 'odd_one_out':
        for (const [i, item] of act.items.entries()) {
          await sleep(400);
          if (i === 0) await shot('odd');
          const ans = item.options.find((o) => o.id === item.answerId);
          await click(`.pick .card[data-id="${ans.id}"]`);
          await sleep(900);
        }
        break;
    }
    // When the next activity shares this root selector, let this one hand over first.
    const next = unit.activities[ai + 1];
    if (next && ROOT[next.type] === ROOT[act.type]) await sleep(1500);
  });
  if (ai === 0) {
    await step('resume after reload lands on the 2nd activity', async () => {
      await page.reload({ waitUntil: 'networkidle0' });
      await click('.start');
      await click('.node.current');
      await page.waitForSelector(ROOT[unit.activities[1].type], { timeout: 5000 });
    });
    await step('speaker button shows the question as a caption', async () => {
      await sleep(600);
      await click('button[aria-label="Listen again"]');
      await page.waitForSelector('.lesson .caption b', { timeout: 4000 });
      const text = await page.$eval('.lesson .caption b', (el) => el.textContent);
      if (!text) throw new Error('empty caption');
      console.log('     caption:', text);
      await sleep(1500);
      console.log('     caption lines:', await page.$$eval('.lesson .caption p', (ps) => ps.map((p) => p.querySelector('b').textContent).join(' | ')));
      await shot('caption');
      await page.$eval('.stage', (el) => el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
      await page.waitForFunction(() => !document.querySelector('.lesson .caption'), { timeout: 2000 });
    });
    await step('broom starts this lesson again', async () => {
      await click('.restart-btn');
      await page.waitForSelector('.restart-ask', { timeout: 2000 });
      await shot('restart-ask');
      await click('.restart-choices .no');
      await page.waitForFunction(() => !document.querySelector('.restart-ask'), { timeout: 2000 });
      await page.waitForSelector(ROOT[unit.activities[1].type], { timeout: 2000 });
      await click('.restart-btn');
      await click('.restart-choices .yes');
      await page.waitForSelector('.story', { timeout: 4000 });
      if ((await page.$$eval('.steps i.done', (els) => els.length)) !== 0) throw new Error('steps not reset');
      for (let i = 0; i < unit.activities[0].pages.length; i++) {
        await sleep(250);
        await click('.nav.next');
      }
      await page.waitForSelector(ROOT[unit.activities[1].type], { timeout: 8000 });
    });
  }
}

await step('reward + sticker', async () => {
  await page.waitForSelector('.reward', { timeout: 8000 });
  await sleep(1000);
  await shot('reward');
  await click('.big-home');
  await page.waitForFunction((n) => document.querySelectorAll('.home .album .sticker').length >= n, { timeout: 5000 }, ui + 1);
  await page.waitForSelector('.home .album .sticker', { timeout: 5000 });
  await shot('home-with-sticker');
});

await step('tap the new sticker on the shelf', async () => {
  const sel = `.home .album .sticker[data-sticker="${unit.sticker}"]`;
  await page.$eval(sel, (el) => el.scrollIntoView({ inline: 'center' }));
  await sleep(300);
  await click(sel);
  await page.waitForSelector(`${sel}.tapped`, { timeout: 2000 });
  await sleep(250);
  await shot('sticker-tap');
});

}
for (const [i, u] of units.entries()) await playUnit(u, i);
await step('parent area after 3 s hold', async () => {
  const g = await (await page.$('.parent-gate')).boundingBox();
  await page.mouse.move(g.x + g.width / 2, g.y + g.height / 2);
  await page.mouse.down();
  await sleep(3300);
  await page.mouse.up();
  await page.waitForSelector('.parent-panel', { timeout: 3000 });
  await shot('parent');
  await page.$eval('.parent-panel', (el) => el.scrollTo(0, el.scrollHeight));
  await sleep(200);
  await shot('parent-bottom');
});
await step('learn the level again from the parent area', async () => {
  page.once('dialog', (d) => d.accept());
  await click(`.parent-panel .restart button[data-level="${unit.level}"]`);
  await sleep(300);
  await click('.parent-panel .close');
  await page.waitForSelector('.home', { timeout: 3000 });
  await sleep(300);
  if (await page.$(`.album .sticker[data-sticker="${unit.sticker}"]`)) throw new Error('the sticker is still on the shelf');
  const done = await page.$$eval('.node', (els, title) => els.find((el) => el.querySelector('.label')?.textContent === title)?.classList.contains('done'), unit.title.en);
  if (done) throw new Error('the lesson still has its star');
  await shot('level-restarted');
});

const spoken = await page.evaluate(() => window.__spoken);
console.log('spoken lines:', spoken.length);
console.log('sample:', spoken.slice(0, 6).join(' | '));
console.log('errors:', errors.length ? errors : 'none');
await browser.close();
