import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { ThingIcon } from '../art/ThingIcon';
import { shuffle, type SortActivity } from '../content';
import { say, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, useShake, useTries, type ActivityProps } from './kit';

const DRAG_THRESHOLD_PX = 10;

type Drag = { id: string; el: HTMLElement; x0: number; y0: number; moved: boolean };

/**
 * Sort: put every thing in its group. Drag a thing onto a group, or tap the thing and then the group.
 * A wrong group: the thing shakes and goes back; after three misses on one thing Momo puts it away.
 */
export function Sort({ act, onDone }: ActivityProps<SortActivity>) {
  const { log } = useLesson();
  const order = useMemo(() => shuffle(act.items), [act]);
  const tries = useTries();
  const { shaking, shake } = useShake();
  const [selected, setSelected] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const doneRef = useRef<string[]>([]);
  const binRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const drag = useRef<Drag | null>(null);
  const busy = useRef(false);

  const ask = useCallback((slow = false) => void say(act.instruction, 'instruction', { slow }), [act]);

  useEffect(() => {
    ask();
    return () => stopSpeech();
  }, [ask]);

  useReplay((slow) => ask(slow));

  const putAway = async (id: string, demo: boolean) => {
    const n = doneRef.current.length;
    doneRef.current = [...doneRef.current, id];
    setDone(doneRef.current);
    setSelected(null);
    sfx('right');
    log(act, n, { tries: tries.triesRef.current + 1, hint: tries.hint, demo });
    tries.reset();
    if (doneRef.current.length === act.items.length) {
      busy.current = true;
      await sleep(400);
      await say(act.conclusion, 'learn');
      await sleep(300);
      onDone();
    }
  };

  const drop = (id: string, group: string) => {
    if (busy.current || doneRef.current.includes(id)) return;
    const thing = act.items.find((t) => t.id === id)!;
    if (thing.group === group) {
      void putAway(id, false);
      return;
    }
    setSelected(null);
    sfx('wrong');
    void shake(id);
    if (tries.wrong() === 'demo') {
      void (async () => {
        await sleep(600);
        await putAway(id, true);
      })();
    } else ask();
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
    const over = act.groups.find((g) => {
      const r = binRefs.current[g.id]?.getBoundingClientRect();
      return r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    });
    // Dropped outside every group: it just goes back, no penalty.
    if (over) drop(d.id, over.id);
  };

  const hintFor = selected && tries.hint ? act.items.find((t) => t.id === selected)?.group : null;

  return (
    <div className="sort">
      <div className="tray sort-tray">
        {order.map((t) =>
          done.includes(t.id) ? (
            <div key={t.id} className="sort-thing card ghost" />
          ) : (
            <button
              key={t.id}
              className={['sort-thing', 'card', 'draggable', selected === t.id ? 'selected' : '', shaking === t.id ? 'shake' : ''].join(' ')}
              onPointerDown={onDown(t.id)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              data-id={t.id}
              aria-label={t.icon}
            >
              <ThingIcon kind={t.icon} color={t.color} />
            </button>
          ),
        )}
      </div>
      <div className="bins">
        {act.groups.map((g) => (
          <div
            key={g.id}
            ref={(el) => {
              binRefs.current[g.id] = el;
            }}
            className={`bin${selected ? ' ready' : ''}${hintFor === g.id ? ' hint' : ''}`}
            data-group={g.id}
            onClick={() => selected && drop(selected, g.id)}
          >
            <ThingIcon kind={g.icon} />
            <div className="bin-items">
              {act.items
                .filter((t) => t.group === g.id && done.includes(t.id))
                .map((t) => (
                  <ThingIcon key={t.id} kind={t.icon} color={t.color} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
