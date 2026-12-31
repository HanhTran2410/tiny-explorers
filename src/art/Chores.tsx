import type { ChorePicId } from '../content';
import { Toy } from './Bedroom';
import { MealShape } from './Meals';
import { Momo } from './Momo';

// "I Help at Home": Momo doing small jobs, in the 200 x 270 box.
// Momo is drawn at 0.8 from (20, 54) unless said otherwise, so the "clap" hands meet at about (100, 195).

function Kitchen() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#e9f4f1" />
      <g stroke="#d3e6e1" strokeWidth="2">
        <path d="M0 40 H200 M0 80 H200 M0 120 H200 M50 0 V160 M100 0 V160 M150 0 V160" />
      </g>
    </g>
  );
}

function Floor({ wall, floor }: { wall: string; floor: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={wall} />
      <path d="M0 214 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill={floor} />
    </g>
  );
}

function Bubbles({ spots }: { spots: [number, number, number][] }) {
  return (
    <g fill="#fff" stroke="#bfe0f5" strokeWidth="2">
      {spots.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
      ))}
    </g>
  );
}

function Dishes() {
  return (
    <g>
      <Kitchen />
      <g transform="translate(20 54) scale(0.8)">
        <Momo pose="clap" asGroup />
      </g>
      {/* the sink in front, Momo's hands and a plate in the water */}
      <rect x="10" y="206" width="180" height="56" rx="10" fill="#c9d4dc" />
      <rect x="40" y="206" width="120" height="18" rx="6" fill="#8fc8f5" />
      <ellipse cx="100" cy="200" rx="26" ry="9" fill="#fff" stroke="#e0d6cc" strokeWidth="3" />
      <Bubbles
        spots={[
          [62, 200, 8],
          [76, 192, 6],
          [128, 196, 9],
          [142, 204, 6],
          [150, 186, 5],
        ]}
      />
    </g>
  );
}

function Plants() {
  // the watering can hangs from Momo's raised right hand at (170, 104) in Momo's box
  const k = 0.72;
  const [mx, my] = [-6, 74];
  const [hx, hy] = [mx + 170 * k, my + 104 * k];
  return (
    <g>
      <Floor wall="#e6f4ff" floor="#8fd47e" />
      <g transform={`translate(${mx} ${my}) scale(${k})`}>
        <Momo pose="hold" asGroup />
      </g>
      <g transform={`translate(${hx} ${hy}) rotate(20)`}>
        <path d="M-4 0 Q4 -14 14 0" stroke="#3f7fd0" strokeWidth="4" fill="none" />
        <rect x="-10" y="0" width="34" height="28" rx="5" fill="#4f9be8" />
        <path d="M24 8 L48 -4 L50 2 L26 16 Z" fill="#4f9be8" />
      </g>
      <g fill="#8fc8f5">
        <path d="M168 150 q-3 6 0 9 q3 -3 0 -9 Z" />
        <path d="M176 164 q-3 6 0 9 q3 -3 0 -9 Z" />
        <path d="M164 176 q-3 6 0 9 q3 -3 0 -9 Z" />
      </g>
      <path d="M148 232 L152 260 L188 260 L192 232 Z" fill="#c98b52" />
      <g fill="#5cbf6e">
        <ellipse cx="160" cy="212" rx="9" ry="18" transform="rotate(-25 160 212)" />
        <ellipse cx="180" cy="210" rx="9" ry="18" transform="rotate(25 180 210)" />
        <ellipse cx="170" cy="200" rx="8" ry="20" />
      </g>
    </g>
  );
}

function ToysAway() {
  return (
    <g>
      <Floor wall="#fdeedd" floor="#e7c9a3" />
      <g transform="translate(-10 62) scale(0.74)">
        <Momo pose="clap" asGroup />
      </g>
      <Toy kind="ball" x={66} y={198} k={0.7} color="#4f9be8" />
      {/* the toy box, already holding a teddy and a book */}
      <Toy kind="teddy" x={154} y={206} k={0.8} />
      <Toy kind="book" x={178} y={206} k={0.6} />
      <rect x="118" y="198" width="76" height="56" rx="6" fill="#e8564a" />
      <rect x="118" y="198" width="76" height="12" rx="4" fill="#c43f34" />
      <text x="156" y="238" fontSize="13" fontWeight="900" textAnchor="middle" fill="#fff" fontFamily="system-ui, sans-serif">
        TOYS
      </text>
    </g>
  );
}

function SetTable() {
  return (
    <g>
      <Floor wall="#fff3dc" floor="#e7c9a3" />
      <g transform="translate(20 40) scale(0.8)">
        <Momo pose="clap" asGroup />
      </g>
      {/* the table top in front of Momo, with two places set */}
      <rect x="6" y="196" width="188" height="16" rx="6" fill="#c98b52" />
      <rect x="20" y="212" width="12" height="46" fill="#a86c3a" />
      <rect x="168" y="212" width="12" height="46" fill="#a86c3a" />
      <g transform="translate(14 164) scale(0.34)">
        <MealShape kind="plate" />
      </g>
      <g transform="translate(146 160) scale(0.36)">
        <MealShape kind="cup" />
      </g>
      <ellipse cx="100" cy="182" rx="24" ry="8" fill="#fff" stroke="#e0d6cc" strokeWidth="3" />
    </g>
  );
}

/** One "I Help at Home" picture by id. */
export function ChorePic({ id, className = '' }: { id: ChorePicId; className?: string }) {
  const body = { 'help-dishes': <Dishes />, 'help-plants': <Plants />, 'toys-away': <ToysAway />, 'set-table': <SetTable /> }[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo chore-pic ${id} ${className}`} role="img" aria-label={id}>
      {body}
    </svg>
  );
}
