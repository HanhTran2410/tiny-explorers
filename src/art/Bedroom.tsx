import type { ReactElement } from 'react';
import type { RoomFurniture, RoomPicId, RoomPrep, RoomThing } from '../content';
import { Ball, BALL_COLORS, Bed, Table, Teddy } from './Home';

// Level 2 "Where Is Teddy?": a toy placed in / on / under a piece of bedroom furniture, in the 200 x 270 box
// (floor at y 258), plus the whole bedroom as one wide 600 x 270 scene and Pip, the little bird who asks.
const INK = '#3a2418';
const WOOD = '#b07a4a';
const WOOD_DARK = '#8a5a34';
const CARD = '#d9a56b';
const CARD_DARK = '#b9844c';
const BLANKET = '#ff8fb8';
const BOOK = '#4f9be8';

/** A toy standing on (x, y). k = 1 is the normal size for a place on furniture. */
export function Toy({ kind, x, y, k = 1, color }: { kind: RoomThing; x: number; y: number; k?: number; color?: string }) {
  switch (kind) {
    case 'teddy':
      return <Teddy x={x} y={y} s={0.48 * k} />;
    case 'ball':
      return <Ball cx={x} cy={y - 22 * k} r={22 * k} color={color ?? BALL_COLORS.red} />;
    case 'book':
      return (
        <g transform={`translate(${x} ${y}) scale(${k})`}>
          <rect x="-24" y="-58" width="48" height="58" rx="4" fill={color ?? BOOK} />
          <rect x="-24" y="-58" width="9" height="58" rx="3" fill="#000" opacity="0.18" />
          <rect x="-8" y="-46" width="24" height="12" rx="3" fill="#fff" opacity="0.85" />
          <path d="M22 -54 L22 -4" stroke="#fff" strokeWidth="3" />
        </g>
      );
    case 'car':
      return (
        <g transform={`translate(${x} ${y}) scale(${0.4 * k})`}>
          <path d="M-52 -62 Q-40 -100 -6 -100 L20 -100 Q44 -100 56 -62 Z" fill="#5cbf6e" />
          <rect x="-76" y="-66" width="152" height="50" rx="18" fill="#5cbf6e" />
          <path d="M-36 -64 Q-28 -88 -6 -88 L-2 -88 L-2 -64 Z M6 -88 L18 -88 Q36 -88 42 -64 L6 -64 Z" fill="#cfe9fb" />
          <circle cx="-40" cy="-14" r="14" fill={INK} />
          <circle cx="44" cy="-14" r="14" fill={INK} />
          <circle cx="-40" cy="-14" r="6" fill="#cfd6dd" />
          <circle cx="44" cy="-14" r="6" fill="#cfd6dd" />
        </g>
      );
  }
}

function Chair({ front }: { front?: boolean }) {
  // front: only the seat and front legs, drawn over a toy that sits under the chair.
  const legs = (
    <g fill={WOOD_DARK}>
      <rect x="52" y="182" width="12" height="76" rx="4" />
      <rect x="136" y="182" width="12" height="76" rx="4" />
    </g>
  );
  if (front) return legs;
  return (
    <g>
      <rect x="58" y="78" width="84" height="98" rx="10" fill={WOOD} />
      <rect x="72" y="92" width="56" height="70" rx="6" fill="#d39b62" />
      <rect x="44" y="170" width="112" height="14" rx="5" fill={WOOD} />
      {legs}
    </g>
  );
}

function BoxBack() {
  return (
    <g>
      <path d="M44 172 L24 136 L92 136 L96 172 Z" fill={CARD_DARK} />
      <path d="M156 172 L176 136 L108 136 L104 172 Z" fill={CARD_DARK} />
      <rect x="44" y="164" width="112" height="16" fill="#8f6438" />
    </g>
  );
}

function BoxFront() {
  return (
    <g>
      <rect x="40" y="176" width="120" height="82" rx="4" fill={CARD} />
      <path d="M40 176 L160 176" stroke={CARD_DARK} strokeWidth="4" />
      <rect x="88" y="176" width="24" height="30" fill="#e8c08a" />
    </g>
  );
}

function Blanket() {
  return (
    <path
      d="M24 258 Q20 196 52 176 Q100 150 148 176 Q180 196 176 258 Z"
      fill={BLANKET}
      stroke="#e8709a"
      strokeWidth="3"
    />
  );
}

