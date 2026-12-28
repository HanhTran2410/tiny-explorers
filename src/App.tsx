import { useCallback, useEffect, useState } from 'react';
import { loadManifest, loadUnit, type Manifest, type Unit, type UnitEntry } from './content';
import { kvSet } from './db';
import { Home } from './screens/Home';
import { Lesson } from './screens/Lesson';
import { ParentArea } from './screens/ParentArea';
import { Reward } from './screens/Reward';
import { Start } from './screens/Start';
import { TimeUp } from './screens/TimeUp';
import { setEnglishRate, stopSpeech } from './speech';
import { useApp } from './state';
import { applyUpdate, checkForUpdate, initUpdates, setBeforeApply, setLocalContentVersion, useUpdateState } from './update';

type Screen = { name: 'start' } | { name: 'home' } | { name: 'lesson'; unit: Unit } | { name: 'reward'; unit: Unit } | { name: 'timeup' };

/** English reading speed by level, from the spec: slower for the youngest. */
const EN_RATE_BY_LEVEL: Record<number, number> = { 1: 0.85, 2: 0.9, 3: 0.95 };

export function App() {
  const { ready, progress, timeUp } = useApp();
  const [screen, setScreen] = useState<Screen>({ name: 'start' });
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [error, setError] = useState('');
  const [parentOpen, setParentOpen] = useState(false);
  const upd = useUpdateState();

  useEffect(() => {
    loadManifest()
      .then((m) => {
        setManifest(m);
        setLocalContentVersion(m.contentVersion);
        initUpdates();
        void checkForUpdate();
      })
      .catch((e: Error) => setError(e.message));
  }, []);

  // A copy of progress is saved right before any update reloads the app.
  useEffect(() => {
    setBeforeApply(async () => {
      await kvSet('progress_backup', { savedAt: new Date().toISOString(), appVersion: __APP_VERSION__, progress });
    });
  }, [progress]);

  // A new version found while still on the start screen is applied at once; never during a lesson.
  useEffect(() => {
    if (upd.waiting && screen.name === 'start') void applyUpdate();
  }, [upd.waiting, screen.name]);

  const openUnit = useCallback(
    async (entry: UnitEntry) => {
      if (timeUp) {
        setScreen({ name: 'timeup' });
        return;
      }
      try {
        const unit = await loadUnit(entry);
        setEnglishRate(EN_RATE_BY_LEVEL[unit.level] ?? 0.9);
        setScreen({ name: 'lesson', unit });
      } catch (e) {
        setError((e as Error).message);
      }
    },
    [timeUp],
  );

  const goHome = useCallback(() => {
    stopSpeech();
    void checkForUpdate();
    setScreen(timeUp ? { name: 'timeup' } : { name: 'home' });
  }, [timeUp]);

  const lessonUnit = screen.name === 'lesson' ? screen.unit : null;
  const finishLesson = useCallback(() => lessonUnit && setScreen({ name: 'reward', unit: lessonUnit }), [lessonUnit]);
  const showTimeUp = useCallback(() => setScreen({ name: 'timeup' }), []);

  // Leaving the time-up screen once the parent extends the limit (or a new day starts).
  useEffect(() => {
    if (screen.name === 'timeup' && !timeUp && !parentOpen) setScreen({ name: 'home' });
  }, [screen.name, timeUp, parentOpen]);

  if (error) {
    return (
      <div className="screen error">
        <p>Không tải được bài học. Hãy kết nối mạng rồi mở lại app.</p>
        <small>{error}</small>
      </div>
    );
  }
  if (!ready || !manifest) return <div className="screen loading" />;

  return (
    <>
      {screen.name === 'start' && <Start onStart={() => setScreen(timeUp ? { name: 'timeup' } : { name: 'home' })} />}
      {screen.name === 'home' && <Home manifest={manifest} onOpenUnit={(u) => void openUnit(u)} onParent={() => setParentOpen(true)} />}
      {screen.name === 'lesson' && (
        <Lesson key={screen.unit.id} unit={screen.unit} onHome={goHome} onFinished={finishLesson} onTimeUp={showTimeUp} />
      )}
      {screen.name === 'reward' && <Reward unit={screen.unit} onHome={goHome} />}
      {screen.name === 'timeup' && <TimeUp onParent={() => setParentOpen(true)} />}
      {parentOpen && <ParentArea manifest={manifest} onClose={() => setParentOpen(false)} />}
      <div className="rotate" aria-hidden="true">
        <div>📱↻</div>
      </div>
    </>
  );
}
