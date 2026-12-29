import { useCallback, useEffect, useRef, useState } from 'react';
import { BedroomScene, Pip } from '../art/Bedroom';
import type { FindItActivity, RoomThing } from '../content';
import { say, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, useShake, useTries, type ActivityProps } from './kit';

/**
 * Find it: Pip asks "Where is the ball?", the child taps the ball in the big room,
 * and Momo answers with the sentence ("It is on the bed.").
 */
export function FindIt({ act, onDone }: ActivityProps<FindItActivity>) {
  const { log } = useLesson();
  const [index, setIndex] = useState(0);
  const item = act.items[index];
  const tries = useTries();
  const { shaking, shake } = useShake();
  const [found, setFound] = useState<RoomThing[]>([]);
  const busy = useRef(false);

  const ask = useCallback(
    async (slow = false, withInstruction = false) => {
      if (withInstruction && !(await say(act.instruction, 'instruction', { slow }))) return;
      await say(item.prompt, 'test', { slow });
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
    setFound((f) => [...f, item.target]);
    sfx('right');
    log(act, index, { tries: tries.triesRef.current + 1, hint: tries.hint, demo });
    await say(item.conclusion, 'learn');
    await sleep(300);
    if (index + 1 >= act.items.length) {
      onDone();
      return;
    }
    tries.reset();
    busy.current = false;
    setIndex(index + 1);
  };

  const tap = (t: RoomThing) => {
    if (busy.current || found.includes(t)) return;
    if (t === item.target) {
      void finishItem(false);
      return;
    }
    sfx('wrong');
    void shake(t);
    if (tries.wrong() === 'demo') void finishItem(true);
    else void ask();
  };

  return (
    <div className={`find${shaking ? ` shaking-${shaking}` : ''}${tries.hint ? ` hint-${item.target}` : ''}`}>
      <div className="find-ask">
        <Pip />
        <div className="bubble">{item.prompt.en}</div>
      </div>
      <BedroomScene onTap={tap} found={found} teddyOut={found.includes('teddy')} />
    </div>
  );
}
