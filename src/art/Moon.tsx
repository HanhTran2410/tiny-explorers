import type { ReactElement } from 'react';
import type { MoonPicId } from '../content';
import { Momo } from './Momo';
import { LanternShape } from './Party';

// Level 2 "Mid-Autumn Festival": the full moon, Momo with a star lantern, a mooncake and a drum. 200 x 270 box.
const NIGHT = '#2f3a66';
const MOON = '#fff3b0';
const RED = '#e8564a';
const YELLOW = '#f5c02e';

function Night() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={NIGHT} />
      <g fill={MOON}>
        {[
          [24, 30, 2.5],
          [176, 24, 2],
          [150, 120, 2],
          [18, 150, 2],
          [184, 180, 2.5],
        ].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
    </g>
  );
}

/** A round mooncake with a scalloped edge and a flower on top, centred on (x, y). */
export function MooncakeShape({ x, y, r }: { x: number; y: number; r: number }) {
  const bumps = 14;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: bumps }, (_, i) => {
        const a = (i * 2 * Math.PI) / bumps;
        return <circle key={i} cx={r * 0.86 * Math.cos(a)} cy={r * 0.86 * Math.sin(a)} r={r * 0.2} fill="#c9843d" />;
      })}
      <circle r={r * 0.88} fill="#d99a4e" />
      <circle r={r * 0.62} fill="#e8b56c" stroke="#c9843d" strokeWidth={r * 0.05} />
      <g stroke="#c9843d" strokeWidth={r * 0.06} strokeLinecap="round">
        {[0, 45, 90, 135].map((d) => (
          <line key={d} x1={-r * 0.4} y1="0" x2={r * 0.4} y2="0" transform={`rotate(${d})`} />
        ))}
      </g>
      <circle r={r * 0.12} fill="#c9843d" />
    </g>
  );
}

function FullMoon() {
  return (
    <g>
      <Night />
      <circle cx="100" cy="82" r="60" fill={MOON} opacity="0.25" />
      <circle cx="100" cy="82" r="50" fill={MOON} />
      <g fill="#f1df8e">
        <circle cx="82" cy="70" r="9" />
        <circle cx="116" cy="96" r="7" />
        <circle cx="112" cy="62" r="4" />
      </g>
      <ellipse cx="100" cy="262" rx="90" ry="10" fill="#26305a" />
      <g transform="translate(50 136) scale(0.5)">
        <Momo pose="happy" asGroup />
      </g>
    </g>
  );
}

function CarryLantern() {
  // Momo's raised right hand is at (170, 104) in Momo's box; the lantern stick ends there.
  const k = 0.7;
  const mx = -6;
  const my = 80;
  const hand = [mx + 170 * k, my + 104 * k];
  const s = 0.55;
  return (
    <g>
      <Night />
      <circle cx="40" cy="44" r="20" fill={MOON} />
      <ellipse cx="100" cy="262" rx="90" ry="10" fill="#26305a" />
      <g transform={`translate(${mx} ${my}) scale(${k})`}>
        <Momo pose="hold" asGroup />
      </g>
      {/* mirrored so the lantern hangs to Momo's right; its stick end (86, -90) meets the hand */}
      <g transform={`translate(${hand[0] + 86 * s} ${hand[1] + 90 * s}) scale(${-s} ${s})`}>
        <LanternShape />
      </g>
    </g>
  );
}

function EatMooncake() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff0d6" />
      <ellipse cx="100" cy="262" rx="80" ry="8" fill="#000" opacity="0.06" />
      <g transform="translate(36 42) scale(0.3)">
        <LanternShape glow={false} />
      </g>
      <g transform="translate(20 54) scale(0.8)">
        <Momo pose="eat" asGroup />
      </g>
      {/* the mooncake sits over the apple the "eat" pose holds */}
      <MooncakeShape x={119} y={160} r={18} />
    </g>
  );
}

function Drum() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff0d6" />
      <g stroke="#e8564a" strokeWidth="4" strokeLinecap="round" opacity="0.7">
        <path d="M20 96 l12 8 M16 118 l14 2 M180 96 l-12 8 M184 118 l-14 2" />
      </g>
      <g transform="translate(30 58) scale(0.7)">
        <Momo pose="jump" asGroup />
      </g>
      {/* drumsticks from Momo's raised hands down to the drum */}
      <g stroke="#8a5a34" strokeWidth="5" strokeLinecap="round">
        <line x1="54" y1="134" x2="80" y2="194" />
        <line x1="146" y1="134" x2="120" y2="194" />
      </g>
      <circle cx="80" cy="194" r="6" fill="#8a5a34" />
      <circle cx="120" cy="194" r="6" fill="#8a5a34" />
      <rect x="46" y="200" width="108" height="56" rx="10" fill={RED} />
      <ellipse cx="100" cy="256" rx="54" ry="12" fill="#c43f34" />
      <ellipse cx="100" cy="200" rx="54" ry="14" fill="#f3d6a4" stroke="#c9843d" strokeWidth="3" />
      {[64, 82, 100, 118, 136].map((x) => (
        <circle key={x} cx={x} cy="226" r="3.5" fill={YELLOW} />
      ))}
    </g>
  );
}

function Mooncake() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff0d6" />
      <ellipse cx="100" cy="214" rx="86" ry="16" fill="#fff" stroke="#ead7b8" strokeWidth="3" />
      <MooncakeShape x={100} y={150} r={66} />
    </g>
  );
}

const SCENES: Record<MoonPicId, () => ReactElement> = {
  'full-moon': FullMoon,
  'carry-lantern': CarryLantern,
  'eat-mooncake': EatMooncake,
  'play-drum': Drum,
  mooncake: Mooncake,
};

/** One Mid-Autumn Festival picture by id. */
export function MoonPic({ id, className = '' }: { id: MoonPicId; className?: string }) {
  const Body = SCENES[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo moon-pic ${id} ${className}`} role="img" aria-label={id}>
      <Body />
    </svg>
  );
}

/** For counting: one mooncake in its own SVG. */
export function MooncakeIcon() {
  return (
    <svg viewBox="0 0 100 100" aria-label="mooncake">
      <MooncakeShape x={50} y={50} r={46} />
    </svg>
  );
}
