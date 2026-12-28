import { useEffect } from 'react';
import { Momo } from '../art/Momo';
import type { Unit } from '../content';
import { say, sfx, sleep, stopSpeech } from '../speech';
import { StickerBadge } from '../ui/StickerBadge';

const GOT_STICKER = { en: 'You got a sticker!', vi: 'Bé được tặng một hình dán!' };

export function Reward({ unit, onHome }: { unit: Unit; onHome: () => void }) {
  useEffect(() => {
    let live = true;
    void (async () => {
      sfx('sticker');
      await sleep(500);
      if (live && (await say(GOT_STICKER, 'instruction'))) await say(unit.outro, 'learn');
    })();
    return () => {
      live = false;
      stopSpeech();
    };
  }, [unit]);

  return (
    <div className="screen reward">
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 8) * 0.15}s` }} />
        ))}
      </div>
      <StickerBadge id={unit.sticker} className="big pop" />
      <Momo pose="wave" className="momo-lg reward-momo" />
      <button
        className="round-btn big-home"
        onClick={() => {
          sfx('tap');
          onHome();
        }}
        aria-label="Home"
      >
        🏠
      </button>
    </div>
  );
}
