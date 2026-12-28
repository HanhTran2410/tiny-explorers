import { Momo } from '../art/Momo';
import { requestPersist } from '../db';
import { say, sfx, unlockAudio } from '../speech';

const HELLO = { en: 'Hi! I am Momo.', vi: 'Chào bé! Tớ là Momo.' };

/** The first tap unlocks sound on iPad, so the app always opens on "tap Momo". */
export function Start({ onStart }: { onStart: () => void }) {
  const go = () => {
    unlockAudio();
    void requestPersist();
    sfx('tap');
    void say(HELLO, 'learn');
    onStart();
  };
  return (
    <div className="screen start" onPointerDown={go}>
      <div className="start-momo">
        <Momo pose="wave" className="momo-xl" />
        <div className="tap-hint">👆</div>
      </div>
      <h1 className="title">Tiny Explorers</h1>
      <div className="version-faint">v{__APP_VERSION__}</div>
    </div>
  );
}
