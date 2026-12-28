import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { Activity, Unit } from '../content';
import { useApp } from '../state';
import { sleep } from '../speech';

type Replay = (slow: boolean) => void;

type LessonCtx = {
  unit: Unit;
  setReplay: (fn: Replay) => void;
  log: (activity: Activity, item: number, result: { tries: number; hint: boolean; demo: boolean }) => void;
};

const Ctx = createContext<LessonCtx | null>(null);

export function LessonKit({ unit, replayRef, children }: { unit: Unit; replayRef: { current: Replay }; children: ReactNode }) {
  const { logAttempt } = useApp();
  const setReplay = useCallback((fn: Replay) => {
    replayRef.current = fn;
  }, [replayRef]);
  const log = useCallback<LessonCtx['log']>(
    (activity, item, r) =>
      logAttempt({
        unit: unit.id,
        activity: activity.id,
        item,
        skill: activity.skill,
        correct: r.tries === 1 && !r.hint && !r.demo,
        tries: r.tries,
        hint: r.hint,
        demo: r.demo,
      }),
    [logAttempt, unit.id],
  );
  return <Ctx.Provider value={{ unit, setReplay, log }}>{children}</Ctx.Provider>;
}

export function useLesson() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useLesson must be used inside LessonKit');
  return ctx;
}

/** Registers what the speaker and turtle buttons in the top bar replay. */
export function useReplay(fn: Replay) {
  const { setReplay } = useLesson();
  const ref = useRef(fn);
  useLayoutEffect(() => {
    ref.current = fn;
  });
  useEffect(() => {
    setReplay((slow) => ref.current(slow));
    return () => setReplay(() => {});
  }, [setReplay]);
}

export type WrongStep = 'retry' | 'hint' | 'demo';

/**
 * Wrong-answer ladder from the spec: 1st miss -> hear the question again,
 * 2nd -> hint lights up, 3rd -> Momo shows the answer.
 */
export function useTries() {
  const [tries, setTries] = useState(0);
  const [hint, setHint] = useState(false);
  const triesRef = useRef(0);
  const wrong = useCallback((): WrongStep => {
    const n = ++triesRef.current;
    setTries(n);
    if (n === 1) return 'retry';
    if (n === 2) {
      setHint(true);
      return 'hint';
    }
    return 'demo';
  }, []);
  const reset = useCallback(() => {
    triesRef.current = 0;
    setTries(0);
    setHint(false);
  }, []);
  return { tries, hint, wrong, reset, triesRef };
}

/** Short-lived "shake" marker for a wrong choice. */
export function useShake() {
  const [shaking, setShaking] = useState<string | null>(null);
  const shake = useCallback(async (id: string) => {
    setShaking(id);
    await sleep(500);
    setShaking((s) => (s === id ? null : s));
  }, []);
  return { shaking, shake };
}

export type ActivityProps<A extends Activity> = { act: A; onDone: () => void };
