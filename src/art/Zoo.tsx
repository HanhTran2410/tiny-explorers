import type { ZooPicId, ZooThing } from '../content';
import { Momo } from './Momo';

// "The Turtle Is Slow, but the Rabbit Is Fast": a turtle, a rabbit, an elephant, a mouse and a giraffe.
// Each animal is drawn in a 100 x 100 box standing on y = 96. Scenes are 200 x 270.
const INK = '#3a2418';

function Turtle() {
  return (
    <g>
      <ellipse cx="50" cy="94" rx="34" ry="4" fill="#000" opacity="0.1" />
      <g fill="#7cc46a">
        <ellipse cx="28" cy="88" rx="7" ry="6" />
        <ellipse cx="68" cy="88" rx="7" ry="6" />
        <circle cx="86" cy="70" r="10" />
      </g>
      <path d="M16 82 Q18 40 50 40 Q82 40 84 82 Z" fill="#3f9e4f" />
      <g fill="#5cbf6e" stroke="#2f7a3c" strokeWidth="2">
        <path d="M38 52 L50 46 L62 52 L62 64 L50 70 L38 64 Z" />
        <path d="M24 70 L32 62 L38 66 L38 78 L26 80 Z" />
        <path d="M62 66 L68 62 L76 70 L74 80 L62 78 Z" />
      </g>
      <rect x="14" y="78" width="72" height="8" rx="4" fill="#2f7a3c" />
      <circle cx="90" cy="67" r="2.6" fill={INK} />
      <path d="M86 75 q4 3 8 0" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Rabbit() {
  return (
    <g>
      <ellipse cx="50" cy="95" rx="26" ry="3.5" fill="#000" opacity="0.1" />
      <ellipse cx="52" cy="22" rx="6" ry="18" fill="#f1f1f1" stroke="#d8d8d8" strokeWidth="2" transform="rotate(-10 52 22)" />
      <ellipse cx="66" cy="22" rx="6" ry="18" fill="#f1f1f1" stroke="#d8d8d8" strokeWidth="2" transform="rotate(12 66 22)" />
      <ellipse cx="52" cy="24" rx="2.6" ry="12" fill="#ffc2d4" transform="rotate(-10 52 24)" />
      <ellipse cx="66" cy="24" rx="2.6" ry="12" fill="#ffc2d4" transform="rotate(12 66 24)" />
      <ellipse cx="46" cy="72" rx="24" ry="20" fill="#f1f1f1" stroke="#d8d8d8" strokeWidth="2" />
      <circle cx="22" cy="72" r="7" fill="#fff" stroke="#d8d8d8" strokeWidth="2" />
      <circle cx="60" cy="48" r="15" fill="#f1f1f1" stroke="#d8d8d8" strokeWidth="2" />
      <ellipse cx="58" cy="92" rx="9" ry="4.5" fill="#fff" stroke="#d8d8d8" strokeWidth="2" />
      <ellipse cx="36" cy="92" rx="9" ry="4.5" fill="#fff" stroke="#d8d8d8" strokeWidth="2" />
      <circle cx="65" cy="45" r="2.6" fill={INK} />
      <circle cx="73" cy="52" r="2.4" fill="#ff8fb8" />
    </g>
  );
}

function Elephant() {
  return (
    <g>
      <ellipse cx="52" cy="95" rx="40" ry="4" fill="#000" opacity="0.1" />
      <g fill="#9aa8b8">
        <rect x="34" y="70" width="12" height="25" rx="4" />
        <rect x="70" y="70" width="12" height="25" rx="4" />
        <ellipse cx="58" cy="60" rx="34" ry="24" />
        <circle cx="28" cy="48" r="20" />
        <path d="M14 52 Q6 70 10 88 Q14 92 18 88 Q16 72 24 60 Z" />
      </g>
      <path d="M90 56 q8 4 6 14" stroke="#9aa8b8" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="40" cy="48" rx="12" ry="16" fill="#b9c4d2" />
      <circle cx="22" cy="44" r="2.8" fill={INK} />
      <path d="M22 60 l-4 8" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Mouse() {
  return (
    <g>
      <ellipse cx="54" cy="95" rx="28" ry="3.5" fill="#000" opacity="0.1" />
      <path d="M74 84 Q96 84 92 64" stroke="#d99aa8" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="56" cy="78" rx="22" ry="15" fill="#b6a79c" />
      <path d="M38 70 L16 80 L38 88 Z" fill="#b6a79c" />
      <circle cx="40" cy="62" r="9" fill="#b6a79c" />
      <circle cx="40" cy="62" r="5" fill="#ffc2d4" />
      <circle cx="28" cy="76" r="2.4" fill={INK} />
      <circle cx="16" cy="80" r="2.6" fill="#ff8fb8" />
      <path d="M16 80 l-8 -3 M16 80 l-8 3" stroke={INK} strokeWidth="1" />
    </g>
  );
}

function Giraffe() {
  return (
    <g>
      <ellipse cx="56" cy="95" rx="26" ry="3.5" fill="#000" opacity="0.1" />
      <g fill="#e8b04a">
        <rect x="46" y="62" width="6" height="33" rx="3" />
        <rect x="70" y="62" width="6" height="33" rx="3" />
        <ellipse cx="62" cy="62" rx="20" ry="11" />
        <path d="M40 58 L32 12 L42 10 L52 56 Z" />
        <ellipse cx="34" cy="12" rx="11" ry="7" />
      </g>
      <g fill="#b9742e">
        <circle cx="58" cy="60" r="4" />
        <circle cx="70" cy="64" r="3.5" />
        <circle cx="40" cy="40" r="3" />
        <circle cx="38" cy="26" r="2.6" />
        <circle cx="46" cy="52" r="3" />
      </g>
      <path d="M36 6 v-6 M42 6 v-6" stroke="#b9742e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="28" cy="10" r="2" fill={INK} />
    </g>
  );
}

const SHAPES: Record<ZooThing, () => React.ReactElement> = { turtle: Turtle, rabbit: Rabbit, elephant: Elephant, mouse: Mouse, giraffe: Giraffe };
// How big each animal is on its own picture card, so the cards can be compared and put in order by size.
const SIZE: Record<ZooThing, number> = { mouse: 0.55, rabbit: 0.9, turtle: 0.95, elephant: 1.85, giraffe: 2.1 };

function Animal({ kind, x, y, k }: { kind: ZooThing; x: number; y: number; k: number }) {
  const Shape = SHAPES[kind];
  return (
    <g transform={`translate(${x - 50 * k} ${y - 96 * k}) scale(${k})`}>
      <Shape />
    </g>
  );
}

function Field({ sky = '#dff1ff' }: { sky?: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={sky} />
      <path d="M0 226 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#8fd18f" />
    </g>
  );
}

function Speed({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="#9fb4c8" strokeWidth="4" strokeLinecap="round">
      <path d={`M${x} ${y} h-30 M${x + 6} ${y + 14} h-40 M${x} ${y + 28} h-26`} />
    </g>
  );
}

function Flag({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y="120" width="4" height="108" fill="#8a5a34" />
      <path d={`M${x + 4} 122 h34 l-8 12 l8 12 h-34 Z`} fill="#e8564a" />
    </g>
  );
}

function Scene({ id }: { id: ZooPicId }) {
  switch (id) {
    case 'rabbit-fast':
      return (
        <g>
          <Field />
          <Speed x={70} y={168} />
          <g transform="rotate(-8 120 226)">
            <Animal kind="rabbit" x={120} y={228} k={1.3} />
          </g>
        </g>
      );
    case 'turtle-slow':
      return (
        <g>
          <Field />
          <g fill="#c7e6c0">
            <circle cx="30" cy="232" r="3" />
            <circle cx="46" cy="232" r="3" />
            <circle cx="62" cy="232" r="3" />
          </g>
          <Animal kind="turtle" x={120} y={228} k={1.3} />
          <text x="100" y="60" textAnchor="middle" fontSize="18" fontWeight="800" fill="#3f9e4f">
            step ... step ...
          </text>
        </g>
      );
    case 'rabbit-nap':
      return (
        <g>
          <Field />
          <rect x="30" y="100" width="16" height="128" rx="6" fill="#8a5a34" />
          <circle cx="38" cy="90" r="40" fill="#3f9e4f" />
          <g transform="rotate(80 120 214)">
            <Animal kind="rabbit" x={120} y={228} k={1.1} />
          </g>
          <text x="160" y="150" fontSize="20" fontWeight="800" fill="#7c8fe0">zZ</text>
        </g>
      );
    case 'turtle-wins':
      return (
        <g>
          <Field sky="#fff4d6" />
          <Flag x={150} />
          <Animal kind="turtle" x={108} y={228} k={1.2} />
          <g fill="#f5c02e">
            <path d="M40 50 l4 10 l10 1 l-8 7 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -7 l10 -1 Z" />
            <path d="M150 50 l3 7 l7 1 l-6 5 l2 7 l-6 -4 l-6 4 l2 -7 l-6 -5 l7 -1 Z" />
          </g>
          <g transform="translate(6 150) scale(0.34)">
            <Momo pose="clap" asGroup />
          </g>
        </g>
      );
    case 'elephant-mouse':
      return (
        <g>
          <Field />
          <Animal kind="elephant" x={82} y={228} k={1.55} />
          <Animal kind="mouse" x={164} y={228} k={0.7} />
        </g>
      );
    default: {
      const kind = id.replace('zoo-', '') as ZooThing;
      return (
        <g>
          <Field />
          <Animal kind={kind} x={100} y={230} k={SIZE[kind]} />
        </g>
      );
    }
  }
}

/** Level 3 animal scenes; zoo-<animal> shows one animal at its size, to compare. */
export function ZooPic({ id, className = '' }: { id: ZooPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo zoo-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}

/** One animal in a 100 x 100 box, for sorting and counting. */
export function ZooIcon({ kind, className = 'thing-icon' }: { kind: ZooThing; className?: string }) {
  const Shape = SHAPES[kind];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      <Shape />
    </svg>
  );
}
