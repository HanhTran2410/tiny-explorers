import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Shape } from '../art/Shapes';
import { shuffle, type OddOneOutActivity } from '../content';
import { say, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, useShake, useTries, type ActivityProps } from './kit';

export function OddOneOut({ act, onDone }: ActivityProps<OddOneOutActivity>) {
  const { log } = useLesson();
  const [index, setIndex] = useState(0);
  const item = act.items[index];
  const order = useMemo(() => shuffle(item.options), [item]);
  const tries = useTries();
  const { shaking, shake } = useShake();
  const [solved, setSolved] = useState(false);
  const busy = useRef(false);

  const ask = useCallback((slow = false) => void say(act.instruction, 'instruction', { slow }), [act]);

  useEffect(() => {
    ask();
    return () => stopSpeech();
  }, [ask, index]);

  useReplay((slow) => ask(slow));

  const finishItem = async (demo: boolean) => {
    busy.current = true;
    if (demo) await sleep(600);
    setSolved(true);
    sfx('right');
    log(act, index, { tries: tries.triesRef.current + 1, hint: tries.hint, demo });
    await say(item.conclusion, 'learn');
    await sleep(300);
    if (index + 1 >= act.items.length) {
      onDone();
      return;
    }
    tries.reset();
    setSolved(false);
    busy.current = false;
    setIndex(index + 1);
  };

  const choose = (id: string) => {
    if (busy.current) return;
    if (id === item.answerId) {
      void finishItem(false);
      return;
    }
    sfx('wrong');
    void shake(id);
    if (tries.wrong() === 'demo') void finishItem(true);
    else ask();
  };

  return (
    <div className="pick">
      {order.map((o) => {
        const isAnswer = o.id === item.answerId;
        const cls = [
          'card',
          shaking === o.id ? 'shake' : '',
          solved && isAnswer ? 'right' : '',
          solved && !isAnswer ? 'fade' : '',
          tries.hint && !solved && isAnswer ? 'hint' : '',
        ].join(' ');
        return (
          <button key={`${index}-${o.id}`} className={cls} onClick={() => choose(o.id)} data-id={o.id} aria-label={o.size === 'small' ? `small ${o.shape}` : o.shape}>
            <Shape shape={o.shape} color={o.color} size={o.size} />
          </button>
        );
      })}
    </div>
  );
}
