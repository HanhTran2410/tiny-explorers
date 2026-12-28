import { useEffect, useRef, useState } from 'react';
import { Momo } from '../art/Momo';
import type { BodyPart, TapExploreActivity } from '../content';
import { say, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, type ActivityProps } from './kit';

const PRAISE = { en: 'Great job!', vi: 'Bé giỏi quá!' };
const LABEL: Record<BodyPart, string> = { eyes: '👀', ears: '👂', hands: '👐', feet: '🦶', nose: '👃', mouth: '👄' };

export function TapExplore({ act, onDone }: ActivityProps<TapExploreActivity>) {
  const { log } = useLesson();
  const [found, setFound] = useState<BodyPart[]>([]);
  const foundRef = useRef<BodyPart[]>([]);
  const [active, setActive] = useState<BodyPart | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    void say(act.instruction, 'instruction');
    return () => stopSpeech();
  }, [act]);

  useReplay((slow) => void say(act.instruction, 'instruction', { slow }));

  const tap = async (part: BodyPart) => {
    const spot = act.spots.find((s) => s.part === part);
    if (!spot || finished) return;
    sfx('tap');
    setActive(part);
    // A ref, not state: two quick taps in one frame must both count.
    if (!foundRef.current.includes(part)) foundRef.current = [...foundRef.current, part];
    const next = foundRef.current;
    setFound(next);
    const ok = await say(spot.say, 'learn');
    setActive((a) => (a === part ? null : a));
    if (ok && next.length === act.spots.length) {
      setFinished(true);
      log(act, 0, { tries: 1, hint: false, demo: false });
      sfx('right');
      await say(PRAISE, 'instruction');
      await sleep(400);
      onDone();
    }
  };

  return (
    <div className="explore">
      <Momo pose={finished ? 'jump' : 'happy'} highlight={active} onPartTap={tap} className="momo-xl" />
      <div className="checklist">
        {act.spots.map((s) => (
          <div key={s.part} className={`check${found.includes(s.part) ? ' done' : ''}`}>
            <span>{LABEL[s.part]}</span>
            {found.includes(s.part) && <b>★</b>}
          </div>
        ))}
      </div>
    </div>
  );
}
