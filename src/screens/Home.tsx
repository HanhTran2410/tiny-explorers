import { Fragment, useEffect, useRef, useState } from 'react';
import { Momo } from '../art/Momo';
import type { Manifest, UnitEntry } from '../content';
import { say, sfx, stopSpeech } from '../speech';
import { useApp } from '../state';
import { LangToggle } from '../ui/LangToggle';
import { ParentGate } from '../ui/ParentGate';
import { StickerBadge, stickerName } from '../ui/StickerBadge';
import { useDragScroll } from '../ui/useDragScroll';

type Props = { manifest: Manifest; onOpenUnit: (u: UnitEntry) => void; onParent: () => void };

// Let Momo's greeting from the start screen finish first.
const HELLO_DONE_MS = 4500;
const PICK = { en: "Let's play! Tap the star.", vi: 'Mình cùng chơi nhé! Bé chạm vào ngôi sao nào.' };
const LOCKED = { en: 'Play this one first!', vi: 'Bé chơi bài này trước nhé!' };
// Level names from the spec. Each level is a starting point: its first lesson is always open,
// so a 4–5-year-old can start at Level 2 without playing all of Level 1 first.
const LEVEL_NAMES: Record<number, { en: string; vi: string; icon: string }> = {
  1: { en: 'Level 1 · Seed', vi: 'Hạt mầm', icon: '🌰' },
  2: { en: 'Level 2 · Sprout', vi: 'Cây non', icon: '🌱' },
  3: { en: 'Level 3 · Bloom', vi: 'Nở hoa', icon: '🌸' },
};

export function Home({ manifest, onOpenUnit, onParent }: Props) {
  const { progress, lang, settings } = useApp();
  const trackRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const albumRef = useRef<HTMLElement>(null);
  useDragScroll(mapRef);
  useDragScroll(albumRef);
  // The sticker just tapped; n changes on every tap so its bounce starts again.
  const [tapped, setTapped] = useState<{ id: string; n: number } | null>(null);
  const tapSticker = (id: string) => {
    sfx('tap');
    setTapped((t) => ({ id, n: (t?.n ?? 0) + 1 }));
    void say(stickerName(id), 'learn');
  };
  const hasLevels = new Set(manifest.units.map((u) => u.level)).size > 1;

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
      <div className="map" ref={mapRef}>
        <div className="track" ref={trackRef}>
          {manifest.units.map((u, i) => {
            const p = progress.units[u.id];
            const prev = manifest.units[i - 1];
            const firstOfLevel = !prev || prev.level !== u.level;
            // Within a level, lessons open one after another: the next one unlocks when the one before it is finished.
            // A finished lesson always stays open, even when a new lesson is added before it.
            const open = settings.unlockAll || firstOfLevel || !!p?.completed || !!progress.units[prev.id]?.completed;
            const current = open && !p?.completed;
            const level = LEVEL_NAMES[u.level];
            return (
              <Fragment key={u.id}>
                {firstOfLevel && hasLevels && level && (
                  <div className="level-sign" data-level={u.level}>
                    <span className="level-icon">{level.icon}</span>
                    <span className="label">{level.en}</span>
                    {lang === 'vi' && <small>{level.vi}</small>}
                  </div>
                )}
                <button
                  className={`node${u.review ? ' review' : ''}${current ? ' current' : ''}${p?.completed ? ' done' : ''}${open ? '' : ' locked'}`}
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
                  <span className="star">{!open ? '🔒' : p?.completed ? '★' : u.review ? '🔁' : '☆'}</span>
                  <span className="label">{u.title.en}</span>
                  {lang === 'vi' && u.title.vi && <small>{u.title.vi}</small>}
                </button>
              </Fragment>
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
      <footer className="album" ref={albumRef}>
        {progress.stickers.length === 0 ? (
          <div className="album-empty">⭐</div>
        ) : (
          progress.stickers.map((s) => (
            <StickerBadge
              key={tapped?.id === s ? `${s}-${tapped.n}` : s}
              id={s}
              className={`small${tapped?.id === s ? ' tapped' : ''}`}
              onTap={() => tapSticker(s)}
            />
          ))
        )}
      </footer>
      <div className="version-faint">v{__APP_VERSION__}</div>
    </div>
  );
}
