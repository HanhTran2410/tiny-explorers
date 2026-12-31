import type { HealthPicId, HealthThing } from '../content';
import { FoodShape } from './Food';
import { Momo } from './Momo';

// "I Grow Big and Strong": Momo eats vegetables and grows tall; treats are only a little. Scenes are 200 x 270.
function Room({ wall }: { wall: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={wall} />
      <path d="M0 230 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
    </g>
  );
}

function Food({ kind, x, y, s }: { kind: 'carrot' | 'broccoli' | 'apple'; x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-50 -50)`}>
      <FoodShape kind={kind} />
    </g>
  );
}

function Scene({ id }: { id: HealthPicId }) {
  switch (id) {
    case 'eat-veggies':
      return (
        <g>
          <Room wall="#eef7e6" />
          <g transform="translate(-6 40) scale(0.76)">
            <Momo pose="eat" asGroup />
          </g>
          <rect x="96" y="206" width="104" height="10" rx="4" fill="#c98b55" />
          <rect x="104" y="216" width="8" height="34" fill="#a86f40" />
          <rect x="184" y="216" width="8" height="34" fill="#a86f40" />
          <ellipse cx="150" cy="200" rx="40" ry="10" fill="#fff" stroke="#e4d8c8" strokeWidth="2" />
          <Food kind="broccoli" x={136} y={186} s={0.36} />
          <Food kind="carrot" x={164} y={188} s={0.34} />
          <Food kind="broccoli" x={91} y={150} s={0.4} />
        </g>
      );
    case 'grow-strong':
      return (
        <g>
          <Room wall="#fff3dc" />
          {/* a height chart on the wall: Momo's head is above the last mark */}
          <rect x="150" y="40" width="30" height="190" rx="4" fill="#fff" stroke="#e4d8c8" strokeWidth="2" />
          {[60, 90, 120, 150, 180, 210].map((y, i) => (
            <g key={y}>
              <line x1="150" y1={y} x2={i % 2 ? 166 : 172} y2={y} stroke="#f59a2e" strokeWidth="3" />
            </g>
          ))}
          <path d="M150 72 H182" stroke="#e8564a" strokeWidth="3" strokeDasharray="4 3" />
          <g transform="translate(-14 26) scale(0.82)">
            <Momo pose="jump" asGroup />
          </g>
          <g fill="#f5c02e">
            <path d="M24 60 l4 8 l8 1 l-6 6 l2 8 l-8 -4 l-8 4 l2 -8 l-6 -6 l8 -1 Z" />
            <path d="M136 120 l3 6 l6 1 l-4 4 l1 6 l-6 -3 l-6 3 l1 -6 l-4 -4 l6 -1 Z" />
          </g>
        </g>
      );
  }
}

/** One "I Grow Big and Strong" picture by id. */
export function HealthPic({ id, className = '' }: { id: HealthPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo health-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}

/** Treats, and the two sort groups (every day / only a little), in a 100 x 100 box. */
function ThingShape({ kind }: { kind: HealthThing }) {
  switch (kind) {
    case 'candy':
      return (
        <g>
          <path d="M22 50 L6 36 L8 64 Z M78 50 L94 36 L92 64 Z" fill="#ff8fb8" />
          <circle cx="50" cy="50" r="28" fill="#ff5fa0" />
          <path d="M30 40 Q50 30 70 40 M28 54 Q50 44 72 54 M32 66 Q50 58 68 66" stroke="#fff" strokeWidth="4" fill="none" />
        </g>
      );
    case 'chips':
      return (
        <g>
          <path d="M24 14 H76 L70 50 L76 90 H24 L30 50 Z" fill="#e8564a" />
          <ellipse cx="50" cy="52" rx="16" ry="12" fill="#f5c02e" />
          <path d="M24 14 Q50 22 76 14 M24 90 Q50 82 76 90" stroke="#b8382e" strokeWidth="3" fill="none" />
        </g>
      );
    case 'ice-cream':
      return (
        <g>
          <path d="M30 46 L50 94 L70 46 Z" fill="#e0a868" />
          <path d="M36 52 L62 76 M42 46 L66 62 M64 52 L40 76" stroke="#c98b55" strokeWidth="2" />
          <circle cx="40" cy="38" r="16" fill="#ff8fb8" />
          <circle cx="60" cy="38" r="16" fill="#fff3e3" />
          <circle cx="50" cy="24" r="16" fill="#8a5a34" />
          <circle cx="50" cy="8" r="5" fill="#e8564a" />
        </g>
      );
    case 'every-day':
      return (
        <g>
          <circle cx="50" cy="50" r="44" fill="#5cbf6e" />
          <path d="M50 38 C50 24 26 24 26 42 C26 58 50 68 50 76 C50 68 74 58 74 42 C74 24 50 24 50 38 Z" fill="#fff" />
        </g>
      );
    case 'a-little':
      return (
        <g>
          <circle cx="50" cy="50" r="44" fill="#ffe08a" />
          <path d="M40 50 L30 43 L31 57 Z M60 50 L70 43 L69 57 Z" fill="#ff8fb8" />
          <circle cx="50" cy="50" r="12" fill="#ff5fa0" />
        </g>
      );
  }
}

export function HealthIcon({ kind, className = 'thing-icon' }: { kind: HealthThing; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label={kind}>
      <ThingShape kind={kind} />
    </svg>
  );
}
