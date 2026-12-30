import { useCallback, useEffect, useRef, useState } from 'react';
import type { Activity, Unit } from '../content';
import { CountTap } from '../lesson/CountTap';
import { FindIt } from '../lesson/FindIt';
import { LessonKit } from '../lesson/kit';
import { ListenPick } from '../lesson/ListenPick';
import { MatchShape } from '../lesson/MatchShape';
import { Maze } from '../lesson/Maze';
import { OddOneOut } from '../lesson/OddOneOut';
import { Puzzle } from '../lesson/Puzzle';
import { SayIt } from '../lesson/SayIt';
import { SentenceBuild } from '../lesson/SentenceBuild';
import { Sort } from '../lesson/Sort';
import { Story } from '../lesson/Story';
import { TapExplore } from '../lesson/TapExplore';
import { stopSpeech, sfx } from '../speech';
import { useApp } from '../state';
import { LangToggle } from '../ui/LangToggle';

const USAGE_TICK_S = 15;

function ActivityView({ act, onDone }: { act: Activity; onDone: () => void }) {
  switch (act.type) {
    case 'story':
      return <Story act={act} onDone={onDone} />;
    case 'tap_explore':
      return <TapExplore act={act} onDone={onDone} />;
    case 'listen_pick':
      return <ListenPick act={act} onDone={onDone} />;
    case 'say_it':
      return <SayIt act={act} onDone={onDone} />;
    case 'count_tap':
      return <CountTap act={act} onDone={onDone} />;
    case 'pattern':
      return <MatchShape act={act} onDone={onDone} />;
    case 'odd_one_out':
      return <OddOneOut act={act} onDone={onDone} />;
    case 'find_it':
      return <FindIt act={act} onDone={onDone} />;
    case 'sentence_build':
      return <SentenceBuild act={act} onDone={onDone} />;
    case 'sort':
      return <Sort act={act} onDone={onDone} />;
    case 'maze':
      return <Maze act={act} onDone={onDone} />;
    case 'puzzle':
      return <Puzzle act={act} onDone={onDone} />;
  }
}

type Props = { unit: Unit; onHome: () => void; onFinished: () => void; onTimeUp: () => void };

export function Lesson({ unit, onHome, onFinished, onTimeUp }: Props) {
  const { progress, updateProgress, addUsage, timeUp } = useApp();
  const saved = progress.units[unit.id];
  const [index, setIndex] = useState(() =>
    saved && !saved.completed ? Math.min(saved.activityIndex, unit.activities.length - 1) : 0,
  );
  const replayRef = useRef<(slow: boolean) => void>(() => {});
  const timeUpRef = useRef(timeUp);
  timeUpRef.current = timeUp;

  // Count learning time only while the app is on screen.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') addUsage(USAGE_TICK_S);
    }, USAGE_TICK_S * 1000);
    return () => window.clearInterval(id);
  }, [addUsage]);

  useEffect(() => () => stopSpeech(), []);

  const indexRef = useRef(index);
  const lastDone = useRef(-1);

  // Stable across re-renders so activities never restart because the parent re-rendered.
  const next = useCallback(() => {
    const i = indexRef.current;
    if (lastDone.current === i) return; // ignore a double tap on the last "next"
    lastDone.current = i;
    const ni = i + 1;
    const finished = ni >= unit.activities.length;
    const now = new Date().toISOString();
    // Progress is saved after every activity so the child can stop anywhere.
    updateProgress((p) => {
      const prev = p.units[unit.id];
      return {
        ...p,
        units: {
          ...p.units,
          [unit.id]: finished
            ? { activityIndex: 0, completed: true, plays: (prev?.plays ?? 0) + 1, completedAt: now }
            : { activityIndex: ni, completed: prev?.completed ?? false, plays: prev?.plays ?? 0, completedAt: prev?.completedAt },
        },
        stickers: finished && !p.stickers.includes(unit.sticker) ? [...p.stickers, unit.sticker] : p.stickers,
      };
    });
    if (finished) {
      onFinished();
      return;
    }
    indexRef.current = ni;
    setIndex(ni);
    // Leave on the activity boundary, never in the middle of a sentence.
    if (timeUpRef.current) onTimeUp();
  }, [unit, updateProgress, onFinished, onTimeUp]);

  const act = unit.activities[index];

  return (
    <div className="screen lesson">
      <header className="topbar">
        <button
          className="round-btn"
          onClick={() => {
            sfx('tap');
            onHome();
          }}
          aria-label="Home"
        >
          🏠
        </button>
        <div className="steps">
          {unit.activities.map((a, i) => (
            <i key={a.id} className={i < index ? 'done' : i === index ? 'on' : ''} />
          ))}
        </div>
        <button className="round-btn" onClick={() => replayRef.current(false)} aria-label="Listen again">
          🔊
        </button>
        <button className="round-btn" onClick={() => replayRef.current(true)} aria-label="Listen slowly">
          🐢
        </button>
        <LangToggle onChange={() => replayRef.current(false)} />
      </header>
      <main className="stage">
        <LessonKit unit={unit} replayRef={replayRef}>
          <ActivityView key={act.id} act={act} onDone={next} />
        </LessonKit>
      </main>
    </div>
  );
}
