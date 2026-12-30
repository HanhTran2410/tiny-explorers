import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Momo } from '../art/Momo';
import { Picture } from '../art/Picture';
import type { MazeActivity } from '../content';
import { say, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, type ActivityProps } from './kit';

type Cell = [number, number];
// Bumping into bushes this many times shows the way to the goal.
const BUMPS_FOR_HINT = 3;
// Sliding along a bush fires many moves; one bump per bush per this long.
const BUMP_REPEAT_MS = 700;

const key = ([r, c]: Cell) => `${r}-${c}`;
const same = (a: Cell, b: Cell) => a[0] === b[0] && a[1] === b[1];

function find(grid: string[], ch: string): Cell {
  for (let r = 0; r < grid.length; r++) {
    const c = grid[r].indexOf(ch);
    if (c >= 0) return [r, c];
  }
  throw new Error(`Maze has no '${ch}'`);
}

/** The shortest way from one square to another along the path, both ends included. */
function route(grid: string[], from: Cell, to: Cell): Cell[] {
  const prev = new Map<string, Cell | null>([[key(from), null]]);
  const queue: Cell[] = [from];
  while (queue.length) {
    const cur = queue.shift()!;
    if (same(cur, to)) break;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n: Cell = [cur[0] + dr, cur[1] + dc];
      if (grid[n[0]]?.[n[1]] === undefined || grid[n[0]][n[1]] === '#' || prev.has(key(n))) continue;
      prev.set(key(n), cur);
      queue.push(n);
    }
  }
  const out: Cell[] = [];
  for (let c: Cell | null | undefined = to; c; c = prev.get(key(c))) out.unshift(c);
  return out;
}

/** Momo's face, the marker the child moves through the maze. */
function MomoFace() {
  return (
    <svg viewBox="36 44 128 128" className="maze-momo-face" aria-label="Momo">
      <Momo pose="stand" asGroup />
    </svg>
  );
}

/**
 * Maze: walk Momo to the goal. Drag a finger along the path, or tap a square in a straight line from Momo.
 * Going back over the trail takes Momo back. Bumping into bushes three times lights up the way.
 */
export function Maze({ act, onDone }: ActivityProps<MazeActivity>) {
  const { log } = useLesson();
  const [index, setIndex] = useState(0);
  const item = act.items[index];
  const grid = item.grid;
  const rows = grid.length;
  const cols = grid[0].length;
  const start = useMemo(() => find(grid, 'S'), [grid]);
  const goal = useMemo(() => find(grid, 'G'), [grid]);
  const [path, setPath] = useState<Cell[]>([start]);
  const pathRef = useRef<Cell[]>([start]);
  const [hint, setHint] = useState(false);
  const [won, setWon] = useState(false);
  const bumps = useRef({ n: 0, last: '', at: 0 });
  const boardRef = useRef<HTMLDivElement>(null);
  const down = useRef(false);
  const busy = useRef(false);

  const ask = useCallback((slow = false) => void say(act.instruction, 'instruction', { slow }), [act]);

  useEffect(() => {
    ask();
    return () => stopSpeech();
  }, [ask, index]);

  useReplay((slow) => ask(slow));

  const finish = async () => {
    busy.current = true;
    down.current = false;
    setWon(true);
    sfx('right');
    log(act, index, { tries: hint ? 2 : 1, hint, demo: false });
    await sleep(500);
    await say(item.conclusion, 'learn');
    await sleep(500);
    if (index + 1 >= act.items.length) {
      onDone();
      return;
    }
    const next = find(act.items[index + 1].grid, 'S');
    pathRef.current = [next];
    setPath([next]);
    setHint(false);
    setWon(false);
    bumps.current = { n: 0, last: '', at: 0 };
    setIndex(index + 1);
    busy.current = false;
  };

  const bump = (cell: Cell) => {
    const b = bumps.current;
    const now = Date.now();
    if (b.last === key(cell) && now - b.at < BUMP_REPEAT_MS) return;
    b.last = key(cell);
    b.at = now;
    b.n++;
    if (b.n === BUMPS_FOR_HINT) {
      setHint(true);
      ask();
    }
  };

  /** Moves one square; returns false if that square is a bush. */
  const step = (n: Cell): boolean => {
    if (grid[n[0]][n[1]] === '#') {
      bump(n);
      return false;
    }
    const p = pathRef.current;
    const at = p.findIndex((c) => same(c, n));
    // Back onto the trail: Momo walks back to that square.
    pathRef.current = at >= 0 ? p.slice(0, at + 1) : [...p, n];
    setPath(pathRef.current);
    if (same(n, goal)) void finish();
    else if (at < 0) sfx('tap');
    return true;
  };

  /** Moves toward a square in a straight line from Momo, one square at a time, stopping at a bush. */
  const towards = (t: Cell) => {
    if (busy.current) return;
    const cur = pathRef.current[pathRef.current.length - 1];
    if (same(cur, t) || (cur[0] !== t[0] && cur[1] !== t[1])) return;
    const dr = Math.sign(t[0] - cur[0]);
    const dc = Math.sign(t[1] - cur[1]);
    let c = cur;
    while (!same(c, t) && !busy.current) {
      const n: Cell = [c[0] + dr, c[1] + dc];
      if (!step(n)) return;
      c = n;
    }
  };

  const cellAt = (e: PointerEvent): Cell | null => {
    const r = boardRef.current!.getBoundingClientRect();
    const c = Math.floor(((e.clientX - r.left) / r.width) * cols);
    const rr = Math.floor(((e.clientY - r.top) / r.height) * rows);
    return rr >= 0 && rr < rows && c >= 0 && c < cols ? [rr, c] : null;
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    down.current = true;
    const c = cellAt(e);
    if (c) towards(c);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!down.current) return;
    const c = cellAt(e);
    if (c) towards(c);
  };
  const onUp = () => {
    down.current = false;
  };

  const cell = Math.min(60 / rows, 92 / cols, 15);
  const cur = path[path.length - 1];
  const trail = new Set(path.slice(0, -1).map(key));
  const way = hint && !won ? new Set(route(grid, cur, goal).slice(1, -1).map(key)) : new Set<string>();
  const momoStyle: CSSProperties = { width: `${cell}vmin`, height: `${cell}vmin`, left: `${cur[1] * cell}vmin`, top: `${cur[0] * cell}vmin` };

  return (
    <div className="maze">
      <div
        ref={boardRef}
        className={`maze-board${won ? ' won' : ''}`}
        style={{ gridTemplateColumns: `repeat(${cols}, ${cell}vmin)`, gridAutoRows: `${cell}vmin` }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {grid.flatMap((row, r) =>
          [...row].map((ch, c) => {
            const k = key([r, c]);
            const cls = ch === '#' ? 'bush' : ['path', trail.has(k) ? 'trail' : '', way.has(k) ? 'way' : '', ch === 'G' ? 'goal' : ''].join(' ');
            return (
              <div key={k} className={`maze-cell ${cls}`} data-cell={k}>
                {ch === 'G' && <Picture pic={item.goal} />}
              </div>
            );
          }),
        )}
        <div className="maze-momo" style={momoStyle}>
          <MomoFace />
        </div>
      </div>
    </div>
  );
}
