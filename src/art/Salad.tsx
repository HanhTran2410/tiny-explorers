import type { SaladPicId } from '../content';
import { FoodShape } from './Food';
import { Momo } from './Momo';

// "Let's Make a Fruit Salad": wash, cut (Mom uses the knife), mix and eat. Scenes are 200 x 270.
function Kitchen() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff4e4" />
      <path d="M0 0 H200 V60 H0 Z" fill="#fde3c4" opacity="0.5" />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
    </g>
  );
}

function Counter() {
  return (
    <g>
      <rect x="92" y="196" width="108" height="12" rx="4" fill="#c98b55" />
      <rect x="100" y="208" width="92" height="44" fill="#a86f40" />
    </g>
  );
}

function Fruit({ kind, x, y, s }: { kind: 'apple' | 'banana' | 'orange'; x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-50 -50)`}>
      <FoodShape kind={kind} />
    </g>
  );
}

/** Small fruit pieces: banana slices, apple wedges and orange segments. */
function Pieces({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-22, 2, 20].map((dx) => (
        <g key={dx}>
          <circle cx={dx} cy={-4} r="7" fill="#fff3b0" stroke="#e8c95a" strokeWidth="1.5" />
          <circle cx={dx} cy={-4} r="2" fill="#e8c95a" />
        </g>
      ))}
      <path d="M-14 8 L-2 -6 L4 10 Z" fill="#e8564a" />
      <path d="M-2 8 L-1 2 L4 10 Z" fill="#fff3e3" />
      <path d="M10 10 Q14 -2 26 4 Q20 12 10 10 Z" fill="#f59a2e" />
      <path d="M-30 10 Q-26 -2 -16 4 Q-22 12 -30 10 Z" fill="#f59a2e" />
    </g>
  );
}

function Bowl({ x, y, k = 1, full }: { x: number; y: number; k?: number; full: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {full && (
        <g transform="translate(0 -12) scale(1.5)">
          <path d="M-30 6 Q0 -16 30 6 Z" fill="#fde3c4" />
          <Pieces x={0} y={0} />
        </g>
      )}
      <path d="M-44 -6 H44 Q40 34 0 36 Q-40 34 -44 -6 Z" fill="#7fc4e8" stroke="#4f9be8" strokeWidth="3" />
    </g>
  );
}

function Scene({ id }: { id: SaladPicId }) {
  switch (id) {
    case 'wash-fruit':
      return (
        <g>
          <Kitchen />
          <rect x="92" y="190" width="108" height="16" rx="4" fill="#c9d4dc" />
          <path d="M150 190 V150 Q150 140 160 140 H172" stroke="#9aa5b1" strokeWidth="6" fill="none" strokeLinecap="round" />
          <Counter />
          <g transform="translate(-24 52) scale(0.76)">
            <Momo pose="hold" asGroup />
          </g>
          <Fruit kind="apple" x={110} y={128} s={0.3} />
          <g stroke="#6cb8f0" strokeWidth="3" strokeLinecap="round">
            <line x1="170" y1="150" x2="168" y2="160" />
            <line x1="174" y1="166" x2="172" y2="176" />
            <line x1="122" y1="146" x2="120" y2="154" />
            <line x1="100" y1="150" x2="98" y2="158" />
          </g>
        </g>
      );
    case 'cut-fruit':
      // Mom's hand holds the knife; Momo watches and helps.
      return (
        <g>
          <Kitchen />
          <Counter />
          <g transform="translate(-24 52) scale(0.76)">
            <Momo pose="clap" asGroup />
          </g>
          <rect x="104" y="176" width="88" height="20" rx="5" fill="#e0b77f" stroke="#c98b55" strokeWidth="2" />
          <Pieces x={140} y={184} />
          <Fruit kind="banana" x={176} y={168} s={0.3} />
          <path d="M150 132 L182 120 L184 126 L154 140 Z" fill="#c9d4dc" stroke="#9aa5b1" strokeWidth="1.5" />
          <rect x="182" y="114" width="20" height="10" rx="4" fill="#6b4331" transform="rotate(-20 182 114)" />
          <ellipse cx="196" cy="118" rx="12" ry="9" fill="#f7d1b5" />
        </g>
      );
    case 'mix-salad':
      return (
        <g>
          <Kitchen />
          <Counter />
          <Bowl x={146} y={178} k={1.05} full />
          <path d="M120 118 L150 176" stroke="#c98b55" strokeWidth="6" strokeLinecap="round" />
          <g transform="translate(-24 52) scale(0.76)">
            <Momo pose="hold" asGroup />
          </g>
        </g>
      );
    case 'eat-salad':
      return (
        <g>
          <Kitchen />
          <Counter />
          <Bowl x={150} y={180} k={0.9} full />
          <g transform="translate(-24 52) scale(0.76)">
            <Momo pose="eat" asGroup />
          </g>
          <path d="M60 40 C60 30 44 30 44 42 C44 52 60 60 60 66 C60 60 76 52 76 42 C76 30 60 30 60 40 Z" fill="#e8564a" />
          <path d="M150 120 l4 8 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1 Z" fill="#f5c02e" />
        </g>
      );
  }
}

/** One "Let's Make a Fruit Salad" picture by id. */
export function SaladPic({ id, className = '' }: { id: SaladPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo salad-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
