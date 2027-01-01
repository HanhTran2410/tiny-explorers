import type { FireDayPicId } from '../content';
import { AnimalIcon } from './Animals';
import { Member } from './Family';
import { HelmetShape } from './Jobs';
import { Momo } from './Momo';

// "My Dad Is a Firefighter": the bell rings, the fire truck goes, water on the fire, a cat saved from a tree.
// Dad wears a red helmet. Scenes are 200 x 270.
const RED = '#e8564a';
const BLUE = '#4f9be8';

/** Dad in his firefighter helmet, in a 200 x 270 box like Member. */
function FireDad() {
  return (
    <g>
      <Member who="dad" />
      <HelmetShape x={100} y={64} s={0.92} />
    </g>
  );
}

function Flames({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M0 0 Q-20 -20 -8 -44 Q-4 -30 4 -28 Q0 -50 16 -64 Q14 -40 26 -30 Q30 -40 28 -48 Q46 -26 30 0 Z" fill="#f59a2e" />
      <path d="M6 0 Q-6 -14 4 -28 Q8 -18 14 -18 Q14 -30 22 -38 Q30 -18 22 0 Z" fill="#f5c02e" />
    </g>
  );
}

function Scene({ id }: { id: FireDayPicId }) {
  switch (id) {
    case 'fire-bell':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#fbe3dc" />
          <rect x="14" y="60" width="172" height="176" fill={RED} />
          <rect x="30" y="100" width="140" height="136" fill="#f3f3f3" />
          <path d="M30 124 H170 M30 148 H170 M30 172 H170 M30 196 H170" stroke="#d8d8d8" strokeWidth="3" />
          <text x="100" y="88" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fff">FIRE STATION</text>
          <g transform="translate(46 92) scale(0.56)">
            <FireDad />
          </g>
          <circle cx="160" cy="40" r="18" fill="#f5c02e" stroke="#c98b1c" strokeWidth="3" />
          <circle cx="160" cy="58" r="5" fill="#c98b1c" />
          <g stroke="#e8564a" strokeWidth="3.5" strokeLinecap="round">
            <path d="M136 26 l-8 -6 M134 44 h-10 M184 26 l8 -6 M186 44 h10" />
          </g>
        </g>
      );
    case 'fire-truck':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#e3f3ff" />
          <rect x="0" y="228" width="200" height="42" fill="#b9c0c7" />
          <rect x="6" y="132" width="132" height="84" rx="8" fill={RED} />
          <path d="M138 150 H170 Q186 150 190 170 V216 H138 Z" fill={RED} />
          <rect x="148" y="158" width="30" height="26" rx="4" fill="#cfe9fb" />
          <svg x="146" y="150" width="34" height="34" viewBox="36 44 128 128" overflow="hidden">
            <Member who="dad" />
          </svg>
          <g stroke="#f3f3f3" strokeWidth="4">
            <path d="M12 120 H130 M12 120 L20 108 M40 120 L48 108 M68 120 L76 108 M96 120 L104 108 M20 108 H124" />
          </g>
          <rect x="14" y="170" width="116" height="10" fill="#f5c02e" />
          <rect x="160" y="124" width="16" height="10" rx="3" fill={BLUE} />
          <g stroke={BLUE} strokeWidth="3" strokeLinecap="round">
            <path d="M154 118 l-6 -6 M168 114 v-8 M182 118 l6 -6" />
          </g>
          {[40, 110, 166].map((x) => (
            <g key={x}>
              <circle cx={x} cy="220" r="16" fill="#3a2418" />
              <circle cx={x} cy="220" r="6" fill="#cfd6dd" />
            </g>
          ))}
          <text x="60" y="60" textAnchor="middle" fontSize="20" fontWeight="900" fill={RED}>Nee-naw!</text>
        </g>
      );
    case 'fire-spray':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff0dc" />
          <path d="M0 228 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#8fd18f" />
          <path d="M96 100 L146 60 L196 100 Z" fill="#8a5a34" />
          <rect x="104" y="98" width="84" height="130" fill="#fff3e3" />
          <rect x="116" y="120" width="26" height="24" fill="#f5c02e" />
          <Flames x={120} y={124} k={0.62} />
          <Flames x={150} y={100} k={0.7} />
          <g transform="translate(-22 92) scale(0.54)">
            <FireDad />
          </g>
          <path d="M72 188 Q90 160 100 150" stroke="#6b4331" strokeWidth="6" fill="none" strokeLinecap="round" />
          <g stroke={BLUE} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.85">
            <path d="M100 150 Q118 120 132 120" />
            <path d="M100 152 Q124 136 146 112" />
          </g>
          <g fill={BLUE} opacity="0.85">
            <circle cx="136" cy="116" r="4" />
            <circle cx="150" cy="106" r="4" />
            <circle cx="142" cy="126" r="3" />
          </g>
        </g>
      );
    case 'cat-rescue':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#e3f3ff" />
          <path d="M0 228 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#8fd18f" />
          <rect x="140" y="70" width="18" height="160" rx="6" fill="#8a5a34" />
          <circle cx="150" cy="56" r="46" fill="#3f9e4f" />
          <path d="M148 100 L100 106" stroke="#8a5a34" strokeWidth="8" strokeLinecap="round" />
          <svg x="84" y="62" width="44" height="44">
            <AnimalIcon kind="cat" />
          </svg>
          <g stroke="#c98b55" strokeWidth="5" strokeLinecap="round">
            <path d="M40 230 L92 112 M60 230 L110 116" />
            <path d="M46 214 L66 216 M54 196 L74 198 M62 178 L82 180 M70 160 L90 162 M78 142 L98 144 M86 126 L104 128" />
          </g>
          <g transform="translate(10 96) scale(0.5)">
            <FireDad />
          </g>
        </g>
      );
    case 'fire-hero':
      return (
        <g>
          <rect x="0" y="0" width="200" height="270" rx="24" fill="#fff4d6" />
          <path d="M0 236 H200 V246 Q200 270 176 270 H24 Q0 270 0 246 Z" fill="#e7c9a3" />
          <g transform="translate(-14 14) scale(0.86)">
            <FireDad />
          </g>
          <g transform="translate(104 126) scale(0.46)">
            <Momo pose="clap" asGroup />
          </g>
          <path d="M100 24 C100 14 86 14 86 24 C86 34 100 40 100 46 C100 40 114 34 114 24 C114 14 100 14 100 24 Z" fill="#ff6f91" />
        </g>
      );
  }
}

/** Level 3 firefighter scenes. */
export function FireDayPic({ id, className = '' }: { id: FireDayPicId; className?: string }) {
  return (
    <svg viewBox="0 0 200 270" className={`momo fireday-pic ${id} ${className}`} role="img" aria-label={id}>
      <Scene id={id} />
    </svg>
  );
}
