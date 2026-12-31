import type { DayPicId, DayThing } from '../content';
import { BeeShape, ButterflyShape } from './Garden';
import { Momo } from './Momo';

// "Day and Night": the same garden in the morning, the day, the evening and at night. Scenes are 200 x 270.
const MOON = '#f5d76e';
const STAR = '#ffd84a';

function StarPath({ x, y, r }: { x: number; y: number; r: number }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
  });
  return <polygon points={pts.join(' ')} fill={STAR} />;
}

/** A crescent moon centred on (x, y): a full disc with a smaller disc cut out of its top right. */
function Crescent({ x, y, r }: { x: number; y: number; r: number }) {
  const id = `cres-${x}-${y}-${r}`;
  return (
    <g>
      <mask id={id}>
        <rect x={x - r - 2} y={y - r - 2} width={2 * r + 4} height={2 * r + 4} fill="#fff" />
        <circle cx={x + r * 0.42} cy={y - r * 0.32} r={r * 0.8} fill="#000" />
      </mask>
      <circle cx={x} cy={y} r={r} fill={MOON} mask={`url(#${id})`} />
    </g>
  );
}

function Sun({ x, y, r, color = '#f7c63b' }: { x: number; y: number; r: number; color?: string }) {
  return (
    <g>
      <g stroke={color} strokeWidth={r / 4} strokeLinecap="round">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={x + r * 1.3 * Math.cos(a)} y1={y + r * 1.3 * Math.sin(a)} x2={x + r * 1.7 * Math.cos(a)} y2={y + r * 1.7 * Math.sin(a)} />;
        })}
      </g>
      <circle cx={x} cy={y} r={r} fill={color} />
    </g>
  );
}

function Owl({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-22 -30 L-14 -14 L-26 -14 Z M22 -30 L14 -14 L26 -14 Z" fill="#8a5a34" />
      <ellipse cx="0" cy="4" rx="26" ry="30" fill="#a8743f" />
      <ellipse cx="0" cy="12" rx="16" ry="18" fill="#e7c9a3" />
      <circle cx="-10" cy="-8" r="10" fill="#fff" />
      <circle cx="10" cy="-8" r="10" fill="#fff" />
      <circle cx="-10" cy="-8" r="5" fill="#3a2418" />
      <circle cx="10" cy="-8" r="5" fill="#3a2418" />
      <path d="M-4 0 L0 8 L4 0 Z" fill="#f59a2e" />
    </g>
  );
}

/** A day or night thing in a 100 x 100 box. */
function ThingShape({ kind }: { kind: DayThing }) {
  switch (kind) {
    case 'moon':
      return <Crescent x={50} y={50} r={40} />;
    case 'star':
      return <StarPath x={50} y={52} r={42} />;
    case 'owl':
      return <Owl x={50} y={54} k={1.35} />;
  }
}

export function DayIcon({ kind, className = 'thing-icon' }: { kind: DayThing; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      <ThingShape kind={kind} />
    </svg>
  );
}

function Sky({ top, bottom, id }: { top: string; bottom: string; id: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={`url(#sky-${id})`} />
    </g>
  );
}

function Ground({ color }: { color: string }) {
  return <path d="M0 222 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill={color} />;
}

function Scene({ id }: { id: DayPicId }) {
  switch (id) {
    case 'morning-sun':
      return (
        <g>
          <Sky id={id} top="#bfe3ff" bottom="#ffe6c4" />
          <Sun x={156} y={92} r={20} />
          <Ground color="#9ed58a" />
          <g transform="translate(-6 56) scale(0.76)">
            <Momo pose="jump" asGroup />
          </g>
        </g>
      );
    case 'play-day':
      return (
        <g>
          <Sky id={id} top="#8fd0ff" bottom="#dff1ff" />
          <Sun x={160} y={40} r={18} />
          <Ground color="#9ed58a" />
          <g transform="translate(-10 58) scale(0.76)">
            <Momo pose="happy" asGroup />
          </g>
          <g transform="translate(132 96) scale(0.5)">
            <ButterflyShape />
          </g>
          <g transform="translate(150 160) scale(0.4)">
            <BeeShape />
          </g>
        </g>
      );
    case 'evening-sun':
      return (
        <g>
          <Sky id={id} top="#f7a76b" bottom="#ffd9a0" />
          <Sun x={150} y={214} r={24} color="#f26b3a" />
          <Ground color="#7fae6c" />
          <g transform="translate(-6 58) scale(0.76)">
            <Momo pose="wave" asGroup />
          </g>
        </g>
      );
    case 'night-sky':
      return (
        <g>
          <Sky id={id} top="#1f2a52" bottom="#3d4c86" />
          <Crescent x={150} y={36} r={20} />
          <StarPath x={30} y={34} r={8} />
          <StarPath x={70} y={20} r={6} />
          <StarPath x={110} y={56} r={7} />
          <StarPath x={182} y={96} r={6} />
          <StarPath x={20} y={100} r={6} />
          <Ground color="#3f5f4a" />
          <path d="M150 244 V150 M150 168 L184 150" stroke="#6b4331" strokeWidth="8" strokeLinecap="round" />
          <Owl x={176} y={124} k={0.7} />
          <g transform="translate(-8 70) scale(0.72)">
            <Momo pose="sleepy" asGroup />
          </g>
        </g>
      );
  }
}

/** One "Day and Night" picture by id. */
export function DayPic({ id, className = '' }: { id: DayPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo day-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
