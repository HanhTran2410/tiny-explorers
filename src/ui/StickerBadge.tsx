import { Momo } from '../art/Momo';
import type { Pose } from '../content';

const STICKERS: Record<string, { pose: Pose; bg: string }> = {
  'momo-jump': { pose: 'jump', bg: '#ffe28a' },
  'momo-smell': { pose: 'smell', bg: '#d6f0d0' },
  'momo-happy': { pose: 'clap', bg: '#ffd6e4' },
};

export function StickerBadge({ id, className = '' }: { id: string; className?: string }) {
  const s = STICKERS[id] ?? { pose: 'happy' as Pose, bg: '#d8ecff' };
  return (
    <div className={`sticker ${className}`} style={{ background: s.bg }}>
      <Momo pose={s.pose} />
    </div>
  );
}
