import { useEffect, useRef } from 'react';
import { Momo } from '../art/Momo';
import type { Manifest, UnitEntry } from '../content';
import { say, sfx, stopSpeech } from '../speech';
import { useApp } from '../state';
import { LangToggle } from '../ui/LangToggle';
import { ParentGate } from '../ui/ParentGate';
import { StickerBadge } from '../ui/StickerBadge';

type Props = { manifest: Manifest; onOpenUnit: (u: UnitEntry) => void; onParent: () => void };

// Let Momo's greeting from the start screen finish first.
const HELLO_DONE_MS = 4500;
const PICK = { en: "Let's play! Tap the star.", vi: 'Mình cùng chơi nhé! Bé chạm vào ngôi sao nào.' };
const LOCKED = { en: 'Play this one first!', vi: 'Bé chơi bài này trước nhé!' };

export function Home({ manifest, onOpenUnit, onParent }: Props) {
  const { progress, lang, settings } = useApp();
  const trackRef = useRef<HTMLDivElement>(null);

  // Bring the lesson to play next (or, when all are done, the last one finished) into view on the scrolling trail.
  useEffect(() => {
    const track = trackRef.current;
    const target = track?.querySelector('.node.current') ?? [...(track?.querySelectorAll('.node.done') ?? [])].pop();
    target?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => void say(PICK, 'instruction'), HELLO_DONE_MS);
    return () => {
      window.clearTimeout(id);
      stopSpeech();
    };
  }, []);

  return (
    <div className="screen home">
      <header className="topbar">
        <ParentGate onOpen={onParent} />
        <div className="grow" />
        <LangToggle onChange={() => void say(PICK, 'instruction')} />
      </header>
      <div className="map">
        <div className="track" ref={trackRef}>
          {manifest.units.map((u, i) => {
            const p = progress.units[u.id];
            // Units open one after another: the next one unlocks when the one before it is finished.
            const open = settings.unlockAll || i === 0 || !!progress.units[manifest.units[i - 1].id]?.completed;
            const current = open && !p?.completed;
            return (
              <button
                key={u.id}
                className={`node${current ? ' current' : ''}${p?.completed ? ' done' : ''}${open ? '' : ' locked'}`}
                onClick={() => {
                  if (!open) {
                    sfx('wrong');
                    void say(LOCKED, 'instruction');
                    return;
                  }
                  sfx('tap');
                  onOpenUnit(u);
                }}
              >
                <span className="star">{!open ? '🔒' : p?.completed ? '★' : '☆'}</span>
                <span className="label">{u.title.en}</span>
                {lang === 'vi' && u.title.vi && <small>{u.title.vi}</small>}
              </button>
            );
          })}
          {(manifest.comingSoon ?? []).map((c, i) => (
            <div key={i} className="node locked" aria-label="Coming soon">
              <span className="star">🔒</span>
              <span className="label">{c.title.en}</span>
            </div>
          ))}
        </div>
      </div>
      <Momo pose="happy" className="home-momo" />
      <footer className="album">
        {progress.stickers.length === 0 ? (
          <div className="album-empty">⭐</div>
        ) : (
          progress.stickers.map((s) => <StickerBadge key={s} id={s} className="small" />)
        )}
      </footer>
      <div className="version-faint">v{__APP_VERSION__}</div>
    </div>
  );
}
