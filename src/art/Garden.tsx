import type { ReactElement } from 'react';
import type { GardenPicId } from '../content';

// "Nature & Garden": a tree, a flower, a leaf, small garden animals, and a seed that grows. 200 x 270 box.
const INK = '#3a2418';
const GREEN = '#5cbf6e';
const DARK_GREEN = '#3f9a52';
const SOIL = '#a8744a';

function Grass() {
  return <ellipse cx="100" cy="258" rx="98" ry="14" fill="#bfe3a5" />;
}

function Soil() {
  return <path d="M20 250 Q100 214 180 250 L180 262 L20 262 Z" fill={SOIL} />;
}

function Tree() {
  return (
    <g>
      <Grass />
      <path d="M86 256 L90 150 L110 150 L114 256 Z" fill="#8a5a34" />
      <path d="M100 190 L74 160 M100 176 L126 150" stroke="#8a5a34" strokeWidth="8" strokeLinecap="round" />
      <g fill={GREEN}>
        <circle cx="100" cy="74" r="50" />
        <circle cx="56" cy="116" r="38" />
        <circle cx="144" cy="116" r="38" />
        <circle cx="100" cy="132" r="40" />
      </g>
      <g fill="#e8564a">
        <circle cx="70" cy="96" r="7" />
        <circle cx="126" cy="80" r="7" />
        <circle cx="140" cy="130" r="7" />
        <circle cx="92" cy="140" r="7" />
      </g>
    </g>
  );
}

/** A five-petal flower with its head centred on (x, y). */
export function FlowerHead({ x, y, r = 22, color = '#ff8fb8' }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      {Array.from({ length: 5 }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        return <circle key={i} cx={x + r * Math.cos(a)} cy={y + r * Math.sin(a)} r={r * 0.78} fill={color} />;
      })}
      <circle cx={x} cy={y} r={r * 0.62} fill="#f5c02e" />
    </g>
  );
}

function Flower() {
  return (
    <g>
      <Grass />
      <path d="M100 252 Q96 190 100 120" stroke={DARK_GREEN} strokeWidth="8" fill="none" />
      <path d="M99 214 Q66 196 58 166 Q90 172 99 200 Z" fill={GREEN} />
      <path d="M101 190 Q132 170 144 140 Q112 150 101 176 Z" fill={GREEN} />
      <FlowerHead x={100} y={96} r={34} />
    </g>
  );
}

