import { useCallback, useEffect, useRef, useState } from 'react';
import type { Activity, Say, Unit } from '../content';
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
import { onSay, say, stopSpeech, sfx } from '../speech';
import { useApp } from '../state';
import { LangToggle } from '../ui/LangToggle';

const USAGE_TICK_S = 15;
// These show their own text on screen; every other game gets a caption when the question is played again.
const HAS_TEXT: Activity['type'][] = ['story', 'say_it'];
const RESTART_ASK: Say = { en: 'Do you want to start this lesson again?', vi: 'Bé muốn học lại bài này từ đầu không?' };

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
  const { progress, updateProgress, addUsage, timeUp, lang } = useApp();
  const saved = progress.units[unit.id];
  const [index, setIndex] = useState(() =>
    saved && !saved.completed ? Math.min(saved.activityIndex, unit.activities.length - 1) : 0,
  );
  const replayRef = useRef<(slow: boolean) => void>(() => {});
  // Bumped when the lesson starts again, so the first activity starts fresh even if it is already on screen.
  const [run, setRun] = useState(0);
  const [askRestart, setAskRestart] = useState(false);
  // What the speaker button just played again, shown under the game (null = no caption).
  const [caption, setCaption] = useState<Say[] | null>(null);
  const hideCaption = useCallback(() => {
    onSay(null);
    setCaption(null);
  }, []);
  const timeUpRef = useRef(timeUp);
  timeUpRef.current = timeUp;

  // Count learning time only while the app is on screen.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') addUsage(USAGE_TICK_S);
    }, USAGE_TICK_S * 1000);
    return () => window.clearInterval(id);
  }, [addUsage]);

  useEffect(
    () => () => {
      onSay(null);
      stopSpeech();
    },
    [],
  );
  useEffect(hideCaption, [index, run, hideCaption]);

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

  const replay = (slow: boolean) => {
    if (!HAS_TEXT.includes(act.type)) {
      setCaption([]);
      onSay((s, kind) => {
        if (kind === 'word') return;
        setCaption((c) => (c === null || c.some((x) => x.en === s.en) ? c : [...c, s].slice(-3)));
      });
    }
    replayRef.current(slow);
  };

  const restart = () => {
    stopSpeech();
    setAskRestart(false);
    updateProgress((p) => {
      const prev = p.units[unit.id];
      // Only this lesson goes back to its start; a finished lesson stays finished and keeps its sticker.
      return prev ? { ...p, units: { ...p.units, [unit.id]: { ...prev, activityIndex: 0 } } } : p;
    });
    indexRef.current = 0;
    lastDone.current = -1;
    setIndex(0);
    setRun((r) => r + 1);
  };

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
        <button
          className="round-btn restart-btn"
          onClick={() => {
            sfx('tap');
            setAskRestart(true);
            void say(RESTART_ASK, 'instruction');
          }}
          aria-label="Start this lesson again"
        >
          🧹
        </button>
        <div className="steps">
          {unit.activities.map((a, i) => (
            <i key={a.id} className={i < index ? 'done' : i === index ? 'on' : ''} />
          ))}
        </div>
        <button className="round-btn" onClick={() => replay(false)} aria-label="Listen again">
          🔊
        </button>
        <button className="round-btn" onClick={() => replay(true)} aria-label="Listen slowly">
          🐢
        </button>
        <LangToggle onChange={() => replayRef.current(false)} />
      </header>
      <main className="stage" onPointerDown={caption ? hideCaption : undefined}>
        <LessonKit unit={unit} replayRef={replayRef}>
          <ActivityView key={`${act.id}-${run}`} act={act} onDone={next} />
        </LessonKit>
      </main>
      {caption && caption.length > 0 && (
        <div className="caption" onClick={hideCaption}>
          {caption.map((s) => (
            <p key={s.en}>
              <b>{s.en}</b>
              {lang === 'vi' && s.vi && <small>{s.vi}</small>}
            </p>
          ))}
        </div>
      )}
      {askRestart && (
        <div className="restart-ask" role="dialog">
          <div className="restart-card">
            <span className="restart-icon">🧹</span>
            <p>
              <b>{RESTART_ASK.en}</b>
              {lang === 'vi' && <small>{RESTART_ASK.vi}</small>}
            </p>
            <div className="restart-choices">
              <button className="yes" onClick={restart} aria-label="Yes, start again">
                ✓
              </button>
              <button
                className="no"
                onClick={() => {
                  stopSpeech();
                  setAskRestart(false);
                }}
                aria-label="No"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
