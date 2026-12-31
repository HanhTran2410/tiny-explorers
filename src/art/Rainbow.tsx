import type { RainbowPicId } from '../content';
import { Momo } from './Momo';

// "After the Rain": puddles, a rainbow and a snail on a leaf. Scenes are 200 x 270.
const BANDS = ['#e8564a', '#f59a2e', '#f5c02e', '#5cbf6e', '#4f9be8', '#a679d8'];

function Sky({ color }: { color: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={color} />
      <path d="M0 218 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#a8dc8c" />
    </g>
  );
}

function Rainbow({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g fill="none" strokeWidth={r / 9}>
      {BANDS.map((c, i) => (
        <path key={c} d={`M${cx - r + (i * r) / 9} ${cy} A${r - (i * r) / 9} ${r - (i * r) / 9} 0 0 1 ${cx + r - (i * r) / 9} ${cy}`} stroke={c} />
      ))}
    </g>
  );
}

function Snail({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-30 10 Q-34 0 -24 -2 L20 -2 Q30 -2 30 10 Z" fill="#f2c79b" />
      <path d="M-24 -2 L-30 -18 M-18 -2 L-20 -18" stroke="#c98b55" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="-30" cy="-19" r="3" fill="#3a2418" />
      <circle cx="-20" cy="-19" r="3" fill="#3a2418" />
      <circle cx="6" cy="-14" r="18" fill="#c97a42" />
      <path d="M6 -14 m0 -10 a10 10 0 1 1 -8 16 a6 6 0 1 1 6 -8" fill="none" stroke="#8a5a34" strokeWidth="3" />
    </g>
  );
}

function Scene({ id }: { id: RainbowPicId }) {
  switch (id) {
    case 'puddle-jump':
      return (
        <g>
          <Sky color="#dceaf5" />
          <ellipse cx="100" cy="246" rx="74" ry="12" fill="#7fb6e8" />
          <g fill="#7fb6e8">
            <circle cx="40" cy="222" r="5" />
            <circle cx="160" cy="218" r="6" />
            <circle cx="54" cy="206" r="4" />
            <circle cx="148" cy="202" r="4" />
          </g>
          <g transform="translate(22 30) scale(0.78)">
            <Momo pose="jump" asGroup />
          </g>
        </g>
      );
    case 'see-rainbow':
      return (
        <g>
          <Sky color="#e3f3ff" />
          <Rainbow cx={100} cy={150} r={92} />
          <g fill="#fff">
            <circle cx="20" cy="150" r="16" />
            <circle cx="38" cy="146" r="14" />
            <circle cx="180" cy="150" r="16" />
            <circle cx="162" cy="146" r="14" />
          </g>
          <g transform="translate(40 88) scale(0.6)">
            <Momo pose="see" asGroup />
          </g>
        </g>
      );
    case 'snail-leaf':
      return (
        <g>
          <Sky color="#eaf6ee" />
          <path d="M30 210 Q90 120 180 150 Q120 230 30 210 Z" fill="#5cbf6e" />
          <path d="M40 206 Q110 170 172 152" stroke="#3f9a52" strokeWidth="3" fill="none" />
          <Snail x={110} y={168} k={1.2} />
          <g fill="#7fb6e8">
            <path d="M60 60 q6 10 0 14 q-6 -4 0 -14 Z" />
            <path d="M150 80 q6 10 0 14 q-6 -4 0 -14 Z" />
          </g>
          <g transform="translate(-4 112) scale(0.5)">
            <Momo pose="happy" asGroup />
          </g>
        </g>
      );
  }
}

/** One "After the Rain" picture by id. */
export function RainbowPic({ id, className = '' }: { id: RainbowPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo rainbow-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}

/** For counting: one snail. */
export function SnailIcon() {
  return (
    <svg viewBox="0 0 100 100" aria-label="snail">
      <Snail x={54} y={60} k={1.3} />
    </svg>
  );
}
