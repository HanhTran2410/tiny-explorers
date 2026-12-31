import type { BirthdayPicId, BirthdayThing } from '../content';
import { PipShape } from './Bedroom';
import { Momo } from './Momo';
import { GiftShape } from './Party';

// "Happy Birthday, Momo!": four years old, a wish, blowing out the candles and a present from Pip.
// Scenes are 200 x 270; icons are 100 x 100.
const INK = '#3a2418';
const PINK = '#ff8fb8';
const YELLOW = '#f5c02e';
const CANDLES = ['#4f9be8', '#5cbf6e', '#e8564a', YELLOW];

function Balloon({ x, y, r, color, label }: { x: number; y: number; r: number; color: string; label?: string }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r * 0.85} ry={r} fill={color} />
      <path d={`M${x - 4} ${y + r} L${x + 4} ${y + r} L${x} ${y + r + 6} Z`} fill={color} />
      <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.2} ry={r * 0.28} fill="#fff" opacity="0.5" />
      {label && (
        <text x={x} y={y + r * 0.38} textAnchor="middle" fontSize={r * 1.1} fontWeight="800" fill="#fff">
          {label}
        </text>
      )}
    </g>
  );
}

function Candle({ x, lit, color }: { x: number; lit: boolean; color: string }) {
  return (
    <g transform={`translate(${x} 196)`}>
      <rect x="-4" y="-28" width="8" height="28" rx="2" fill={color} />
      {lit ? (
        <>
          <path d="M0 -46 Q8 -37 0 -32 Q-8 -37 0 -46 Z" fill="#f7a44a" />
          <path d="M0 -41 Q3 -37 0 -35 Q-3 -37 0 -41 Z" fill="#fff3b0" />
        </>
      ) : (
        <path d="M0 -30 q-6 -7 0 -14 q6 -7 0 -14" stroke="#8f8984" strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
    </g>
  );
}

function Cake({ lit }: { lit: boolean }) {
  return (
    <g>
      <ellipse cx="100" cy="248" rx="70" ry="10" fill="#e6e9ee" />
      <rect x="46" y="196" width="108" height="50" rx="8" fill="#f6d1a6" />
      <path d="M46 204 Q46 196 54 196 L146 196 Q154 196 154 204 L154 212 Q144 222 133 212 Q122 222 111 212 Q100 222 89 212 Q78 222 67 212 Q56 222 46 212 Z" fill="#fff" />
      <rect x="46" y="230" width="108" height="6" fill={PINK} />
      {CANDLES.map((c, i) => (
        <Candle key={c} x={67 + i * 22} lit={lit} color={c} />
      ))}
    </g>
  );
}

function Hat({ x, y, k }: { x: number; y: number; k: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-24 0 L0 -54 L24 0 Z" fill={PINK} />
      <path d="M-15 -20 L15 -20 M-8 -38 L8 -38" stroke={YELLOW} strokeWidth="5" />
      <circle cx="0" cy="-54" r="7" fill={YELLOW} />
    </g>
  );
}

function Scene({ id }: { id: BirthdayPicId }) {
  switch (id) {
    case 'birthday-four':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff4f8" />
          <path d="M150 104 Q136 130 120 146" stroke={INK} strokeWidth="1.6" fill="none" />
          <Balloon x={150} y={66} r={36} color="#e8564a" label="4" />
          <g transform="translate(-4 70) scale(0.72)">
            <Momo pose="hold" asGroup />
          </g>
          <Hat x={68} y={110} k={0.8} />
          <g>
            <rect x="24" y="40" width="8" height="5" fill={YELLOW} transform="rotate(30 28 42)" />
            <rect x="170" y="200" width="8" height="5" fill={PINK} transform="rotate(-20 174 202)" />
            <rect x="160" y="150" width="8" height="5" fill="#4f9be8" transform="rotate(10 164 152)" />
            <rect x="60" y="24" width="8" height="5" fill="#5cbf6e" transform="rotate(-30 64 26)" />
          </g>
        </g>
      );
    case 'make-wish':
    case 'blow-candles':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill={id === 'make-wish' ? '#f1e9ff' : '#fff4f8'} />
          <g transform="translate(30 30) scale(0.7)">
            <Momo pose={id === 'make-wish' ? 'wish' : 'blow'} asGroup />
          </g>
          <Hat x={100} y={74} k={0.66} />
          <Cake lit={id === 'make-wish'} />
          {id === 'make-wish' ? (
            <g fill={YELLOW}>
              <path d="M36 60 l4 9 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1 Z" />
              <path d="M164 50 l3 7 l7 1 l-5 5 l1 7 l-6 -4 l-6 4 l1 -7 l-5 -5 l7 -1 Z" />
            </g>
          ) : (
            <g fill="#fff" stroke="#9fc8ea" strokeWidth="2.5">
              <circle cx="122" cy="132" r="6" />
              <circle cx="136" cy="142" r="8" />
              <circle cx="152" cy="154" r="10" />
            </g>
          )}
        </g>
      );
    case 'give-present':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#eef8ff" />
          <g transform="translate(-12 70) scale(0.72)">
            <Momo pose="clap" asGroup />
          </g>
          <g transform="translate(152 222) scale(0.48)">
            <GiftShape />
          </g>
          <g transform="translate(198 112) scale(-0.5 0.5)">
            <PipShape />
          </g>
          <Balloon x={36} y={50} r={20} color={YELLOW} />
          <Balloon x={176} y={44} r={18} color={PINK} />
        </g>
      );
  }
}

/** Level 2 "Happy Birthday, Momo!" scenes. */
export function BirthdayPic({ id, className = '' }: { id: BirthdayPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo birthday-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}

/** Icons for the "missing" activity. */
export function BirthdayIcon({ kind, className = 'thing-icon' }: { kind: BirthdayThing; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      {kind === 'balloon-red' && (
        <>
          <path d="M50 78 Q44 88 50 98" stroke={INK} strokeWidth="1.6" fill="none" />
          <Balloon x={50} y={42} r={32} color="#e8564a" />
        </>
      )}
      {kind === 'balloon-blue' && (
        <>
          <path d="M50 78 Q44 88 50 98" stroke={INK} strokeWidth="1.6" fill="none" />
          <Balloon x={50} y={42} r={32} color="#4f9be8" />
        </>
      )}
      {kind === 'present' && (
        <g transform="translate(50 56) scale(0.7)">
          <GiftShape />
        </g>
      )}
    </svg>
  );
}
