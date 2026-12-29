import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Picture } from '../art/Picture';
import { shuffle, type ListenPickActivity } from '../content';
import { say, sayLines, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, useShake, useTries, type ActivityProps } from './kit';

export function ListenPick({ act, onDone }: ActivityProps<ListenPickActivity>) {
  const { log } = useLesson();
  const [index, setIndex] = useState(0);
  const item = act.items[index];
  // Positions are shuffled every time so the child listens instead of remembering a side.
  const order = useMemo(() => shuffle(item.options), [item]);
  const tries = useTries();
  const { shaking, shake } = useShake();
  const [solved, setSolved] = useState(false);
  const busy = useRef(false);

  const ask = useCallback(
    async (slow = false, withInstruction = false) => {
      if (withInstruction && !(await say(act.instruction, 'instruction', { slow }))) return;
      // The test sentence stays English in both modes: this checks listening.
      if (item.lines) await sayLines(item.lines, 'test', { slow });
      else await say(item.prompt, 'test', { slow });
    },
    [act, item],
  );

  useEffect(() => {
    void ask(false, index === 0);
    return () => stopSpeech();
  }, [ask, index]);

  useReplay((slow) => void ask(slow, true));

  const finishItem = async (demo: boolean) => {
    busy.current = true;
    if (demo) await sleep(600);
    setSolved(true);
    sfx('right');
    log(act, index, { tries: tries.triesRef.current + 1, hint: tries.hint, demo });
    if (!item.conclusion && item.lines) await sayLines(item.lines, 'learn');
    else await say(item.conclusion ?? item.prompt, 'learn');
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
    else void ask();
  };

  return (
    <div className="pick">
      {order.map((pose) => {
        const isAnswer = pose === item.answerId;
        const cls = [
          'card',
          shaking === pose ? 'shake' : '',
          solved && isAnswer ? 'right' : '',
          solved && !isAnswer ? 'fade' : '',
          tries.hint && !solved && isAnswer ? 'hint' : '',
        ].join(' ');
        return (
          <button key={`${index}-${pose}`} className={cls} onClick={() => choose(pose)} aria-label={pose}>
            <Picture pic={pose} />
          </button>
        );
      })}
    </div>
  );
}
