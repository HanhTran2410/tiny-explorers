import type { DinnerPicId, MealThing } from '../content';
import { Member } from './Family';
import { MealShape } from './Meals';
import { Momo } from './Momo';

// "Can I Have Some More Rice, Please?": Momo asks for more at dinner. Scenes are 200 x 270.

function Room() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff0d6" />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
    </g>
  );
}

/** An empty blue bowl, centred on (x, y). */
function EmptyBowl({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-20 -6 L20 -6 Q18 14 0 14 Q-18 14 -20 -6 Z" fill="#4f9be8" />
      <ellipse cx="0" cy="-6" rx="20" ry="4" fill="#cfe4fb" />
      <path d="M-14 0 Q0 4 14 0" stroke="#cfe4fb" strokeWidth="2" fill="none" />
    </g>
  );
}

/** Momo holds up an empty bowl or cup and asks for more: a thought bubble shows what. */
function Asking({ kind }: { kind: MealThing }) {
  return (
    <g>
      <Room />
      <g transform="translate(26 62) scale(0.72)">
        <Momo pose="hold" asGroup />
      </g>
      <EmptyBowl x={148} y={132} />
      <g fill="#fff" stroke="#f0cfae" strokeWidth="3">
        <circle cx="104" cy="96" r="5" />
        <circle cx="92" cy="82" r="8" />
        <circle cx="58" cy="48" r="38" />
      </g>
      <g transform="translate(34 22) scale(0.48)">
        <MealShape kind={kind} />
      </g>
      <text x="98" y="42" fontSize="26" fontWeight="900" fill="#f59a2e">?</text>
    </g>
  );
}

function FamilyDinner() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff0d6" />
      <circle cx="100" cy="40" r="16" fill="#ffe9a8" />
      <path d="M100 0 V24" stroke="#c98b52" strokeWidth="3" />
      <g transform="translate(-20 60) scale(0.62)">
        <Member who="dad" />
      </g>
      <g transform="translate(96 66) scale(0.62)">
        <Member who="mom" />
      </g>
      <g transform="translate(58 110) scale(0.42)">
        <Momo pose="happy" asGroup />
      </g>
      {/* the table and the food */}
      <rect x="6" y="196" width="188" height="16" rx="6" fill="#b98556" />
      <path d="M14 212 H186 V246 Q186 262 170 262 H30 Q14 262 14 246 Z" fill="#ff8fb8" />
      <path d="M14 222 H186" stroke="#fff" strokeWidth="4" strokeDasharray="8 8" />
      <g transform="translate(30 166) scale(0.3)">
        <MealShape kind="rice" />
      </g>
      <g transform="translate(85 166) scale(0.3)">
        <MealShape kind="rice" />
      </g>
      <g transform="translate(140 166) scale(0.3)">
        <MealShape kind="rice" />
      </g>
    </g>
  );
}

function Scene({ id }: { id: DinnerPicId }) {
  switch (id) {
    case 'ask-rice':
      return <Asking kind="rice" />;
    case 'ask-water':
      return <Asking kind="water-glass" />;
    case 'ask-bread':
      return <Asking kind="bread" />;
    case 'ask-juice':
      return <Asking kind="juice" />;
    case 'family-dinner':
      return <FamilyDinner />;
  }
}

/** Level 3 dinner scenes. */
export function DinnerPic({ id, className = '' }: { id: DinnerPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo dinner-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
