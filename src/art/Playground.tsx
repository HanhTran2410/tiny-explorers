import type { ReactElement } from 'react';
import type { PlayPicId, PlayWithPicId } from '../content';
import { PipShape } from './Bedroom';
import { Momo } from './Momo';

// "Playground & Sports": things in the park on grass, in the 200 x 270 box. The kite scene has Momo holding the string.
const INK = '#3a2418';
const RED = '#e8564a';
const BLUE = '#4f9be8';
const YELLOW = '#f5c02e';

export function Grass() {
  return <ellipse cx="100" cy="258" rx="98" ry="14" fill="#bfe3a5" />;
}

export function Slide() {
  return (
    <g>
      <Grass />
      {/* ladder on the left, chute down to the right */}
      <g stroke={BLUE} strokeWidth="8" strokeLinecap="round">
        <line x1="40" y1="250" x2="56" y2="90" />
        <line x1="72" y1="250" x2="84" y2="90" />
      </g>
      <g stroke={BLUE} strokeWidth="5" strokeLinecap="round">
        {[220, 186, 152, 118].map((y) => (
          <line key={y} x1={42 + (250 - y) * 0.1} y1={y} x2={73 + (250 - y) * 0.075} y2={y} />
        ))}
      </g>
      <rect x="48" y="80" width="44" height="12" rx="5" fill={RED} />
      <path d="M86 84 Q120 110 140 190 Q150 236 192 244 L192 258 Q140 254 126 196 Q110 126 82 98 Z" fill={YELLOW} stroke="#d9a82a" strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

function Swing() {
  return (
    <g>
      <Grass />
      <g stroke={RED} strokeWidth="9" strokeLinecap="round">
        <line x1="30" y1="252" x2="56" y2="50" />
        <line x1="170" y1="252" x2="144" y2="50" />
        <line x1="44" y1="50" x2="156" y2="50" />
      </g>
      <g stroke="#8a5a34" strokeWidth="4">
        <line x1="78" y1="52" x2="78" y2="190" />
        <line x1="122" y1="52" x2="122" y2="190" />
      </g>
      <rect x="68" y="186" width="64" height="12" rx="5" fill={YELLOW} stroke="#d9a82a" strokeWidth="2" />
    </g>
  );
}

function Seesaw() {
  return (
    <g>
      <Grass />
      <path d="M100 196 L80 250 L120 250 Z" fill={RED} />
      <g transform="rotate(-14 100 196)">
        <rect x="10" y="188" width="180" height="14" rx="6" fill={BLUE} />
        <rect x="22" y="170" width="8" height="20" rx="3" fill={INK} />
        <rect x="170" y="170" width="8" height="20" rx="3" fill={INK} />
        <rect x="16" y="166" width="20" height="7" rx="3" fill={INK} />
        <rect x="164" y="166" width="20" height="7" rx="3" fill={INK} />
      </g>
      <circle cx="100" cy="196" r="7" fill={YELLOW} />
    </g>
  );
}

/** A soccer ball, centred on (cx, cy). */
export function SoccerBall({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const k = r / 40;
  const pent = (x: number, y: number, size: number) =>
    Array.from({ length: 5 }, (_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      return `${(x + size * Math.cos(a)).toFixed(1)},${(y + size * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
  const outer = Array.from({ length: 5 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return [36 * Math.cos(a), 36 * Math.sin(a)];
  });
  const id = `ball-clip-${Math.round(cx)}-${Math.round(cy)}`;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k})`}>
      <clipPath id={id}>
        <circle r="40" />
      </clipPath>
      <circle r="40" fill="#fff" />
      <g clipPath={`url(#${id})`} fill={INK}>
        <polygon points={pent(0, 0, 13)} />
        {outer.map(([x, y]) => (
          <polygon key={`${x}`} points={pent(x, y, 11)} />
        ))}
      </g>
      <g stroke={INK} strokeWidth="2.5" clipPath={`url(#${id})`}>
        {outer.map(([x, y]) => (
          <line key={`${x}`} x1={x * 0.36} y1={y * 0.36} x2={x * 0.72} y2={y * 0.72} />
        ))}
      </g>
      <circle r="40" fill="none" stroke={INK} strokeWidth="3" />
    </g>
  );
}

function SoccerScene() {
  return (
    <g>
      <Grass />
      <SoccerBall cx={100} cy={196} r={56} />
    </g>
  );
}

/** A diamond kite with a bow tail, top at (x, y). */
export function KiteShape({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 L32 40 L0 92 L-32 40 Z" fill={RED} />
      <path d="M0 0 L0 92 M-32 40 L32 40" stroke="#fff" strokeWidth="3" />
      <path d="M0 0 L32 40 L0 40 Z M0 40 L-32 40 L0 92 Z" fill={YELLOW} />
      <path d="M0 92 Q-14 112 4 128 Q20 144 6 164" stroke={INK} strokeWidth="2.5" fill="none" />
      <g fill={BLUE}>
        <path d="M-4 112 L-14 104 L-14 120 Z M-4 112 L6 104 L6 120 Z" />
        <path d="M8 146 L-2 138 L-2 154 Z M8 146 L18 138 L18 154 Z" />
      </g>
    </g>
  );
}

function Kite() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#dff1ff" />
      <Grass />
      <g transform="translate(0 90) scale(0.66)">
        <Momo pose="wave" asGroup />
      </g>
      {/* string from Momo's raised hand to the kite */}
      <path d="M112 158 Q130 110 148 98" stroke={INK} strokeWidth="2" fill="none" />
      <KiteShape x={150} y={8} s={0.98} />
    </g>
  );
}

const SCENES: Record<PlayPicId, () => ReactElement> = { slide: Slide, swing: Swing, seesaw: Seesaw, soccer: SoccerScene, kite: Kite };

/** One playground picture by id. */
export function PlayPic({ id, className = '' }: { id: PlayPicId; className?: string }) {
  const Body = SCENES[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo play-pic play-${id} ${className}`} role="img" aria-label={id}>
      <Body />
    </svg>
  );
}

/** For counting: one kite or one soccer ball in its own SVG. */
export function PlayIcon({ kind }: { kind: 'kite' | 'soccer' }) {
  return kind === 'kite' ? (
    <svg viewBox="-40 -4 80 170" aria-label="kite">
      <KiteShape x={0} y={0} />
    </svg>
  ) : (
    <svg viewBox="0 0 100 100" aria-label="ball">
      <SoccerBall cx={50} cy={50} r={44} />
    </svg>
  );
}

export function Sky() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#e3f3ff" />
      <circle cx="168" cy="36" r="16" fill={YELLOW} />
    </g>
  );
}

/** Momo (scale k, top-left at x, y) inside a playground picture. */
function MomoAt({ x, y, k, pose = 'happy' }: { x: number; y: number; k: number; pose?: 'happy' | 'wave' | 'jump' | 'clap' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <Momo pose={pose} asGroup />
    </g>
  );
}

const WITH: Record<PlayWithPicId, () => ReactElement> = {
  'on-slide': () => (
    <g>
      <Sky />
      <Slide />
      <MomoAt x={84} y={86} k={0.42} pose="clap" />
    </g>
  ),
  'on-swing': () => (
    <g>
      <Sky />
      <Grass />
      <g stroke={RED} strokeWidth="9" strokeLinecap="round">
        <line x1="30" y1="252" x2="56" y2="50" />
        <line x1="170" y1="252" x2="144" y2="50" />
        <line x1="44" y1="50" x2="156" y2="50" />
      </g>
      <MomoAt x={50} y={66} k={0.5} />
      {/* the ropes in front of Momo, so Momo holds on */}
      <g stroke="#8a5a34" strokeWidth="4">
        <line x1="78" y1="52" x2="78" y2="190" />
        <line x1="122" y1="52" x2="122" y2="190" />
      </g>
      <rect x="68" y="186" width="64" height="12" rx="5" fill={YELLOW} stroke="#d9a82a" strokeWidth="2" />
    </g>
  ),
  'on-seesaw': () => (
    <g>
      <Sky />
      <Seesaw />
      <MomoAt x={-6} y={96} k={0.42} />
      <g transform="translate(212 100) scale(-0.6 0.6)">
        <PipShape />
      </g>
    </g>
  ),
  'kick-ball': () => (
    <g>
      <Sky />
      <Grass />
      <MomoAt x={-4} y={66} k={0.7} pose="jump" />
      <SoccerBall cx={160} cy={222} r={28} />
    </g>
  ),
};

/** Level 2 "I want to …": Momo on the slide, the swing, the seesaw (with Pip), or kicking a ball. */
export function PlayWithPic({ id, className = '' }: { id: PlayWithPicId; className?: string }) {
  const Body = WITH[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo play-pic ${id} ${className}`} role="img" aria-label={id}>
      <Body />
    </svg>
  );
}
