import type { FeelPicId, FeelThing } from '../content';
import { PipShape } from './Bedroom';
import { Ball } from './Home';
import { Momo } from './Momo';

// "I Am Happy Because ...": each feeling with its reason. Scenes are 200 x 270.
// Momo sits at translate(20 40) scale(0.8), so a point (px, py) on Momo lands at (20 + 0.8 px, 40 + 0.8 py).
const BLOCKS = ['#e8564a', '#4f9be8', '#f5c02e', '#5cbf6e', '#ff8fb8'];

function Room({ wall }: { wall: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={wall} />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
    </g>
  );
}

/** A toy block with a letter-like dot, centred on (x, y). */
function Block({ x, y, s = 22, color, turn = 0 }: { x: number; y: number; s?: number; color: string; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.16} fill={color} stroke="#00000022" strokeWidth="2" />
      <circle r={s * 0.18} fill="#fff" opacity="0.85" />
    </g>
  );
}

function Sparkle({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${k})`} d="M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5 Z" fill="#f5c02e" />;
}

function Heart({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${k})`} d="M0 -3 C0 -10 -11 -10 -11 -2 C-11 5 0 9 0 12 C0 9 11 5 11 -2 C11 -10 0 -10 0 -3 Z" fill="#ff6f91" />;
}

function Scene({ id }: { id: FeelPicId }) {
  switch (id) {
    case 'happy-ball':
      return (
        <g>
          <Room wall="#fff4d6" />
          <g transform="translate(20 40) scale(0.8)">
            <Momo pose="hold" asGroup />
          </g>
          <Ball cx={160} cy={104} r={22} color="#e8564a" />
          <path d="M146 92 Q152 86 160 86" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
          <Sparkle x={132} y={76} />
          <Sparkle x={186} y={82} k={0.8} />
          <Sparkle x={184} y={130} k={0.6} />
          <text x="60" y="40" textAnchor="middle" fontSize="20" fontWeight="800" fill="#f59a2e">New!</text>
        </g>
      );
    case 'sad-icecream':
      return (
        <g>
          <Room wall="#e6f0fb" />
          <g transform="translate(14 40) scale(0.8)">
            <Momo pose="sad" asGroup />
            <path d="M76 112 Q72 124 76 128 Q80 124 76 112 Z" fill="#8fc3f0" />
          </g>
          {/* the ice cream on the floor: a pink splat and the cone upside down */}
          <path d="M132 246 Q136 232 150 236 Q156 226 168 234 Q182 232 184 246 Q186 256 170 254 Q158 260 146 254 Q128 256 132 246 Z" fill="#ff8fb8" />
          <path d="M146 222 L158 246 L170 222 Z" fill="#e0a868" transform="rotate(180 158 236)" />
          <path d="M150 238 L164 228 M152 246 L166 236" stroke="#c98b55" strokeWidth="1.6" />
          <circle cx="176" cy="226" r="3" fill="#e8564a" />
          <text x="100" y="36" textAnchor="middle" fontSize="20" fontWeight="800" fill="#4f9be8">Oh no!</text>
        </g>
      );
    case 'angry-tower':
      return (
        <g>
          <Room wall="#ffe9e3" />
          <g transform="translate(20 34) scale(0.8)">
            <Momo pose="angry" asGroup />
          </g>
          {/* the tower has fallen: blocks all over the floor */}
          <Block x={28} y={236} color={BLOCKS[0]} turn={-15} />
          <Block x={52} y={244} color={BLOCKS[1]} turn={20} />
          <Block x={24} y={212} color={BLOCKS[2]} turn={35} s={18} />
          <Block x={150} y={244} color={BLOCKS[3]} turn={-25} />
          <Block x={176} y={236} color={BLOCKS[4]} turn={10} />
          <Block x={170} y={212} color={BLOCKS[0]} turn={-40} s={18} />
          <text x="100" y="34" textAnchor="middle" fontSize="20" fontWeight="800" fill="#e8564a">Grr!</text>
        </g>
      );
    case 'tired-run':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#dff1ff" />
          <path d="M0 214 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#8fd18f" />
          <path d="M0 232 H200" stroke="#fff" strokeWidth="4" strokeDasharray="14 10" />
          <circle cx="30" cy="34" r="16" fill="#f5c02e" />
          <g transform="translate(20 40) scale(0.8)">
            <Momo pose="sleepy" asGroup />
          </g>
          <g fill="#8fc3f0">
            <path d="M52 96 Q48 106 52 110 Q56 106 52 96 Z" />
            <path d="M148 96 Q144 106 148 110 Q152 106 148 96 Z" />
            <path d="M40 120 Q36 130 40 134 Q44 130 40 120 Z" />
          </g>
          <text x="100" y="262" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">Phew!</text>
        </g>
      );
    case 'feel-hug':
      return (
        <g>
          <Room wall="#fdeefe" />
          <g transform="translate(4 44) scale(0.78)">
            <Momo pose="happy" asGroup />
          </g>
          <g transform="translate(120 128) scale(0.62)">
            <PipShape />
          </g>
          <Heart x={100} y={40} k={1.3} />
          <Heart x={62} y={56} k={0.8} />
          <Heart x={150} y={60} k={0.9} />
        </g>
      );
  }
}

/** Level 3 "I Am Happy Because ..." scenes. */
export function FeelPic({ id, className = '' }: { id: FeelPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo feel-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}

/** A toy block for counting and word cards. */
export function FeelIcon({ kind, n = 0, className = 'thing-icon' }: { kind: FeelThing; n?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      {kind === 'block' && <Block x={50} y={52} s={70} color={BLOCKS[n % BLOCKS.length]} />}
    </svg>
  );
}
