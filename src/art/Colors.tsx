import type { ColorPicId, PaintThing } from '../content';

// "Red, Yellow, Green": paint pots to sort things by color.
const PAINT: Record<PaintThing, [string, string]> = {
  'paint-red': ['#e8564a', '#c43f34'],
  'paint-yellow': ['#f5c02e', '#d9a82a'],
  'paint-green': ['#5cbf6e', '#3fa35a'],
};

/** A paint pot with a drip of its color, in a 100 x 100 box. */
function PaintShape({ kind }: { kind: PaintThing }) {
  const [fill, dark] = PAINT[kind];
  return (
    <g>
      <path d="M16 34 L22 90 Q22 96 30 96 L70 96 Q78 96 78 90 L84 34 Z" fill="#eef1f4" stroke="#b8c0c9" strokeWidth="3" />
      <ellipse cx="50" cy="34" rx="34" ry="10" fill={fill} stroke={dark} strokeWidth="3" />
      <path d="M26 36 Q26 54 32 54 Q38 54 38 40 Q44 60 50 60 Q56 60 56 40 Q62 50 68 50 Q74 50 74 36 Z" fill={fill} />
      <rect x="30" y="66" width="40" height="18" rx="5" fill={fill} />
      <path d="M58 30 L84 4" stroke="#c98b52" strokeWidth="7" strokeLinecap="round" />
      <path d="M52 36 L58 28 L64 32 Z" fill={dark} />
    </g>
  );
}

/** A paint pot as a sort group icon. */
export function PaintIcon({ kind }: { kind: PaintThing }) {
  return (
    <svg viewBox="0 0 100 100" className="thing-icon" aria-label={kind}>
      <PaintShape kind={kind} />
    </svg>
  );
}

/** One "Red, Yellow, Green" picture by id: the three paint pots. */
export function ColorPic({ id, className = '' }: { id: ColorPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo color-pic ${id} ${className}`} role="img" aria-label={id}>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff6e8" />
      <path d="M20 120 Q100 30 180 120" stroke="#e8564a" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M36 122 Q100 54 164 122" stroke="#f5c02e" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M52 124 Q100 78 148 124" stroke="#5cbf6e" strokeWidth="12" fill="none" strokeLinecap="round" />
      <g transform="translate(6 150) scale(0.62)">
        <PaintShape kind="paint-red" />
      </g>
      <g transform="translate(69 150) scale(0.62)">
        <PaintShape kind="paint-yellow" />
      </g>
      <g transform="translate(132 150) scale(0.62)">
        <PaintShape kind="paint-green" />
      </g>
    </svg>
  );
}
