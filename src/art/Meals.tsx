import type { MealPicId, MealThing } from '../content';
import { Momo } from './Momo';

// "I Am Hungry": Momo hungry or thirsty, eating and drinking, and the food and drinks on their own.
// Each thing is drawn in a 100 x 100 box.
const INK = '#3a2418';

function Glass({ fill, straw = false }: { fill: string; straw?: boolean }) {
  return (
    <g>
      <path d="M22 14 L30 96 L70 96 L78 14 Z" fill="#f2f8fd" />
      {straw && <path d="M60 2 L68 2 L60 60" stroke="#ff6f91" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      <path d="M24 34 L30 94 L70 94 L76 34 Z" fill={fill} />
      <path d="M22 14 L30 96 L70 96 L78 14 Z" fill="none" stroke="#7fb8e6" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M32 44 L36 84" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

/** One food, drink, or sorting place, in a 100 x 100 box. */
export function MealShape({ kind }: { kind: MealThing }) {
  switch (kind) {
    case 'rice':
      return (
        <g>
          <path d="M60 6 L88 46 M70 4 L94 42" stroke="#c98b52" strokeWidth="4.5" strokeLinecap="round" />
          <g fill="#fff" stroke="#e5ddd2" strokeWidth="2">
            <circle cx="30" cy="48" r="14" />
            <circle cx="50" cy="40" r="17" />
            <circle cx="70" cy="48" r="14" />
          </g>
          <path d="M8 52 L92 52 Q88 92 50 92 Q12 92 8 52 Z" fill="#4f9be8" />
          <path d="M14 64 Q50 72 86 64" stroke="#cfe4fb" strokeWidth="4" fill="none" />
          <rect x="38" y="90" width="24" height="6" rx="3" fill="#3a78c4" />
        </g>
      );
    case 'bread':
      return (
        <g>
          <path d="M14 46 Q8 20 32 18 Q50 8 68 18 Q92 20 86 46 L84 88 Q84 92 80 92 L20 92 Q16 92 16 88 Z" fill="#d99a52" />
          <path d="M22 46 Q18 28 36 28 Q50 20 64 28 Q82 28 78 46 L76 84 L24 84 Z" fill="#f6dba6" />
          <g stroke="#e8c483" strokeWidth="3" strokeLinecap="round">
            <path d="M36 50 L40 56 M56 44 L60 50 M44 68 L48 74 M62 66 L64 72" />
          </g>
        </g>
      );
    case 'water-glass':
      return <Glass fill="#8fc8f5" />;
    case 'juice':
      return <Glass fill="#f59a2e" straw />;
    case 'plate':
      return (
        <g>
          <path d="M14 14 V40 M8 14 V32 Q8 42 14 42 Q20 42 20 32 V14" stroke="#9aa5b1" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M14 42 V92" stroke="#9aa5b1" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="86" cy="26" rx="8" ry="13" fill="#9aa5b1" />
          <path d="M86 38 V92" stroke="#9aa5b1" strokeWidth="5" strokeLinecap="round" />
          <circle cx="50" cy="56" r="30" fill="#fff" stroke="#e0d6cc" strokeWidth="3" />
          <circle cx="50" cy="56" r="19" fill="none" stroke="#efe7de" strokeWidth="3" />
        </g>
      );
    case 'cup':
      return (
        <g>
          <path d="M70 36 Q94 36 92 56 Q90 74 68 72" stroke="#e8564a" strokeWidth="7" fill="none" />
          <path d="M14 26 L22 88 Q24 94 30 94 L62 94 Q68 94 70 88 L78 26 Z" fill="#e8564a" />
          <ellipse cx="46" cy="26" rx="32" ry="7" fill="#8fc8f5" stroke="#c43f34" strokeWidth="3" />
          <circle cx="46" cy="60" r="9" fill="#fff" opacity="0.6" />
        </g>
      );
  }
}

/** A food or drink in its own SVG: on a card, to sort, or to count. */
export function MealIcon({ kind, className = 'thing-icon' }: { kind: MealThing; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      <MealShape kind={kind} />
    </svg>
  );
}

function Room() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff0d6" />
      <ellipse cx="100" cy="262" rx="80" ry="8" fill="#000" opacity="0.06" />
    </g>
  );
}

/** Momo eating or drinking: the thing sits over the apple the "eat" pose holds (119, 160 at this size). */
function Eating({ kind }: { kind: 'rice' | 'water-glass' | 'bread' }) {
  return (
    <g>
      <Room />
      <g transform="translate(20 54) scale(0.8)">
        <Momo pose="eat" asGroup />
      </g>
      <g transform="translate(95 134) scale(0.5)">
        <MealShape kind={kind} />
      </g>
    </g>
  );
}

/** Momo wants something: a thought bubble with it, and tummy rumbles or a hot sun. */
function Wanting({ kind }: { kind: 'hungry' | 'thirsty' }) {
  return (
    <g>
      <Room />
      {kind === 'thirsty' && (
        <g>
          <circle cx="34" cy="38" r="20" fill="#f5c02e" />
          <g stroke="#f5c02e" strokeWidth="4" strokeLinecap="round">
            <path d="M34 8 V2 M60 38 H66 M2 38 H8 M52 18 L57 13 M16 18 L11 13" />
          </g>
        </g>
      )}
      <g transform="translate(6 82) scale(0.7)">
        <Momo pose="sad" asGroup />
      </g>
      <g fill="#fff" stroke="#f0cfae" strokeWidth="3">
        <circle cx="112" cy="96" r="5" />
        <circle cx="124" cy="80" r="8" />
        <circle cx="156" cy="50" r="34" />
      </g>
      <g transform="translate(130 24) scale(0.52)">
        <MealShape kind={kind === 'hungry' ? 'rice' : 'water-glass'} />
      </g>
      {kind === 'hungry' ? (
        <g stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.55">
          <path d="M120 200 q6 -6 12 0 t12 0" />
          <path d="M124 214 q6 -6 12 0 t12 0" />
        </g>
      ) : (
        <path d="M118 140 Q112 152 118 156 Q124 152 118 140 Z" fill="#8fc8f5" />
      )}
    </g>
  );
}

/** One "I Am Hungry" picture by id. */
export function MealPic({ id, className = '' }: { id: MealPicId; className?: string }) {
  const body = {
    hungry: <Wanting kind="hungry" />,
    thirsty: <Wanting kind="thirsty" />,
    'eat-rice': <Eating kind="rice" />,
    'drink-water': <Eating kind="water-glass" />,
    'eat-bread': <Eating kind="bread" />,
  }[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo meal-pic ${id} ${className}`} role="img" aria-label={id}>
      {body}
    </svg>
  );
}
