import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { Shape } from '../art/Shapes';
import { ThingIcon } from '../art/ThingIcon';
import { shuffle, type PatternActivity, type PatternThing } from '../content';
import { say, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, useShake, useTries, type ActivityProps } from './kit';

const DRAG_THRESHOLD_PX = 10;

type Drag = { id: string; el: HTMLElement; x0: number; y0: number; moved: boolean };

const label = (t: PatternThing) => ('icon' in t ? (t.n ? `${t.n} ${t.icon}` : t.icon) : t.shape);
function Thing({ t }: { t: PatternThing }) {
  if ('icon' in t && t.n)
    return (
      <span className={`many-icons n${t.n}`}>
        {Array.from({ length: t.n }, (_, i) => (
          <ThingIcon key={i} kind={t.icon} />
        ))}
        <b className="n-badge">{t.n}</b>
      </span>
    );
  return 'icon' in t ? <ThingIcon kind={t.icon} /> : <Shape shape={t.shape} color={t.color} />;
}

/**
 * Pattern: put the matching shape in the empty slot, or the shape that comes next in a row.
 * Works by dragging or by tap-to-place (tap a shape, then tap the slot),
 * because many 3-year-olds lift the finger mid-drag.
 */
export function MatchShape({ act, onDone }: ActivityProps<PatternActivity>) {
  const { log } = useLesson();
  const [index, setIndex] = useState(0);
  const item = act.items[index];
  const order = useMemo(() => shuffle(item.options), [item]);
  const tries = useTries();
  const { shaking, shake } = useShake();
  const [selected, setSelected] = useState<string | null>(null);
  const [placed, setPlaced] = useState<PatternThing | null>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const busy = useRef(false);

  const ask = useCallback((slow = false) => void say(act.instruction, 'instruction', { slow }), [act]);

  useEffect(() => {
    ask();
    return () => stopSpeech();
  }, [ask, index]);

  useReplay((slow) => ask(slow));

  const answer = item.options.find((o) => o.id === item.answerId)!;

  const finishItem = async (demo: boolean) => {
    busy.current = true;
    if (demo) await sleep(600);
    setPlaced(answer);
    setSelected(null);
    sfx('right');
    log(act, index, { tries: tries.triesRef.current + 1, hint: tries.hint, demo });
    await say(item.conclusion, 'learn');
    await sleep(400);
    if (index + 1 >= act.items.length) {
      onDone();
      return;
    }
    tries.reset();
    setPlaced(null);
    busy.current = false;
    setIndex(index + 1);
  };

  const place = (id: string) => {
    if (busy.current) return;
    if (id === item.answerId) {
      void finishItem(false);
      return;
    }
    // A wrong shape goes back to the tray; that counts as a wrong answer, not a handling slip.
    setSelected(null);
    sfx('wrong');
    void shake(id);
    if (tries.wrong() === 'demo') void finishItem(true);
    else ask();
  };

  const onDown = (id: string) => (e: PointerEvent<HTMLButtonElement>) => {
    if (busy.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id, el: e.currentTarget, x0: e.clientX, y0: e.clientY, moved: false };
  };

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
    d.moved = true;
    d.el.classList.add('dragging');
    d.el.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
  };

  const onUp = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    d.el.classList.remove('dragging');
    d.el.style.transform = '';
    if (!d.moved) {
      sfx('tap');
      setSelected((s) => (s === d.id ? null : d.id));
      return;
    }
    const r = slotRef.current?.getBoundingClientRect();
    const overSlot = r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    // Dropped somewhere else: the shape just goes home, no penalty.
    if (overSlot) place(d.id);
  };

  return (
    <div className="match">
      <div className={`match-row${item.row ? ' seq' : ''}`}>
        {item.row ? (
          item.row.slice(0, item.gap ?? item.row.length).map((r, k) => (
            <div key={`${index}-row-${k}`} className="card target">
              <Thing t={r} />
            </div>
          ))
        ) : item.target ? (
          <>
            <div className="card target">
              <Shape shape={item.target.shape} color={item.target.color} />
            </div>
            <span className="plus">=</span>
          </>
        ) : null}
        <div
          ref={slotRef}
          className={`card slot${selected ? ' ready' : ''}${placed ? ' right' : ''}`}
          onClick={() => selected && place(selected)}
        >
          {placed ? <Thing t={placed} /> : <span className="q">?</span>}
        </div>
        {item.row && item.gap !== undefined &&
          item.row.slice(item.gap).map((r, k) => (
            <div key={`${index}-after-${k}`} className="card target">
              <Thing t={r} />
            </div>
          ))}
      </div>
      <div className="tray">
        {order.map((o) =>
          placed?.id === o.id ? (
            <div key={`${index}-${o.id}`} className="card ghost" />
          ) : (
            <button
              key={`${index}-${o.id}`}
              className={[
                'card',
                'draggable',
                selected === o.id ? 'selected' : '',
                shaking === o.id ? 'shake' : '',
                tries.hint && o.id === item.answerId ? 'hint' : '',
              ].join(' ')}
              onPointerDown={onDown(o.id)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              data-id={o.id}
              aria-label={label(o)}
            >
              <Thing t={o} />
            </button>
          ),
        )}
      </div>
    </div>
  );
}