function BlanketDots() {
  return (
    <g fill="#fff" opacity="0.7">
      {[
        [60, 210],
        [100, 190],
        [140, 212],
        [80, 240],
        [124, 238],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
      ))}
    </g>
  );
}

/** Where a toy stands for each furniture + place, and how big it is there. */
const SPOT: Record<RoomFurniture, Partial<Record<RoomPrep, [number, number, number]>>> = {
  bed: { on: [118, 186, 1], under: [100, 256, 0.7], in: [96, 196, 1] },
  table: { on: [100, 150, 1.1], under: [100, 258, 1.1] },
  chair: { on: [100, 172, 1], under: [100, 258, 0.9] },
  box: { in: [100, 188, 1.1], on: [100, 136, 0.9] },
  // under the blanket: only the head peeks out over the top
  blanket: { under: [100, 222, 1.3], on: [100, 170, 0.9] },
};

function Placed({ thing, prep, furn }: { thing: RoomThing; prep: RoomPrep; furn: RoomFurniture }) {
  const [x, y, k] = SPOT[furn][prep] ?? [100, 258, 1];
  const toy = <Toy kind={thing} x={x} y={y} k={k} />;
  switch (furn) {
    case 'bed':
      if (prep === 'in')
        return (
          <g>
            <Bed />
            <Toy kind={thing} x={x} y={y} k={k} />
            <path d="M70 184 Q120 172 170 184 L170 214 L70 214 Z" fill={BLANKET} stroke="#e8709a" strokeWidth="2" />
          </g>
        );
      return (
        <g>
          <Bed />
          {toy}
        </g>
      );
    case 'table':
      return (
        <g>
          <Table />
          {toy}
        </g>
      );
    case 'chair':
      return prep === 'under' ? (
        <g>
          <Chair />
          {toy}
          <Chair front />
        </g>
      ) : (
        <g>
          <Chair />
          {toy}
        </g>
      );
    case 'box':
      return prep === 'in' ? (
        <g>
          <BoxBack />
          {toy}
          <BoxFront />
        </g>
      ) : (
        <g>
          <BoxBack />
          <BoxFront />
          {toy}
        </g>
      );
    case 'blanket':
      return prep === 'under' ? (
        <g>
          {toy}
          <Blanket />
          <BlanketDots />
        </g>
      ) : (
        <g>
          <Blanket />
          <BlanketDots />
          {toy}
        </g>
      );
  }
}

/** One Level 2 bedroom picture by id, e.g. "book-under-chair", or the whole room. */
export function RoomPic({ id, className = '' }: { id: RoomPicId; className?: string }) {
  if (id === 'bedroom') return <BedroomScene className={className} />;
  const [thing, prep, furn] = id.split('-') as [RoomThing, RoomPrep, RoomFurniture];
  return (
    <svg viewBox="0 0 200 270" className={`momo room-pic room-${id} ${className}`} role="img" aria-label={id.replace(/-/g, ' ')}>
      <Placed thing={thing} prep={prep} furn={furn} />
    </svg>
  );
}

type Target = RoomThing;

/**
 * The whole bedroom: ball on the bed, book under the table, car in the box, Teddy under the blanket.
 * With onTap, each toy (Teddy: the blanket) is a tap target with data-target set.
 */
