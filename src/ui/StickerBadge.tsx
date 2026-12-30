import { Picture } from '../art/Picture';
import type { Pic } from '../content';

const STICKERS: Record<string, { pic: Pic; bg: string }> = {
  'momo-jump': { pic: 'jump', bg: '#ffe28a' },
  'momo-smell': { pic: 'smell', bg: '#d6f0d0' },
  'momo-happy': { pic: 'clap', bg: '#ffd6e4' },
  'my-family': { pic: 'family', bg: '#d8ecff' },
  'my-home': { pic: 'house', bg: '#fff0c2' },
  'yummy-food': { pic: 'eat', bg: '#ffe0e0' },
  'weather': { pic: 'rainy', bg: '#d3dde8' },
  'school': { pic: 'school', bg: '#dff1ff' },
  'animals': { pic: 'dog', bg: '#e6f4dc' },
  'vehicles': { pic: 'bus', bg: '#fff3d6' },
  'playground': { pic: 'kite', bg: '#dff1ff' },
  'garden': { pic: 'flower', bg: '#e6f4dc' },
  'jobs': { pic: 'firefighter', bg: '#fff1e8' },
  'party': { pic: 'gift', bg: '#fff4f8' },
  'teddy': { pic: 'teddy', bg: '#e8ecff' },
  'long-short': { pic: 'pencil', bg: '#eef5ff' },
  'go-by-bus': { pic: 'go-bus', bg: '#fff4d6' },
  'want-play': { pic: 'on-swing', bg: '#e3f3ff' },
  'garden-grow': { pic: 'bloom', bg: '#e6f4dc' },
  'family-doing': { pic: 'dad-reading', bg: '#e8f1ff' },
  'pets': { pic: 'cat', bg: '#f3eefb' },
  'veggies': { pic: 'carrot', bg: '#eaf7e4' },
};

export function StickerBadge({ id, className = '' }: { id: string; className?: string }) {
  const s = STICKERS[id] ?? { pic: 'happy' as Pic, bg: '#d8ecff' };
  return (
    <div className={`sticker ${className}`} style={{ background: s.bg }}>
      <Picture pic={s.pic} />
    </div>
  );
}
