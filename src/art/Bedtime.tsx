import type { BedtimePicId } from '../content';
import { Member } from './Family';
import { Momo } from './Momo';

// "My Grandma Reads Me a Story": pajamas, a story in bed, good night. Scenes are 200 x 270.
const NIGHT = '#3b4a7a';

function Room({ wall }: { wall: string }) {
  return (
    <g>
      <rect x="0" y="0" width="200" height="270" rx="24" fill={wall} />
      <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#cdb592" />
    </g>
  );
}

/** A night window with the moon and stars. */
function Window({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="56" height="50" rx="6" fill={NIGHT} stroke="#fff" strokeWidth="4" />
      <path d="M28 0 V50 M0 25 H56" stroke="#fff" strokeWidth="3" />
      <path d="M40 8 a9 9 0 1 0 8 13 a7 7 0 1 1 -8 -13 Z" fill="#ffe27a" />
      <circle cx="12" cy="12" r="2" fill="#fff" />
      <circle cx="18" cy="36" r="1.6" fill="#fff" />
      <circle cx="44" cy="38" r="1.8" fill="#fff" />
    </g>
  );
}

/** Momo in striped pajamas and a sleeping cap, drawn in Momo's own 200 x 270 box. */
function Pajamas() {
  return (
    <g>
      <clipPath id="pj-belly">
        <ellipse cx="100" cy="190" rx="44" ry="46" />
      </clipPath>
      <g clipPath="url(#pj-belly)">
        <rect x="50" y="140" width="100" height="100" fill="#8fc3f0" />
        {[150, 166, 182, 198, 214, 230].map((y) => (
          <rect key={y} x="50" y={y} width="100" height="6" fill="#fff" opacity="0.8" />
        ))}
      </g>
      <circle cx="100" cy="172" r="4" fill="#f5c02e" />
      <circle cx="100" cy="192" r="4" fill="#f5c02e" />
      <circle cx="100" cy="212" r="4" fill="#f5c02e" />
      <path d="M58 60 Q100 30 142 60 Q150 20 176 18 Q130 0 96 16 Q64 30 58 60 Z" fill="#4f9be8" />
      <path d="M56 62 Q100 38 144 62" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" />
      <circle cx="178" cy="18" r="9" fill="#fff" />
    </g>
  );
}

/** A bed seen from the side with its blanket; children go between the pillow and the blanket. */
function Bed({ children }: { children?: React.ReactNode }) {
  return (
    <g>
      <rect x="22" y="120" width="156" height="126" rx="16" fill="#a8744a" />
      <rect x="30" y="128" width="140" height="36" rx="10" fill="#c08a5c" />
      <ellipse cx="100" cy="170" rx="50" ry="13" fill="#fff" />
      {children}
      <path d="M16 192 Q100 180 184 192 V240 Q184 248 176 248 H24 Q16 248 16 240 Z" fill="#ff8fb8" />
      <path d="M16 196 Q100 184 184 196" stroke="#fff" strokeWidth="6" fill="none" />
      <g fill="#fff" opacity="0.7">
        <circle cx="50" cy="220" r="5" />
        <circle cx="100" cy="226" r="5" />
        <circle cx="150" cy="220" r="5" />
      </g>
    </g>
  );
}

/** An open picture book. */
function Book({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M0 0 Q-14 -8 -30 -4 V22 Q-14 18 0 26 Z" fill="#fff" stroke="#e8564a" strokeWidth="3" />
      <path d="M0 0 Q14 -8 30 -4 V22 Q14 18 0 26 Z" fill="#fff" stroke="#e8564a" strokeWidth="3" />
      <circle cx="-15" cy="8" r="5" fill="#f5c02e" />
      <path d="M8 14 l8 -10 l8 10 Z" fill="#5cbf6e" />
    </g>
  );
}

function Scene({ id }: { id: BedtimePicId }) {
  switch (id) {
    case 'put-pajamas':
      return (
        <g>
          <Room wall="#e9e4fb" />
          <Window x={132} y={24} />
          <g transform="translate(20 40) scale(0.8)">
            <Momo pose="happy" asGroup />
            <Pajamas />
          </g>
        </g>
      );
    case 'grandma-story':
      return (
        <g>
          <Room wall="#e9e4fb" />
          <Window x={20} y={20} />
          <g transform="translate(70 0) scale(0.66) translate(0 138)">
            <Bed>
              <g transform="translate(46 96) scale(0.54)">
                <Momo pose="happy" asGroup />
              </g>
            </Bed>
          </g>
          <g transform="translate(-34 26) scale(0.9)">
            <Member who="grandma" />
          </g>
          <Book x={96} y={150} k={0.9} />
        </g>
      );
    case 'good-night':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill={NIGHT} />
          <path d="M150 30 a18 18 0 1 0 16 26 a14 14 0 1 1 -16 -26 Z" fill="#ffe27a" />
          <g fill="#fff">
            <circle cx="30" cy="30" r="2.4" />
            <circle cx="70" cy="50" r="1.8" />
            <circle cx="110" cy="24" r="2" />
            <circle cx="40" cy="80" r="1.6" />
          </g>
          <Bed>
            <g transform="translate(40 76) scale(0.6)">
              <Momo pose="sleepy" asGroup />
            </g>
          </Bed>
        </g>
      );
  }
}

/** Level 3 bedtime scenes. */
export function BedtimePic({ id, className = '' }: { id: BedtimePicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo bedtime-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
