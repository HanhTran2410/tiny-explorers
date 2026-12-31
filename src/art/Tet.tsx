import type { TetPicId } from '../content';
import { Momo } from './Momo';

// "Happy New Year!" (Tết): red envelopes, peach blossoms and a square rice cake, in the 200 x 270 box.
// Things are drawn in a 100 x 100 box.
const RED = '#e23b30';
const GOLD = '#f5c02e';

function EnvelopeShape() {
  return (
    <g>
      <rect x="22" y="8" width="56" height="84" rx="6" fill={RED} stroke="#b82a22" strokeWidth="3" />
      <path d="M22 30 L50 46 L78 30" stroke="#b82a22" strokeWidth="3" fill="none" />
      <circle cx="50" cy="62" r="12" fill={GOLD} />
      <circle cx="50" cy="62" r="6" fill="none" stroke={RED} strokeWidth="2.5" />
      <path d="M30 84 H70" stroke={GOLD} strokeWidth="3" />
    </g>
  );
}

function RiceCakeShape() {
  return (
    <g>
      <rect x="12" y="20" width="76" height="70" rx="4" fill="#5c9e4a" stroke="#3f7a33" strokeWidth="3" />
      <path d="M14 28 H86 M14 82 H86" stroke="#7fbf68" strokeWidth="3" />
      <g stroke="#e8d9b0" strokeWidth="4">
        <path d="M38 20 V90 M62 20 V90 M12 44 H88 M12 66 H88" />
      </g>
    </g>
  );
}

function Blossom({ x, y, r = 7 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      {Array.from({ length: 5 }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        return <circle key={i} cx={x + r * Math.cos(a)} cy={y + r * Math.sin(a)} r={r * 0.72} fill="#ff9ec0" />;
      })}
      <circle cx={x} cy={y} r={r * 0.4} fill="#e2557f" />
    </g>
  );
}

const BLOSSOMS: [number, number][] = [
  [40, 60], [70, 44], [102, 64], [128, 40], [150, 70], [60, 96], [118, 98], [90, 30], [166, 106], [30, 128], [140, 130], [84, 124],
];

function PeachBranch() {
  return (
    <g>
      <path d="M100 250 Q96 180 100 140 M100 170 Q60 140 40 60 M100 150 Q130 110 128 40 M100 190 Q150 160 166 106 M100 200 Q50 180 30 128" stroke="#6b4331" strokeWidth="6" fill="none" strokeLinecap="round" />
      {BLOSSOMS.map(([x, y]) => (
        <Blossom key={`${x}-${y}`} x={x} y={y} />
      ))}
    </g>
  );
}

function Banner() {
  return (
    <g>
      <rect x="18" y="18" width="164" height="34" rx="8" fill={RED} />
      <text x="100" y="41" fontSize="15" fontWeight="900" textAnchor="middle" fill={GOLD} fontFamily="system-ui, sans-serif">
        HAPPY NEW YEAR
      </text>
    </g>
  );
}

function Scene({ id }: { id: TetPicId }) {
  switch (id) {
    case 'tet-greet':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff1e6" />
          <Banner />
          <g transform="translate(20 60) scale(0.8)">
            <Momo pose="wave" asGroup />
          </g>
        </g>
      );
    case 'get-envelope': {
      // Momo's raised right hand is at (170, 104) in Momo's box; the envelope sits in it.
      const k = 0.78;
      const [mx, my] = [4, 60];
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff1e6" />
          <g transform={`translate(${mx} ${my}) scale(${k})`}>
            <Momo pose="hold" asGroup />
          </g>
          <g transform={`translate(${mx + 170 * k - 22} ${my + 104 * k - 40}) scale(0.44)`}>
            <EnvelopeShape />
          </g>
          <g fill={GOLD}>
            <path d="M168 40 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z" />
            <path d="M184 92 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" />
          </g>
        </g>
      );
    }
    case 'peach-blossom':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff6f0" />
          <path d="M70 230 H130 L124 262 H76 Z" fill="#c98b52" />
          <PeachBranch />
        </g>
      );
    case 'rice-cake':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff6e8" />
          <ellipse cx="100" cy="222" rx="80" ry="12" fill="#e0d6cc" />
          <g transform="translate(24 66) scale(1.52)">
            <RiceCakeShape />
          </g>
        </g>
      );
    case 'red-envelope':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff1e6" />
          <g transform="translate(20 50) scale(1.6)">
            <EnvelopeShape />
          </g>
        </g>
      );
  }
}

/** One "Happy New Year!" picture by id. */
export function TetPic({ id, className = '' }: { id: TetPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo tet-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}

/** For counting: one red envelope. */
export function EnvelopeIcon() {
  return (
    <svg viewBox="16 4 68 92" aria-label="red envelope">
      <EnvelopeShape />
    </svg>
  );
}
