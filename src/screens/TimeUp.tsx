import { useEffect } from 'react';
import { Momo } from '../art/Momo';
import { say, stopSpeech } from '../speech';
import { ParentGate } from '../ui/ParentGate';

const BYE = { en: 'Time to rest. See you tomorrow!', vi: 'Hôm nay mình học đủ rồi. Hẹn gặp lại bé ngày mai nhé!' };

/** Shown when the parent's daily limit is reached; only the parent area can extend it. */
export function TimeUp({ onParent }: { onParent: () => void }) {
  useEffect(() => {
    void say(BYE, 'learn');
    return () => stopSpeech();
  }, []);
  return (
    <div className="screen timeup">
      <header className="topbar">
        <ParentGate onOpen={onParent} />
      </header>
      <Momo pose="wave" className="momo-xl" />
      <div className="moon" aria-hidden="true">🌙</div>
    </div>
  );
}
