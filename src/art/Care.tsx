import type { ReactElement } from 'react';
import type { CarePicId } from '../content';
import { Momo } from './Momo';

// Level 2 "I Wash My Hands": Momo washing hands, brushing teeth and in the bath. 200 x 270 box.
// Momo is drawn at 0.8 from (20, 54) like the weather scenes: a point (x, y) of Momo's box lands at (20 + 0.8x, 54 + 0.8y).
const WATER = '#9cd3f5';
const BLUE = '#4f9be8';
const YELLOW = '#f5c02e';

function Room({ bg }: { bg: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={bg} />
      <g stroke="#fff" strokeWidth="2" opacity="0.6">
        {[40, 80, 120].map((y) => (
          <line key={y} x1="0" y1={y} x2="200" y2={y} />
        ))}
        {[50, 100, 150].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="140" />
        ))}
      </g>
    </g>
  );
}

function Bubbles({ at }: { at: [number, number, number][] }) {
  return (
    <g>
      {at.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill="#fff" stroke="#cfe3f5" strokeWidth="1.5" />
          <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.25} fill="#e6f4ff" />
        </g>
      ))}
    </g>
  );
}

function WashHands() {
  return (
    <g>
      <Room bg="#e3f1fb" />
      <g transform="translate(20 54) scale(0.8)">
        <Momo pose="clap" asGroup />
      </g>
      {/* soapy hands over the basin, with a few drops of water */}
      <g fill={WATER}>
        {[
          [70, 204],
          [132, 206],
          [100, 206],
        ].map(([x, y]) => (
          <path key={x} d={`M${x} ${y - 7} q5 7 0 10 q-5 -3 0 -10 Z`} />
        ))}
      </g>
      <Bubbles
        at={[
          [84, 196, 7],
          [116, 194, 8],
          [100, 186, 6],
          [76, 182, 5],
          [124, 180, 5],
        ]}
      />
      <path d="M30 212 h140 q-6 46 -70 46 q-64 0 -70 -46 Z" fill="#fff" stroke="#cfe3f5" strokeWidth="3" />
      <ellipse cx="100" cy="212" rx="70" ry="9" fill="#d8ecfa" />
      <rect x="132" y="200" width="24" height="12" rx="5" fill="#ff9fc0" />
    </g>
  );
}

function BrushTeeth() {
  return (
    <g>
      <Room bg="#e8f4ec" />
      <g transform="translate(20 54) scale(0.8)">
        <Momo pose="eat" asGroup />
      </g>
      {/* toothpaste foam over the apple the "eat" pose holds, then the brush into the mouth */}
      <Bubbles
        at={[
          [114, 166, 9],
          [124, 158, 7],
          [126, 172, 7],
          [108, 158, 5],
          [122, 150, 6],
        ]}
      />
      <line x1="112" y1="168" x2="150" y2="200" stroke={BLUE} strokeWidth="7" strokeLinecap="round" />
      <rect x="98" y="160" width="18" height="9" rx="3" fill="#fff" stroke="#cfe3f5" strokeWidth="1.5" />
    </g>
  );
}

function RubberDuck({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0" rx="14" ry="9" fill={YELLOW} />
      <circle cx="9" cy="-10" r="7" fill={YELLOW} />
      <path d="M15 -11 l7 2 l-7 3 Z" fill="#f59a2e" />
      <circle cx="10" cy="-12" r="1.5" fill="#3a2418" />
    </g>
  );
}

function TakeBath() {
  return (
    <g>
      <Room bg="#e6eefb" />
      <g transform="translate(40 66) scale(0.6)">
        <Momo pose="happy" asGroup />
      </g>
      <path d="M12 176 h176 v20 q0 52 -60 52 h-56 q-60 0 -60 -52 Z" fill="#fff" stroke="#cfe3f5" strokeWidth="3" />
      <rect x="44" y="244" width="10" height="16" rx="4" fill="#b8c4d0" />
      <rect x="146" y="244" width="10" height="16" rx="4" fill="#b8c4d0" />
      <Bubbles
        at={[
          [28, 172, 9],
          [46, 166, 11],
          [66, 172, 8],
          [134, 170, 9],
          [152, 164, 11],
          [172, 172, 8],
          [56, 100, 6],
          [150, 86, 7],
          [166, 116, 4],
        ]}
      />
      <RubberDuck x={150} y={208} />
    </g>
  );
}

/** A toothbrush lying on its side, in a 100 x 100 box. */
function ToothbrushShape() {
  return (
    <g transform="rotate(-35 50 50)">
      <rect x="10" y="46" width="62" height="10" rx="5" fill={BLUE} />
      <rect x="68" y="40" width="24" height="10" rx="3" fill="#fff" stroke="#9fb8e0" strokeWidth="2" />
      <path d="M70 40 v-6 M75 40 v-6 M80 40 v-6 M85 40 v-6 M90 40 v-6" stroke="#9fb8e0" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

const SCENES: Record<CarePicId, () => ReactElement> = { 'wash-hands': WashHands, 'brush-teeth': BrushTeeth, 'take-bath': TakeBath };

/** One "I Wash My Hands" picture by id. */
export function CarePic({ id, className = '' }: { id: CarePicId; className?: string }) {
  const Body = SCENES[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo care-pic ${id} ${className}`} role="img" aria-label={id}>
      <Body />
    </svg>
  );
}

/** For counting: one toothbrush, or one rubber duck. */
export function CareIcon({ kind, className }: { kind: 'toothbrush' | 'rubber-duck'; className?: string }) {
  return kind === 'toothbrush' ? (
    <svg viewBox="0 0 100 100" className={className} aria-label="toothbrush">
      <ToothbrushShape />
    </svg>
  ) : (
    <svg viewBox="-18 -20 42 32" className={className} aria-label="rubber duck">
      <RubberDuck x={0} y={0} />
    </svg>
  );
}
