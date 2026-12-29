import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Picture } from '../art/Picture';
import { shuffle, type Pic, type PuzzleActivity } from '../content';
import { say, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, useShake, useTries, type ActivityProps } from './kit';

const DRAG_THRESHOLD_PX = 10;
// The board keeps the 200 x 270 picture box; its height is in vmin so it fits an iPad in landscape.
const BOARD_H = 62;
const BOARD_W = (BOARD_H * 200) / 270;

type Drag = { piece: number; el: HTMLElement; x0: number; y0: number; moved: boolean };

/** Columns and rows of a puzzle: 2 = halves, 3 = strips, 4 = corners. */
function grid(pieces: 2 | 3 | 4): [number, number] {
  return pieces === 4 ? [2, 2] : [pieces, 1];
}

/** One piece of the picture: the whole picture, shifted so only this piece's part shows. */
function PieceFace({ pic, piece, cols, rows }: { pic: Pic; piece: number; cols: number; rows: number }) {
  const c = piece % cols;
  const r = Math.floor(piece / cols);
  const style: CSSProperties = {
    width: `${BOARD_W}vmin`,
    height: `${BOARD_H}vmin`,
    left: `${(-c * BOARD_W) / cols}vmin`,
    top: `${(-r * BOARD_H) / rows}vmin`,
  };
  return (
    <div className="piece-face">
      <div className="piece-pic" style={style}>
        <Picture pic={pic} />
      </div>
    </div>
  );
}

/**
 * Puzzle: put the pieces back to make the picture. Drag a piece onto its place, or tap the piece and then the place.
 * A wrong place: the piece shakes and goes back; after three misses on one piece Momo puts it in.
 */
export function Puzzle({ act, onDone }: ActivityProps<PuzzleActivity>) {
  const { log } = useLesson();
  const [index, setIndex] = useState(0);
  const item = act.items[index];
  const [cols, rows] = grid(item.pieces);
  const pieceIds = useMemo(() => Array.from({ length: item.pieces }, (_, i) => i), [item]);
  // Never start with every piece already in its own order.
  const order = useMemo(() => {
    let o = shuffle(pieceIds);
    while (o.every((p, i) => p === i)) o = shuffle(pieceIds);
    return o;
  }, [pieceIds]);
  const tries = useTries();
  const { shaking, shake } = useShake();
  const [selected, setSelected] = useState<number | null>(null);
  const [placed, setPlaced] = useState<number[]>([]);
  const placedRef = useRef<number[]>([]);
  const misses = useRef({ total: 0, hint: false, demo: false });
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const drag = useRef<Drag | null>(null);
  const busy = useRef(false);

  const ask = useCallback((slow = false) => void say(act.instruction, 'instruction', { slow }), [act]);

  useEffect(() => {
    ask();
    return () => stopSpeech();
  }, [ask, index]);

  useReplay((slow) => ask(slow));

  const putIn = async (piece: number, demo: boolean) => {
    placedRef.current = [...placedRef.current, piece];
    setPlaced(placedRef.current);
    setSelected(null);
    sfx('right');
    if (tries.hint) misses.current.hint = true;
    if (demo) misses.current.demo = true;
    tries.reset();
    if (placedRef.current.length < item.pieces) return;
    busy.current = true;
    const m = misses.current;
    log(act, index, { tries: m.total + 1, hint: m.hint, demo: m.demo });
    await sleep(500);
    await say(item.conclusion, 'learn');
    await sleep(500);
    if (index + 1 >= act.items.length) {
      onDone();
      return;
    }
    placedRef.current = [];
    misses.current = { total: 0, hint: false, demo: false };
    setPlaced([]);
    setIndex(index + 1);
    busy.current = false;
  };

  const drop = (piece: number, slot: number) => {
    if (busy.current || placedRef.current.includes(piece) || placedRef.current.includes(slot)) return;
    if (piece === slot) {
      void putIn(piece, false);
      return;
    }
    setSelected(null);
    sfx('wrong');
    void shake(String(piece));
    misses.current.total++;
    if (tries.wrong() === 'demo') {
      void (async () => {
        await sleep(600);
        await putIn(piece, true);
      })();
    } else ask();
  };

  const onDown = (piece: number) => (e: PointerEvent<HTMLButtonElement>) => {
    if (busy.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { piece, el: e.currentTarget, x0: e.clientX, y0: e.clientY, moved: false };
  };

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
    d.moved = true;
    d.el.classList.add('dragging');
    d.el.style.transform = `translate(${dx}px, ${dy}px) scale(1.04)`;
  };

  const onUp = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    d.el.classList.remove('dragging');
    d.el.style.transform = '';
    if (!d.moved) {
      sfx('tap');
      setSelected((s) => (s === d.piece ? null : d.piece));
      return;
    }
    const over = slotRefs.current.findIndex((el) => {
      const r = el?.getBoundingClientRect();
      return r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    });
    // Dropped off the board or on a filled place: it just goes back, no penalty.
    if (over >= 0 && !placedRef.current.includes(over)) drop(d.piece, over);
  };

  const pieceSize: CSSProperties = { width: `${BOARD_W / cols}vmin`, height: `${BOARD_H / rows}vmin` };
  const complete = placed.length === item.pieces;

  return (
    <div className={`puzzle pieces-${item.pieces}`} key={index}>
      <div
        className={`puzzle-board${complete ? ' complete' : ''}`}
        style={{ width: `${BOARD_W}vmin`, height: `${BOARD_H}vmin`, gridTemplateColumns: `repeat(${cols}, 1fr)` }}
      >
        <div className="puzzle-shadow">
          <Picture pic={item.pic} />
        </div>
        {pieceIds.map((p) => (
          <div
            key={p}
            ref={(el) => {
              slotRefs.current[p] = el;
            }}
            className={[
              'puzzle-slot',
              placed.includes(p) ? 'filled' : '',
              selected !== null && !placed.includes(p) ? 'ready' : '',
              tries.hint && selected === p ? 'hint' : '',
            ].join(' ')}
            data-slot={p}
            style={pieceSize}
            onClick={() => selected !== null && drop(selected, p)}
          >
            {placed.includes(p) && <PieceFace pic={item.pic} piece={p} cols={cols} rows={rows} />}
          </div>
        ))}
      </div>
      <div className="tray puzzle-tray">
        {order.map((p) =>
          placed.includes(p) ? (
            <div key={p} className="puzzle-piece card ghost" style={pieceSize} />
          ) : (
            <button
              key={p}
              className={['puzzle-piece', 'card', 'draggable', selected === p ? 'selected' : '', shaking === String(p) ? 'shake' : ''].join(' ')}
              style={pieceSize}
              onPointerDown={onDown(p)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              data-piece={p}
              aria-label={`piece ${p + 1}`}
            >
              <PieceFace pic={item.pic} piece={p} cols={cols} rows={rows} />
            </button>
          ),
        )}
      </div>
    </div>
  );
}