/** A leaf pointing up-right, centred on (0, 0), about 120 long. */
export function LeafShape() {
  return (
    <g>
      <path d="M-56 50 Q-66 -40 56 -56 Q52 52 -56 50 Z" fill={GREEN} />
      <path d="M-50 44 Q0 0 50 -50" stroke={DARK_GREEN} strokeWidth="4" fill="none" />
      <path d="M-22 16 L-24 -14 M2 -6 L2 -34 M-14 6 L16 8 M8 -14 L36 -12" stroke={DARK_GREEN} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M-56 50 L-74 68" stroke={DARK_GREEN} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function Leaf() {
  return (
    <g>
      <Grass />
      <g transform="translate(104 150) scale(1.15)">
        <LeafShape />
      </g>
    </g>
  );
}

/** A butterfly centred on (0, 0), about 120 wide. */
export function ButterflyShape() {
  return (
    <g>
      <g fill="#b07ce8">
        <ellipse cx="-30" cy="-22" rx="30" ry="34" transform="rotate(-20 -30 -22)" />
        <ellipse cx="30" cy="-22" rx="30" ry="34" transform="rotate(20 30 -22)" />
      </g>
      <g fill="#ff8fb8">
        <ellipse cx="-24" cy="26" rx="20" ry="24" transform="rotate(20 -24 26)" />
        <ellipse cx="24" cy="26" rx="20" ry="24" transform="rotate(-20 24 26)" />
      </g>
      <g fill="#fff" opacity="0.8">
        <circle cx="-34" cy="-28" r="8" />
        <circle cx="34" cy="-28" r="8" />
      </g>
      <ellipse cx="0" cy="4" rx="7" ry="40" fill={INK} />
      <path d="M-3 -34 Q-14 -58 -22 -60 M3 -34 Q14 -58 22 -60" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Butterfly() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#eef8ff" />
      <Grass />
      <FlowerHead x={46} y={222} r={14} color="#ffd166" />
      <FlowerHead x={160} y={230} r={12} />
      <g transform="translate(100 120) scale(1.2)">
        <ButterflyShape />
      </g>
    </g>
  );
}

/** A bee centred on (0, 0), about 110 wide. */
export function BeeShape() {
  return (
    <g>
      <g fill="#dff1ff" stroke="#9fc8ea" strokeWidth="3">
        <ellipse cx="-12" cy="-34" rx="18" ry="26" transform="rotate(-25 -12 -34)" />
        <ellipse cx="14" cy="-34" rx="18" ry="26" transform="rotate(25 14 -34)" />
      </g>
      <ellipse cx="0" cy="0" rx="48" ry="34" fill="#f5c02e" />
      <g fill={INK}>
        <rect x="-18" y="-33" width="12" height="66" />
        <rect x="8" y="-33" width="12" height="66" />
        <path d="M-48 0 L-62 -6 L-62 6 Z" />
      </g>
      <circle cx="34" cy="-8" r="5" fill={INK} />
      <path d="M30 10 Q36 14 42 10" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Bee() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#eef8ff" />
      <Grass />
      <path d="M150 252 Q148 220 150 196" stroke={DARK_GREEN} strokeWidth="6" fill="none" />
      <FlowerHead x={150} y={182} r={20} color="#ff8fb8" />
      <path d="M40 200 Q60 170 80 186 Q96 200 110 168" stroke="#c9b28a" strokeWidth="3" strokeDasharray="6 7" fill="none" />
      <g transform="translate(108 120)">
        <BeeShape />
      </g>
    </g>
  );
}

function Seed() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff8ec" />
      <Soil />
      <ellipse cx="100" cy="230" rx="24" ry="16" fill="#8a5a34" transform="rotate(-20 100 230)" />
      <path d="M88 226 Q100 218 112 226" stroke="#6b4331" strokeWidth="3" fill="none" />
    </g>
  );
}

function Sprout() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff8ec" />
      <Soil />
      <path d="M100 236 Q98 200 100 176" stroke={DARK_GREEN} strokeWidth="6" fill="none" />
      <path d="M100 184 Q72 186 62 160 Q90 154 100 178 Z" fill={GREEN} />
      <path d="M100 178 Q124 170 136 146 Q108 146 100 172 Z" fill={GREEN} />
    </g>
  );
}

function Bloom() {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff8ec" />
      <Soil />
      <path d="M100 236 Q96 170 100 116" stroke={DARK_GREEN} strokeWidth="7" fill="none" />
      <path d="M100 200 Q70 196 60 168 Q92 168 100 192 Z" fill={GREEN} />
      <path d="M100 180 Q128 170 140 144 Q110 146 100 172 Z" fill={GREEN} />
      <FlowerHead x={100} y={96} r={30} />
    </g>
  );
}

const SCENES: Record<GardenPicId, () => ReactElement> = {
  tree: Tree, flower: Flower, leaf: Leaf, butterfly: Butterfly, bee: Bee, seed: Seed, sprout: Sprout, bloom: Bloom,
};

/** One "Nature & Garden" picture by id. */
export function GardenPic({ id, className = '' }: { id: GardenPicId; className?: string }) {
  const Body = SCENES[id];
  return (
    <svg viewBox="0 0 200 270" className={`momo garden-pic garden-${id} ${className}`} role="img" aria-label={id}>
      <Body />
    </svg>
  );
}

/** For counting: one butterfly or one leaf in its own SVG. */
export function GardenIcon({ kind, className }: { kind: 'butterfly' | 'leaf' | 'bee'; className?: string }) {
  return (
    <svg viewBox="-70 -70 140 140" className={className} aria-label={kind}>
      {kind === 'butterfly' ? <ButterflyShape /> : kind === 'bee' ? <BeeShape /> : <LeafShape />}
    </svg>
  );
}
