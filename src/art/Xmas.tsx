import type { XmasPicId, XmasThing } from '../content';
import { Momo } from './Momo';
import { GiftShape } from './Party';

// "Merry Christmas!": Momo decorates a tree step by step. Scenes are 200 x 270.
const RED = '#e8564a';
const GOLD = '#f5c02e';
const TREE = '#3f9a52';
const TREE_LIGHT = '#5cbf6e';

function Ball({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g>
      <rect x={x - r * 0.35} y={y - r - r * 0.4} width={r * 0.7} height={r * 0.5} rx="1" fill="#c9b8a8" />
      <circle cx={x} cy={y} r={r} fill={color} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.25} fill="#fff" opacity="0.6" />
    </g>
  );
}

function StarShape({ x, y, r }: { x: number; y: number; r: number }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
  });
  return <polygon points={pts.join(' ')} fill={GOLD} stroke="#d9a82a" strokeWidth="2" strokeLinejoin="round" />;
}

function Bell({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-24 18 Q-22 -22 0 -24 Q22 -22 24 18 Z" fill={GOLD} stroke="#d9a82a" strokeWidth="2.5" />
      <rect x="-30" y="16" width="60" height="8" rx="4" fill="#d9a82a" />
      <circle cx="0" cy="28" r="7" fill="#d9a82a" />
      <path d="M-8 -24 Q0 -36 8 -24" fill="none" stroke={RED} strokeWidth="5" />
    </g>
  );
}

/** The tree, centred on x = 100, standing on y = 238; `balls` and `star` add the decorations. */
function Tree({ balls, star, x = 112 }: { balls: boolean; star: boolean; x?: number }) {
  return (
    <g>
      <rect x={x - 10} y="214" width="20" height="26" fill="#8a5a34" />
      <path d={`M${x} 40 L${x + 40} 100 H${x + 24} L${x + 58} 156 H${x + 36} L${x + 74} 216 H${x - 74} L${x - 36} 156 H${x - 58} L${x - 24} 100 H${x - 40} Z`} fill={TREE} />
      <path d={`M${x} 40 L${x + 18} 68 L${x - 6} 92 Z`} fill={TREE_LIGHT} opacity="0.6" />
      {balls && (
        <g>
          <path d={`M${x - 40} 120 Q${x} 136 ${x + 34} 116 M${x - 56} 184 Q${x} 200 ${x + 56} 178`} stroke={GOLD} strokeWidth="3" fill="none" />
          <Ball x={x - 22} y={110} r={8} color={RED} />
          <Ball x={x + 18} y={130} r={8} color={GOLD} />
          <Ball x={x - 34} y={172} r={9} color={GOLD} />
          <Ball x={x + 4} y={168} r={9} color={RED} />
          <Ball x={x + 40} y={196} r={9} color={RED} />
          <Ball x={x - 50} y={204} r={8} color={RED} />
        </g>
      )}
      {star && <StarShape x={x} y={40} r={20} />}
    </g>
  );
}

function Room() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fdeee6" />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
    </g>
  );
}

function Scene({ id }: { id: XmasPicId }) {
  switch (id) {
    case 'plain-tree':
      return (
        <g>
          <Room />
          <Tree balls={false} star={false} />
          <g transform="translate(-26 98) scale(0.56)">
            <Momo pose="see" asGroup />
          </g>
        </g>
      );
    case 'hang-balls':
      return (
        <g>
          <Room />
          <Tree balls star={false} />
          <g transform="translate(-26 98) scale(0.56)">
            <Momo pose="hold" asGroup />
          </g>
          <Ball x={70} y={140} r={9} color={RED} />
        </g>
      );
    case 'put-star':
      return (
        <g>
          <Room />
          <Tree balls star={false} />
          <g transform="translate(-20 26) scale(0.6)">
            <Momo pose="jump" asGroup />
          </g>
          <StarShape x={86} y={70} r={18} />
        </g>
      );
    case 'merry-xmas':
      return (
        <g>
          <Room />
          <Tree balls star />
          <g transform="translate(-26 98) scale(0.56)">
            <Momo pose="happy" asGroup />
          </g>
          <g transform="translate(150 224) scale(0.34)">
            <GiftShape />
          </g>
          <g transform="translate(184 230) scale(0.22)">
            <GiftShape />
          </g>
        </g>
      );
  }
}

/** One "Merry Christmas!" picture by id. */
export function XmasPic({ id, className = '' }: { id: XmasPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo xmas-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}

function ThingShape({ kind, n = 0 }: { kind: XmasThing | 'bauble'; n?: number }) {
  switch (kind) {
    case 'ball-red':
      return <Ball x={50} y={56} r={34} color={RED} />;
    case 'ball-gold':
      return <Ball x={50} y={56} r={34} color={GOLD} />;
    case 'bell':
      return <Bell x={50} y={50} s={1.3} />;
    case 'bauble':
      return <Ball x={50} y={56} r={34} color={[RED, GOLD, '#4f9be8', TREE_LIGHT][n % 4]} />;
  }
}

export function XmasIcon({ kind, n, className = 'thing-icon' }: { kind: XmasThing | 'bauble'; n?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      <ThingShape kind={kind} n={n} />
    </svg>
  );
}