export function BedroomScene({
  className = '',
  onTap,
  found = [],
  teddyOut = false,
}: {
  className?: string;
  onTap?: (t: Target) => void;
  found?: Target[];
  teddyOut?: boolean;
}) {
  const hit = (t: Target, el: ReactElement) =>
    onTap ? (
      <g data-target={t} className={`hit${found.includes(t) ? ' found' : ''}`} onClick={() => onTap(t)} style={{ cursor: 'pointer' }}>
        {el}
      </g>
    ) : (
      el
    );
  return (
    <svg viewBox="0 0 600 270" className={`momo family-scene bedroom ${className}`} role="img" aria-label="bedroom">
      <rect x="0" y="0" width="600" height="270" rx="24" fill="#fff4e3" />
      <rect x="0" y="232" width="600" height="38" fill="#ead2b0" />
      {/* window with the moon */}
      <rect x="228" y="26" width="104" height="80" rx="8" fill="#2f3a66" stroke="#fff" strokeWidth="6" />
      <circle cx="298" cy="56" r="14" fill="#fff3b0" />
      <circle cx="304" cy="51" r="12" fill="#2f3a66" />
      <path d="M280 26 V106 M228 66 H332" stroke="#fff" strokeWidth="4" />
      {/* bed with the ball */}
      <g transform="translate(0 0)">
        <Bed />
        {hit('ball', <Ball cx={124} cy={164} r={20} color={BALL_COLORS.red} />)}
      </g>
      {/* table with the book under it */}
      <g transform="translate(180 0)">
        <Table />
        {hit('book', <Toy kind="book" x={100} y={258} k={1} />)}
      </g>
      {/* box with the car */}
      <g transform="translate(345 46) scale(0.82)">
        <BoxBack />
        {hit('car', <Toy kind="car" x={100} y={196} k={1.2} />)}
        <BoxFront />
      </g>
      {/* blanket on the floor: Teddy is under it */}
      <g transform="translate(478 103) scale(0.6)">
        {hit(
          'teddy',
          <g>
            {/* just the ears show */}
            {!teddyOut && <Teddy x={100} y={244} s={0.62} />}
            <Blanket />
            <BlanketDots />
          </g>,
        )}
        {/* found: Teddy pops out on top of the blanket */}
        {teddyOut && <Teddy x={100} y={196} s={0.62} />}
      </g>
    </svg>
  );
}

/** Pip, the little bird who asks the questions, facing right, about 100 wide. */
/** Pip's body in its own 120 x 110 box, to place inside a bigger picture. */
export function PipShape() {
  return (
    <g>
      <path d="M22 66 L2 54 L8 80 Z" fill="#3a78c4" />
      <ellipse cx="56" cy="66" rx="40" ry="34" fill="#4f9be8" />
      <ellipse cx="60" cy="76" rx="24" ry="18" fill="#cfe4fb" />
      <path d="M40 56 Q30 30 58 34 Q54 52 62 64 Z" fill="#8fc3f0" />
      <path d="M92 58 L114 64 L92 72 Z" fill="#f5c02e" />
      <circle cx="80" cy="54" r="6" fill={INK} />
      <circle cx="82" cy="52" r="2" fill="#fff" />
      <path d="M48 98 L46 108 M64 98 L66 108" stroke="#f59a2e" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export function Pip({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" className={`pip ${className}`} role="img" aria-label="Pip">
      <PipShape />
    </svg>
  );
}

/** A small picture for word cards and sort bins: a toy, a piece of furniture, or the shelf. */
export function RoomIcon({ kind, color }: { kind: RoomThing | RoomFurniture | 'shelf'; color?: string }) {
  let body: ReactElement;
  let box = '0 0 200 270';
  switch (kind) {
    case 'teddy':
    case 'ball':
    case 'book':
    case 'car':
      body = <Toy kind={kind} x={100} y={250} k={1} color={color} />;
      box = { teddy: '54 174 92 80', ball: '72 200 56 54', book: '68 186 64 68', car: '64 202 72 52' }[kind];
      break;
    case 'bed':
      body = <Bed />;
      box = '10 120 180 145';
      break;
    case 'table':
      body = <Table />;
      box = '10 130 180 135';
      break;
    case 'chair':
      body = <Chair />;
      box = '20 70 160 195';
      break;
    case 'box':
      body = (
        <g>
          <BoxBack />
          <BoxFront />
        </g>
      );
      box = '14 126 172 140';
      break;
    case 'blanket':
      body = (
        <g>
          <Blanket />
          <BlanketDots />
        </g>
      );
      box = '14 140 172 124';
      break;
    case 'shelf':
      body = (
        <g>
          <rect x="30" y="80" width="140" height="178" rx="6" fill={WOOD} />
          <rect x="42" y="92" width="116" height="70" fill="#f3dcc0" />
          <rect x="42" y="176" width="116" height="70" fill="#f3dcc0" />
        </g>
      );
      box = '20 70 160 196';
      break;
  }
  return (
    <svg viewBox={box} className={`thing-icon room-icon-${kind}`} role="img" aria-label={kind}>
      {body}
    </svg>
  );
}
