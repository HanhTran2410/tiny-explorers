import { useCallback, useEffect, useState } from 'react';
import { Picture } from '../art/Picture';
import type { StoryActivity } from '../content';
import { say, sfx, stopSpeech } from '../speech';
import { useReplay, type ActivityProps } from './kit';

export function Story({ act, onDone }: ActivityProps<StoryActivity>) {
  const [page, setPage] = useState(0);
  const [word, setWord] = useState(-1);
  const [heard, setHeard] = useState(false);
  const p = act.pages[page];

  const play = useCallback(
    async (slow = false) => {
      const ok = await say(p.text, 'learn', { slow, onWord: setWord });
      if (ok) setHeard(true);
    },
    [p],
  );

  useEffect(() => {
    setHeard(false);
    void play();
    return () => stopSpeech();
  }, [play]);

  useReplay((slow) => void play(slow));

  const go = (delta: number) => {
    sfx('page');
    setWord(-1);
    if (page + delta >= act.pages.length) onDone();
    else setPage(Math.max(0, page + delta));
  };

  return (
    <div className="story">
      <div className="story-stage" onPointerDown={() => void play()}>
        <Picture pic={p.pose} highlight={p.highlight ?? null} className="momo-xl" />
      </div>
      <div className="story-text" aria-live="polite">
        {p.text.en.split(/\s+/).map((w, i) => (
          <span key={i} className={i === word ? 'w on' : 'w'}>
            {w}
          </span>
        ))}
      </div>
      <button className="nav prev" disabled={page === 0} onClick={() => go(-1)} aria-label="Previous page">
        ◀
      </button>
      <button className={`nav next${heard ? ' bounce' : ''}`} onClick={() => go(1)} aria-label="Next page">
        ▶
      </button>
      <div className="page-dots">
        {act.pages.map((_, i) => (
          <i key={i} className={i === page ? 'on' : ''} />
        ))}
      </div>
    </div>
  );
}
