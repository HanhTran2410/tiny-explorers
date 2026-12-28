import { useCallback, useEffect, useRef, useState } from 'react';
import { Momo } from '../art/Momo';
import type { SayItActivity } from '../content';
import { say, sfx, sleep, stopSpeech } from '../speech';
import { useLesson, useReplay, type ActivityProps } from './kit';

const PRAISE = { en: 'Well done!', vi: 'Bé nói hay quá!' };
const MIN_TURN_MS = 2200;
const TURN_MS_PER_WORD = 900;

/** MVP 1: listen and repeat, no recording and no scoring of pronunciation. */
export function SayIt({ act, onDone }: ActivityProps<SayItActivity>) {
  const { log } = useLesson();
  const [line, setLine] = useState(0);
  const [phase, setPhase] = useState<'listen' | 'turn'>('listen');
  const [word, setWord] = useState(-1);
  const run = useRef(0);
  // Kept in refs so a parent re-render (usage timer, EN/VI switch) does not restart the line.
  const doneRef = useRef(onDone);
  const logRef = useRef(log);
  useEffect(() => {
    doneRef.current = onDone;
    logRef.current = log;
  });

  const play = useCallback(
    async (index: number, withInstruction: boolean, slow = false) => {
      const my = ++run.current;
      const live = () => my === run.current;
      setPhase('listen');
      if (withInstruction && !(await say(act.instruction, 'instruction', { slow }))) return;
      const text = act.lines[index];
      if (!(await say(text, 'learn', { slow, onWord: setWord })) || !live()) return;
      setPhase('turn');
      const words = text.en.split(/\s+/).length;
      await sleep(Math.max(MIN_TURN_MS, words * TURN_MS_PER_WORD));
      if (!live()) return;
      if (index + 1 < act.lines.length) {
        setLine(index + 1);
        return;
      }
      logRef.current(act, 0, { tries: 1, hint: false, demo: false });
      sfx('right');
      await say(PRAISE, 'instruction');
      if (live()) doneRef.current();
    },
    [act],
  );

  useEffect(() => {
    void play(line, line === 0);
    return () => {
      run.current++;
      stopSpeech();
    };
  }, [line, play]);

  useReplay((slow) => void play(line, false, slow));

  const text = act.lines[line];
  return (
    <div className="sayit">
      <Momo pose={phase === 'turn' ? 'happy' : 'wave'} className="momo-lg" />
      <div className="sayit-side">
        <div className="story-text">
          {text.en.split(/\s+/).map((w, i) => (
            <span key={i} className={i === word ? 'w on' : 'w'}>
              {w}
            </span>
          ))}
        </div>
        <button className={`mic${phase === 'turn' ? ' your-turn' : ''}`} onClick={() => void play(line, false)} aria-label="Listen again">
          {phase === 'turn' ? '🗣️' : '👂'}
        </button>
        <div className="page-dots">
          {act.lines.map((_, i) => (
            <i key={i} className={i === line ? 'on' : i < line ? 'done' : ''} />
          ))}
        </div>
      </div>
    </div>
  );
}
