import { useCallback, useEffect, useState } from 'react';
import { PipShape } from '../art/Bedroom';
import { Member } from '../art/Family';
import { Momo } from '../art/Momo';
import { Picture } from '../art/Picture';
import type { DialogueLine, StoryActivity } from '../content';
import { say, sfx, stopSpeech } from '../speech';
import { useReplay, type ActivityProps } from './kit';

const VIEW: Record<DialogueLine['who'], string> = { pip: '-4 20 128 96', momo: '36 44 128 128', mom: '40 44 120 120' };

/** A small round face that says who is talking. */
function Face({ who }: { who: DialogueLine['who'] }) {
  return (
    <svg viewBox={VIEW[who]} className={`face face-${who}`} aria-label={who}>
      {who === 'pip' ? <PipShape /> : who === 'mom' ? <Member who="mom" /> : <Momo pose="stand" asGroup />}
    </svg>
  );
}

function Words({ text, word }: { text: string; word: number }) {
  return (
    <>
      {text.split(/\s+/).map((w, i) => (
        <span key={i} className={i === word ? 'w on' : 'w'}>
          {w}
        </span>
      ))}
    </>
  );
}

export function Story({ act, onDone }: ActivityProps<StoryActivity>) {
  const [page, setPage] = useState(0);
  const [word, setWord] = useState(-1);
  const [line, setLine] = useState(-1);
  const [heard, setHeard] = useState(false);
  const p = act.pages[page];

  const play = useCallback(
    async (slow = false) => {
      if (!p.lines) {
        const ok = await say(p.text, 'learn', { slow, onWord: setWord });
        if (ok) setHeard(true);
        return;
      }
      // A dialogue: each line in its speaker's voice, one after the other; a page turn or a replay stops it.
      for (let i = 0; i < p.lines.length; i++) {
        setLine(i);
        const l = p.lines[i];
        if (!(await say(l.text, 'learn', { slow, onWord: setWord, speaker: l.who }))) return;
      }
      setLine(-1);
      setHeard(true);
    },
    [p],
  );

  useEffect(() => {
    setHeard(false);
    setLine(-1);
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
    <div className={`story${p.lines ? ' dialogue' : ''}`}>
      <div className="story-stage" onPointerDown={() => void play()}>
        <Picture pic={p.pose} highlight={p.highlight ?? null} className="momo-xl" />
        {p.lines && (
          <div className="talk" aria-live="polite">
            {p.lines.map((l, i) => (
              <div key={i} className={`say-line say-${l.who}${i === line ? ' speaking' : ''}`}>
                <Face who={l.who} />
                <div className="say-bubble">
                  <Words text={l.text.en} word={i === line ? word : -1} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {!p.lines && (
        <div className="story-text" aria-live="polite">
          <Words text={p.text.en} word={word} />
        </div>
      )}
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
